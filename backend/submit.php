<?php
/**
 * Nexus Klíma – Árajánlatkérő form handler
 * Egyesítve a contact.php biztonsági funkcióival:
 *   - CSRF védelem
 *   - Rate limiting (3 beküldés/IP/óra)
 *   - Honeypot bot-védelem
 *   - PDO adatbázis mentés
 *   - Dupla e-mail (admin + visszaigazoló)
 *   - JSON válaszok (React SPA kompatibilis)
 *
 * Rackhost shared hosting kompatibilis (PHP 7.4+)
 */

declare(strict_types=1);

session_start();

// ── Konfiguráció ─────────────────────────────────────────────
const DB_HOST    = 'localhost';
const DB_NAME    = 'nexusklima_db';
const DB_USER    = 'nexusklima_user';
const DB_PASS    = 'CSERE_IDE_JELSZO';
const DB_CHARSET = 'utf8mb4';

const ADMIN_EMAIL      = 'info@nexusklima.hu';
const ADMIN_EMAIL_FROM = 'noreply@nexusklima.hu';
const SITE_NAME        = 'Nexus Klíma';
const RATE_LIMIT_MAX   = 3;    // max beküldés
const RATE_LIMIT_TTL   = 3600; // másodpercben (1 óra)

const ALLOWED_ORIGINS = [
    'https://nexusklima.hu',
    'https://www.nexusklima.hu',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
];
// ─────────────────────────────────────────────────────────────

// ── Biztonsági fejlécek ───────────────────────────────────────
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('X-XSS-Protection: 1; mode=block');

// CORS
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ALLOWED_ORIGINS, true)) {
    header("Access-Control-Allow-Origin: {$origin}");
    header('Access-Control-Allow-Credentials: true');
}
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, X-CSRF-Token');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// ── CSRF token generálás / lekérés ───────────────────────────
// GET /backend/submit.php?action=csrf → React lekéri a tokent
if ($_SERVER['REQUEST_METHOD'] === 'GET' && ($_GET['action'] ?? '') === 'csrf') {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    echo json_encode(['csrf_token' => $_SESSION['csrf_token']]);
    exit;
}

// ── Csak POST fogadása ─────────────────────────────────────────
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method Not Allowed']);
    exit;
}

// ── CSRF ellenőrzés ───────────────────────────────────────────
$csrf_post   = $_POST['csrf_token']                      ?? '';
$csrf_header = $_SERVER['HTTP_X_CSRF_TOKEN']             ?? '';
$csrf_input  = $csrf_post ?: $csrf_header;
$csrf_server = $_SESSION['csrf_token']                   ?? '';

if (empty($csrf_server) || !hash_equals($csrf_server, $csrf_input)) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Érvénytelen CSRF token.']);
    exit;
}

// ── Honeypot bot ellenőrzés ───────────────────────────────────
if (!empty($_POST['website'])) {
    // Csendesen szimulál sikert, hogy a bot ne tanulja meg
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Köszönjük!']);
    exit;
}

// ── Rate limiting ─────────────────────────────────────────────
$ip            = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$rate_key      = 'rl_' . md5($ip);

if (!isset($_SESSION[$rate_key])) {
    $_SESSION[$rate_key] = ['count' => 0, 'time' => time()];
}
if (time() - $_SESSION[$rate_key]['time'] > RATE_LIMIT_TTL) {
    $_SESSION[$rate_key] = ['count' => 0, 'time' => time()];
}
if ($_SESSION[$rate_key]['count'] >= RATE_LIMIT_MAX) {
    http_response_code(429);
    echo json_encode([
        'success' => false,
        'message' => 'Túl sok beküldés rövid idő alatt. Kérjük, próbáld újra 1 óra múlva, vagy hívj telefonon.'
    ]);
    exit;
}

// ── Bemenet sanitálás ─────────────────────────────────────────
function s(string $v): string
{
    return htmlspecialchars(strip_tags(trim($v)), ENT_QUOTES, 'UTF-8');
}

$nev          = s($_POST['nev']          ?? '');
$email        = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$telefon      = s($_POST['telefon']      ?? '');
$szolgaltatas = s($_POST['szolgaltatas'] ?? '');
$uzenet       = s($_POST['uzenet']       ?? '');
$adatkezeles  = ($_POST['adatkezeles']   ?? '') === 'true' ? 1 : 0;

// ── Szerver-oldali validáció ──────────────────────────────────
$errors = [];

if (mb_strlen($nev) < 2 || mb_strlen($nev) > 100) {
    $errors['nev'] = 'A név megadása kötelező (2–100 karakter).';
}

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    $errors['email'] = 'Érvénytelen e-mail cím.';
}

$telefon_clean = preg_replace('/[^0-9+]/', '', $telefon);
if (empty($telefon) || strlen($telefon_clean) < 9 || strlen($telefon_clean) > 15) {
    $errors['telefon'] = 'Érvénytelen telefonszám formátum.';
}

if (empty($szolgaltatas)) {
    $errors['szolgaltatas'] = 'Kérjük, válasszon szolgáltatást.';
}

if (mb_strlen($uzenet) < 10) {
    $errors['uzenet'] = 'Az üzenet legalább 10 karakter hosszú legyen.';
}

if (!$adatkezeles) {
    $errors['adatkezeles'] = 'Az adatkezelési tájékoztató elfogadása kötelező.';
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

// ── Rate limit számláló növelése ──────────────────────────────
$_SESSION[$rate_key]['count']++;

// ── Adatbázis mentés ──────────────────────────────────────────
try {
    $dsn = sprintf('mysql:host=%s;dbname=%s;charset=%s', DB_HOST, DB_NAME, DB_CHARSET);
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);

    $pdo->prepare(
        'INSERT INTO contact_submissions
            (nev, email, telefon, szolgaltatas, uzenet, adatkezeles_elfogadva, ip_cim)
         VALUES (:nev,:email,:telefon,:szolgaltatas,:uzenet,:adat,:ip)'
    )->execute([
        ':nev'          => $nev,
        ':email'        => $email,
        ':telefon'      => $telefon,
        ':szolgaltatas' => $szolgaltatas,
        ':uzenet'       => $uzenet,
        ':adat'         => $adatkezeles,
        ':ip'           => $ip,
    ]);
} catch (PDOException $e) {
    error_log('[Nexus Klíma] DB hiba: ' . $e->getMessage());
    // Folytatjuk az e-maillel, de DB hiba esetén is jelzünk
}

// ── Admin értesítő e-mail ─────────────────────────────────────
$ua      = substr($_SERVER['HTTP_USER_AGENT'] ?? 'Unknown', 0, 200);
$subject = '=?UTF-8?B?' . base64_encode("Webes árajánlat kérés – {$nev}") . '?=';
$body    = "Új érdeklődés érkezett a nexusklima.hu weboldalon keresztül.\n\n"
         . "Név:          {$nev}\n"
         . "Email:        {$email}\n"
         . "Telefonszám:  {$telefon}\n"
         . "Szolgáltatás: {$szolgaltatas}\n\n"
         . "Üzenet:\n{$uzenet}\n\n"
         . "---\n"
         . "IP cím:       {$ip}\n"
         . "Időpont:      " . date('Y-m-d H:i:s') . "\n"
         . "User-Agent:   {$ua}\n"
         . "--\nEz az üzenet automatikusan generálódott a nexusklima.hu weboldalon.";

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "From: " . SITE_NAME . " <" . ADMIN_EMAIL_FROM . ">\r\n";
$headers .= "Reply-To: {$nev} <{$email}>\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

@mail(ADMIN_EMAIL, $subject, $body, $headers);

// ── Visszaigazoló e-mail ──────────────────────────────────────
$uSubject = '=?UTF-8?B?' . base64_encode('Köszönjük az árajánlatkérést! – Nexus Klíma') . '?=';
$uBody    = "Kedves {$nev}!\n\n"
          . "Köszönjük, hogy felvettél velünk a kapcsolatot! Rövid időn belül – legkésőbb 24 órán belül – visszahívunk.\n\n"
          . "Összefoglalás:\n"
          . "  Szolgáltatás: {$szolgaltatas}\n"
          . "  Üzenet: {$uzenet}\n\n"
          . "Ha sürgősen van szükséged ránk: +36 70 274 2138\n\n"
          . "Üdvözlettel,\nA Nexus Klíma csapata\nnexusklima.hu";

$uHeaders  = "MIME-Version: 1.0\r\n";
$uHeaders .= "Content-Type: text/plain; charset=UTF-8\r\n";
$uHeaders .= "From: " . SITE_NAME . " <" . ADMIN_EMAIL_FROM . ">\r\n";
$uHeaders .= "X-Mailer: PHP/" . phpversion() . "\r\n";

@mail($email, $uSubject, $uBody, $uHeaders);

// ── CSRF token megújítása ─────────────────────────────────────
$_SESSION['csrf_token'] = bin2hex(random_bytes(32));

// ── Sikeres válasz ────────────────────────────────────────────
http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => 'Üzeneted sikeresen elküldtük! Hamarosan felvesszük veled a kapcsolatot.',
]);
