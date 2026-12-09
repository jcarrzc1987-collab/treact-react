import { useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "idle", message: "" });

  function handleSubmit(event) {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus({ type: "error", message: "Enter a valid e-mail address, like name@example.com." });
      return;
    }
    setStatus({ type: "success", message: "Thanks! You're on the list." });
    setEmail("");
  }

  return (
    <>
      <form className="signup-form" onSubmit={handleSubmit} noValidate>
        <input
          type="email"
          placeholder="Your E-mail Address"
          aria-label="Your e-mail address"
          aria-invalid={status.type === "error"}
          aria-describedby="formNote"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status.type === "error") setStatus({ type: "idle", message: "" });
          }}
        />
        <button className="btn" type="submit">Get Started</button>
      </form>
      <div className={`form-note ${status.type}`} id="formNote" role="status">
        {status.message}
      </div>
    </>
  );
}
