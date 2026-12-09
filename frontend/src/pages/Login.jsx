import { useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const location = useLocation();
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(location.state?.message || "");
  const [isSuccessMessage, setIsSuccessMessage] = useState(
    Boolean(location.state?.message),
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setMessage("");
    setIsSuccessMessage(false);
    setIsSubmitting(true);

    try {
      const res = await axios.post(
        "http://localhost:3000/api/user/login",
        { email, password },
        { validateStatus: (status) => status < 500 },
      );

      if (res.status !== 200) {
        setMessage(
          res.data?.msg ||
            (res.status === 404
              ? "Login endpoint not found. Restart the backend and try again."
              : `Login failed (${res.status})`),
        );
        return;
      }

      localStorage.setItem("token", res.data.token);
      navigate("/profile", { state: { user: res.data.user } });
    } catch (error) {
      setMessage(error.response?.data?.msg || "Unable to log in");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-label="Log in">
        <div className="login-form-panel">
          <Link className="login-brand" to="/" aria-label="Home">
            <span className="login-brand-mark" aria-hidden="true">w</span>
            <span>workspace</span>
          </Link>

          <div className="login-content">
            <p className="login-eyebrow">WELCOME BACK</p>
            <h1>Good to see you again.</h1>
            <p className="login-intro">
              Sign in to pick up right where you left off.
            </p>

            <form className="login-form" onSubmit={handleLogin}>
              <div className="login-field">
                <label htmlFor="login-email">Email address</label>
                <input
                  autoComplete="email"
                  id="login-email"
                  name="email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                  type="email"
                  value={email}
                />
              </div>

              <div className="login-field">
                <label htmlFor="login-password">Password</label>
                <input
                  autoComplete="current-password"
                  id="login-password"
                  name="password"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  type="password"
                  value={password}
                />
              </div>

              {message && (
                <p
                  className={`login-message${isSuccessMessage ? " login-message-success" : ""}`}
                  role={isSuccessMessage ? "status" : "alert"}
                >
                  {message}
                </p>
              )}

              <button
                className="login-submit"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? "Signing you in..." : "Sign in"}
                {!isSubmitting && <span aria-hidden="true">→</span>}
              </button>
            </form>

            <p className="login-signup">
              New here? <Link to="/">Create an account</Link>
            </p>
          </div>

          <p className="login-footer">Your workspace is just a sign-in away.</p>
        </div>

        <aside className="login-art" aria-label="A little inspiration">
          <div className="login-art-orbit login-art-orbit-one" />
          <div className="login-art-orbit login-art-orbit-two" />
          <div className="login-art-content">
            <span className="login-art-spark" aria-hidden="true">✳</span>
            <p className="login-art-kicker">MAKE ROOM FOR WHAT MATTERS</p>
            <p className="login-art-quote">
              “Great things are done by a series of small things brought
              together.”
            </p>
            <span className="login-art-attribution">A fresh start, every day.</span>
          </div>
          <div className="login-art-bottom" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </aside>
      </section>
    </main>
  );
};

export default Login;
