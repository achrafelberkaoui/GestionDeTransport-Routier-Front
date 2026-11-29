import { useEffect, useState } from "react";
function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [retryAfter, setRetryAfter] = useState(0);
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (retryAfter > 0) return;
    setError("");
    setLoading(true);
    try {
      await onLoginSuccess({ email, password });
    } catch (error) {
      setError(error.message);

      if (error.retryAfter > 0) {
        setRetryAfter(error.retryAfter);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (retryAfter <= 0) return;

    const timer = setInterval(() => {
      setRetryAfter((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [retryAfter > 0]);
  const minutes = Math.floor(retryAfter / 60);
  const seconds = retryAfter % 60;

  return (
    <main className="login-page">
      <section className="login-visual">
        <div className="login-brand">
          <div className="brand-icon">F</div>
          <span>
            FleetTrack<span className="brand-highlight">PRO</span>
          </span>
        </div>

        <div className="visual-content">
          <span className="visual-tag">FLEET MANAGEMENT PLATFORM</span>
          <h1>
            Gérez votre flotte.
            <br />
            <span>Gardez le contrôle.</span>
          </h1>
          <p>
            Une plateforme intelligente pour suivre vos véhicules, gérer vos
            trajets et optimiser vos opérations de transport.
          </p>

          <div className="visual-stats">
            <div>
              <strong>01</strong>
              <span>Gestion centralisée</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Suivi des trajets</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Performance</span>
            </div>
          </div>
        </div>

        <div className="visual-footer">
          <span>SMART TRANSPORT. BETTER MANAGEMENT.</span>
          <span>© 2026 FleetTrackPRO</span>
        </div>
      </section>

      <section className="login-form-section">
        <div className="login-form-container">
          <div className="mobile-brand">
            <div className="brand-icon">F</div>
            <strong>
              FleetTrack<span className="brand-highlight">PRO</span>
            </strong>
          </div>

          <div className="form-heading">
            <span className="form-eyebrow">ESPACE SÉCURISÉ</span>
            <h2>Bienvenue !</h2>
            <p>Connectez-vous à votre espace de gestion.</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && (
              <div className="login-error">
                {retryAfter === 0 && error}

                {retryAfter > 0 && (
                  <p>
                    Réessayez dans {minutes} min{" "}
                    {String(seconds).padStart(2, "0")} s.
                  </p>
                )}
              </div>
            )}
            <div className="form-group">
              <label htmlFor="email">Adresse email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nom@entreprise.com"
                autoComplete="username"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Mot de passe</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Entrez votre mot de passe"
                autoComplete="current-password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading || retryAfter > 0}
              className="login-button"
            >
              {retryAfter > 0
                ? `Réessayez dans ${minutes}:${String(seconds).padStart(2, "0")}`
                : loading
                  ? "Connexion en cours..."
                  : "Se connecter"}

              {!loading && retryAfter === 0 && <span>→</span>}
            </button>
          </form>

          <div className="login-security">
            <span>●</span>
            Connexion sécurisée · FleetTrackPRO
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
