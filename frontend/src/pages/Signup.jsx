import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Login.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    try {
      const res = await axios.post(
        "http://localhost:3000/api/user/create",
        formData,
      );
      setMessageType("success");
      setMessage(res.data.msg);
    } catch (error) {
      setMessageType("error");
      setMessage(error.response?.data?.msg || "Unable to create account");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-label="Create an account">
        <div className="login-form-panel">
          <Link className="login-brand" to="/login" aria-label="Go to sign in">
            <span className="login-brand-mark" aria-hidden="true">w</span>
            <span>workspace</span>
          </Link>

          <div className="login-content">
            <p className="login-eyebrow">YOUR NEXT CHAPTER</p>
            <h1>Make yourself at home.</h1>
            <p className="login-intro">
              Create an account and get started in just a moment.
            </p>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="signup-name">Your name</label>
                <input
                  autoComplete="name"
                  id="signup-name"
                  name="name"
                  onChange={handleChange}
                  placeholder="What should we call you?"
                  required
                  type="text"
                  value={formData.name}
                />
              </div>

              <div className="login-field">
                <label htmlFor="signup-email">Email address</label>
                <input
                  autoComplete="email"
                  id="signup-email"
                  name="email"
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  type="email"
                  value={formData.email}
                />
              </div>

              <div className="login-field">
                <label htmlFor="signup-password">Password</label>
                <input
                  autoComplete="new-password"
                  id="signup-password"
                  name="password"
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  type="password"
                  value={formData.password}
                />
              </div>

              <div className="login-field">
                <label htmlFor="signup-phone">
                  Phone number <span className="signup-optional">(optional)</span>
                </label>
                <input
                  autoComplete="tel"
                  id="signup-phone"
                  inputMode="numeric"
                  maxLength={15}
                  name="phone"
                  onChange={handleChange}
                  pattern="[0-9]*"
                  placeholder="Digits only"
                  type="tel"
                  value={formData.phone}
                />
              </div>

              {message && (
                <p
                  className={`login-message signup-message-${messageType}`}
                  role={messageType === "error" ? "alert" : "status"}
                >
                  {message}
                </p>
              )}

              <button
                className="login-submit"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? "Creating your account..." : "Create account"}
                {!isSubmitting && <span aria-hidden="true">→</span>}
              </button>
            </form>

            <p className="login-signup">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>

          <p className="login-footer">Your workspace is just a step away.</p>
        </div>

        <aside className="login-art" aria-label="A little inspiration">
          <div className="login-art-orbit login-art-orbit-one" />
          <div className="login-art-orbit login-art-orbit-two" />
          <div className="login-art-content">
            <span className="login-art-spark" aria-hidden="true">✳</span>
            <p className="login-art-kicker">A GOOD PLACE TO BEGIN</p>
            <p className="login-art-quote">
              Small steps today can lead to somewhere wonderful.
            </p>
            <span className="login-art-attribution">
              We’re glad you’re here.
            </span>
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

export default Signup;
