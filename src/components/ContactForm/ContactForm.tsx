import { useState, useCallback, useEffect } from 'react';

interface FormData {
  nev: string;
  email: string;
  telefon: string;
  szolgaltatas: string;
  uzenet: string;
  adatkezeles: boolean;
}

interface FormErrors {
  nev?: string;
  email?: string;
  telefon?: string;
  szolgaltatas?: string;
  uzenet?: string;
  adatkezeles?: string;
}

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

const SERVICES = [
  'Klímatelepítés',
  'Éves karbantartás',
  'Alap tisztítás',
  'Helyszíni felmérés (ingyenes)',
  'Egyéb megkeresés',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s\-()]{7,20}$/;

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.nev.trim()) {
    errors.nev = 'A név megadása kötelező.';
  } else if (data.nev.trim().length < 2) {
    errors.nev = 'A névnek legalább 2 karakter hosszúnak kell lennie.';
  }

  if (!data.email.trim()) {
    errors.email = 'Az e-mail cím megadása kötelező.';
  } else if (!EMAIL_RE.test(data.email)) {
    errors.email = 'Érvénytelen e-mail cím formátum.';
  }

  if (!data.telefon.trim()) {
    errors.telefon = 'A telefonszám megadása kötelező.';
  } else if (!PHONE_RE.test(data.telefon)) {
    errors.telefon = 'Érvénytelen telefonszám formátum.';
  }

  if (!data.szolgaltatas) {
    errors.szolgaltatas = 'Kérjük, válasszon szolgáltatást.';
  }

  if (!data.uzenet.trim()) {
    errors.uzenet = 'Az üzenet megadása kötelező.';
  } else if (data.uzenet.trim().length < 10) {
    errors.uzenet = 'Az üzenet legalább 10 karakter hosszú legyen.';
  }

  if (!data.adatkezeles) {
    errors.adatkezeles = 'Az adatkezelési tájékoztató elfogadása kötelező.';
  }

  return errors;
}

const INITIAL: FormData = {
  nev: '',
  email: '',
  telefon: '',
  szolgaltatas: '',
  uzenet: '',
  adatkezeles: false,
};

const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [csrfToken, setCsrfToken] = useState('');

  // Fetch CSRF token on mount
  useEffect(() => {
    fetch('./backend/submit.php?action=csrf', { credentials: 'include' })
      .then(r => r.json())
      .then((d: { csrf_token?: string }) => { if (d.csrf_token) setCsrfToken(d.csrf_token); })
      .catch(() => { /* fail silently; server will reject if missing */ });
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name, value, type } = e.target;
      const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
      setForm(prev => ({ ...prev, [name]: val }));
    },
    []
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name } = e.target;
      setTouched(prev => ({ ...prev, [name]: true }));
      const errs = validate({ ...form });
      setErrors(prev => ({ ...prev, [name]: errs[name as keyof FormErrors] }));
    },
    [form]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const allTouched = Object.keys(form).reduce(
        (acc, k) => ({ ...acc, [k]: true }),
        {} as Partial<Record<keyof FormData, boolean>>
      );
      setTouched(allTouched);

      const errs = validate(form);
      setErrors(errs);

      if (Object.keys(errs).length > 0) return;

      setStatus('loading');
      try {
        const body = new FormData();
        Object.entries(form).forEach(([k, v]) => body.append(k, String(v)));
        body.append('csrf_token', csrfToken);
        body.append('website', ''); // honeypot (üres marad)

        const res = await fetch('./backend/submit.php', {
          method: 'POST',
          body,
          credentials: 'include',
        });
        if (res.ok) {
          setStatus('success');
          setForm(INITIAL);
          setTouched({});
          setErrors({});
        } else {
          setStatus('error');
        }
      } catch {
        setStatus('error');
      }
    },
    [form]
  );

  const fieldError = (name: keyof FormErrors) =>
    touched[name] && errors[name] ? errors[name] : undefined;

  return (
    <section
      className="contact section-darker"
      aria-labelledby="contact-heading"
      id="ajanlatkeres"
    >
      <div className="contact__bg-decor" aria-hidden="true" />

      <div className="contact__inner container">
        <div className="contact__card">
          <h2 className="contact__title" id="contact-heading">
            Kérj Ingyenes<br />Árajánlatot!
          </h2>
          <p className="contact__desc">
            Töltsd ki az alábbi űrlapot, és rövid időn belül felvesszük veled a kapcsolatot.
          </p>

          <form
            className="form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Árajánlatkérő űrlap"
          >
            {/* Honeypot – botvédelem, rejtett mező */}
            <input
              type="text"
              name="website"
              defaultValue=""
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
            />
            {/* NÉV */}
            <div className="form__group">
              <label htmlFor="nev" className="form__label">NÉV</label>
              <input
                id="nev"
                name="nev"
                type="text"
                className={`form__input${fieldError('nev') ? ' error' : ''}`}
                placeholder="Teljes név"
                value={form.nev}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="name"
                aria-required="true"
                aria-describedby={fieldError('nev') ? 'nev-error' : undefined}
                aria-invalid={!!fieldError('nev')}
              />
              {fieldError('nev') && (
                <p className="form__error" id="nev-error" role="alert">
                  ⚠ {fieldError('nev')}
                </p>
              )}
            </div>

            {/* E-MAIL */}
            <div className="form__group">
              <label htmlFor="email" className="form__label">E-MAIL</label>
              <input
                id="email"
                name="email"
                type="email"
                className={`form__input${fieldError('email') ? ' error' : ''}`}
                placeholder="email cím"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="email"
                aria-required="true"
                aria-describedby={fieldError('email') ? 'email-error' : undefined}
                aria-invalid={!!fieldError('email')}
              />
              {fieldError('email') && (
                <p className="form__error" id="email-error" role="alert">
                  ⚠ {fieldError('email')}
                </p>
              )}
            </div>

            {/* TELEFONSZÁM */}
            <div className="form__group">
              <label htmlFor="telefon" className="form__label">TELEFONSZÁM</label>
              <input
                id="telefon"
                name="telefon"
                type="tel"
                className={`form__input${fieldError('telefon') ? ' error' : ''}`}
                placeholder="+36 70 274 2138"
                value={form.telefon}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="tel"
                aria-required="true"
                aria-describedby={fieldError('telefon') ? 'telefon-error' : undefined}
                aria-invalid={!!fieldError('telefon')}
              />
              {fieldError('telefon') && (
                <p className="form__error" id="telefon-error" role="alert">
                  ⚠ {fieldError('telefon')}
                </p>
              )}
            </div>

            {/* SZOLGÁLTATÁS */}
            <div className="form__group">
              <label htmlFor="szolgaltatas" className="form__label">SZOLGÁLTATÁS</label>
              <select
                id="szolgaltatas"
                name="szolgaltatas"
                className={`form__select${fieldError('szolgaltatas') ? ' error' : ''}`}
                value={form.szolgaltatas}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-describedby={fieldError('szolgaltatas') ? 'szolgaltatas-error' : undefined}
                aria-invalid={!!fieldError('szolgaltatas')}
              >
                <option value="">Válasszon szolgáltatást…</option>
                {SERVICES.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {fieldError('szolgaltatas') && (
                <p className="form__error" id="szolgaltatas-error" role="alert">
                  ⚠ {fieldError('szolgaltatas')}
                </p>
              )}
            </div>

            {/* ÜZENET */}
            <div className="form__group">
              <label htmlFor="uzenet" className="form__label">ÜZENET</label>
              <textarea
                id="uzenet"
                name="uzenet"
                className={`form__textarea${fieldError('uzenet') ? ' error' : ''}`}
                placeholder="Küldj üzenetet nekünk!"
                value={form.uzenet}
                onChange={handleChange}
                onBlur={handleBlur}
                rows={5}
                aria-required="true"
                aria-describedby={fieldError('uzenet') ? 'uzenet-error' : undefined}
                aria-invalid={!!fieldError('uzenet')}
              />
              {fieldError('uzenet') && (
                <p className="form__error" id="uzenet-error" role="alert">
                  ⚠ {fieldError('uzenet')}
                </p>
              )}
            </div>

            {/* ADATKEZELÉS */}
            <div className="form__group">
              <div className="form__checkbox-row">
                <input
                  id="adatkezeles"
                  name="adatkezeles"
                  type="checkbox"
                  className="form__checkbox"
                  checked={form.adatkezeles}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-required="true"
                  aria-describedby={fieldError('adatkezeles') ? 'adatkezeles-error' : undefined}
                  aria-invalid={!!fieldError('adatkezeles')}
                />
                <label htmlFor="adatkezeles" className="form__checkbox-label">
                  Elfogadom az{' '}
                  <a href="/adatkezelesi-tajekoztato" target="_blank" rel="noopener noreferrer">
                    Adatkezelési tájékoztatót
                  </a>
                </label>
              </div>
              {fieldError('adatkezeles') && (
                <p className="form__error" id="adatkezeles-error" role="alert">
                  ⚠ {fieldError('adatkezeles')}
                </p>
              )}
            </div>

            {/* STATUS */}
            {status === 'success' && (
              <div className="form__status form__status--success" role="status" aria-live="polite">
                ✓ Üzeneted sikeresen elküldtük! Hamarosan felvesszük veled a kapcsolatot.
              </div>
            )}
            {status === 'error' && (
              <div className="form__status form__status--error" role="alert">
                ⚠ Hiba történt az üzenet küldésekor. Kérjük, hívj minket telefonon.
              </div>
            )}

            {/* SUBMIT */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button
                type="submit"
                className="btn btn-primary form__submit"
                disabled={status === 'loading'}
                aria-label="Árajánlatkérő üzenet elküldése"
                aria-busy={status === 'loading'}
              >
                {status === 'loading' ? 'Küldés…' : 'Küldés'}
              </button>
            </div>

            {/* DIVIDER */}
            <div className="form__divider" aria-hidden="true">
              <span>vagy</span>
            </div>

            {/* PHONE CTA */}
            <div className="form__phone-cta">
              <span className="form__phone-label">Hívj most!</span>
              <a
                href="tel:+36702742138"
                className="form__phone-link"
                aria-label="Telefonhívás: +36 70 274 2138"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M18.09 13.98v2.1a1.4 1.4 0 0 1-1.52 1.4 13.87 13.87 0 0 1-6.05-2.15A13.67 13.67 0 0 1 6.33 11a13.87 13.87 0 0 1-2.15-6.08 1.4 1.4 0 0 1 1.39-1.52H7.7a1.4 1.4 0 0 1 1.4 1.21c.09.66.24 1.31.47 1.94a1.4 1.4 0 0 1-.31 1.48L8.4 9.4a11.2 11.2 0 0 0 4.2 4.2l.87-.87a1.4 1.4 0 0 1 1.48-.31c.63.23 1.28.38 1.94.47a1.4 1.4 0 0 1 1.2 1.09Z"
                    stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
                  />
                </svg>
                +36 70 274 2138
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
