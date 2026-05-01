-- ============================================================
-- Nexus Klíma – Adatbázis séma
-- Kompatibilis: MySQL 5.7+ / MariaDB 10.3+
-- Rackhost shared hosting: phpMyAdmin-ban futtasd le
-- ============================================================

-- Adatbázis létrehozása (ha még nem létezik)
CREATE DATABASE IF NOT EXISTS `nexusklima_db`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE `nexusklima_db`;

-- ── Árajánlatkérések tábla ──────────────────────────────────
CREATE TABLE IF NOT EXISTS `contact_submissions` (
  `id`                      INT UNSIGNED   NOT NULL AUTO_INCREMENT,
  `nev`                     VARCHAR(255)   NOT NULL              COMMENT 'Beküldő neve',
  `email`                   VARCHAR(320)   NOT NULL              COMMENT 'E-mail cím',
  `telefon`                 VARCHAR(30)    NOT NULL              COMMENT 'Telefonszám',
  `szolgaltatas`            VARCHAR(100)   NOT NULL              COMMENT 'Választott szolgáltatás',
  `uzenet`                  TEXT           NOT NULL              COMMENT 'Üzenet szövege',
  `adatkezeles_elfogadva`   TINYINT(1)     NOT NULL DEFAULT 0    COMMENT '1 = elfogadva',
  `ip_cim`                  VARCHAR(45)    NOT NULL DEFAULT ''   COMMENT 'Beküldő IP-je (IPv4/IPv6)',
  `statusz`                 ENUM('uj','folyamatban','lezarva','spam')
                                           NOT NULL DEFAULT 'uj' COMMENT 'Kezelési állapot',
  `megjegyzes`              TEXT               NULL DEFAULT NULL COMMENT 'Admin megjegyzés',
  `letrehozva`              DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `frissitve`               DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP
                                                    ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_email`         (`email`),
  INDEX `idx_statusz`       (`statusz`),
  INDEX `idx_letrehozva`    (`letrehozva`)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Nexus Klíma – árajánlatkérő űrlap beküldések';

-- ── Szolgáltatások referencia tábla ─────────────────────────
CREATE TABLE IF NOT EXISTS `services` (
  `id`          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `nev`         VARCHAR(100) NOT NULL COMMENT 'Szolgáltatás neve (dropdown)',
  `ar_ft`       INT UNSIGNED     NULL COMMENT 'Ár forintban (ÁFA nélkül)',
  `aktiv`       TINYINT(1)   NOT NULL DEFAULT 1,
  `sorrend`     TINYINT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_nev` (`nev`)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO `services` (`nev`, `ar_ft`, `aktiv`, `sorrend`) VALUES
  ('Klímatelepítés',                  90000, 1, 1),
  ('Éves karbantartás',               22000, 1, 2),
  ('Alap tisztítás',                  15000, 1, 3),
  ('Helyszíni felmérés (ingyenes)',       0, 1, 4),
  ('Egyéb megkeresés',                 NULL, 1, 5);

-- ── Hasznos nézet az adminnak ────────────────────────────────
CREATE OR REPLACE VIEW `v_uj_bekuldések` AS
SELECT
  id,
  nev,
  email,
  telefon,
  szolgaltatas,
  LEFT(uzenet, 80)   AS uzenet_eleje,
  statusz,
  letrehozva
FROM `contact_submissions`
WHERE statusz = 'uj'
ORDER BY letrehozva DESC;
