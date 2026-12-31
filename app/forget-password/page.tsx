
"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgetPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email address.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>🔐</div>

        <h1 style={styles.heading}>Forgot Password?</h1>

        <p style={styles.subtitle}>
          Don't worry! Enter your email address and
          we will help you reset your password.
        </p>

        {submitted ? (
          <div style={styles.success}>
            <h3>Request submitted!</h3>
            <p>
              If this email is registered, you will
              receive instructions to reset your password.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label style={styles.label}>Email Address</label>

            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />

            <button type="submit" style={styles.button}>
              Reset Password
            </button>
          </form>
        )}

        <p style={styles.footer}>
          Remember your password?{" "}
          <Link href="/login" style={styles.link}>
            Back to Login
          </Link>
        </p>
      </div>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #dbeafe, #ede9fe)",
    padding: "20px",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    background: "#ffffff",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 35px rgba(0,0,0,0.12)",
    textAlign: "center",
  },
  icon: {
    fontSize: "48px",
    marginBottom: "15px",
  },
  heading: {
    color: "#1e293b",
    fontSize: "28px",
    marginBottom: "12px",
  },
  subtitle: {
    color: "#64748b",
    fontSize: "14px",
    lineHeight: "1.6",
    marginBottom: "30px",
  },
  label: {
    display: "block",
    textAlign: "left",
    marginBottom: "8px",
    color: "#334155",
    fontWeight: "600",
  },
  input: {
    width: "100%",
    padding: "13px",
    marginBottom: "20px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "15px",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  success: {
    background: "#dcfce7",
    color: "#166534",
    padding: "15px",
    borderRadius: "8px",
    fontSize: "14px",
    lineHeight: "1.5",
  },
  footer: {
    marginTop: "25px",
    color: "#64748b",
    fontSize: "14px",
  },
  link: {
    color: "#2563eb",
    fontWeight: "bold",
    textDecoration: "none",
  },
};
