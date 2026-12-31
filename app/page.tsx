
import Link from "next/link";

export default function HomePage() {
  return (
    <main style={styles.container}>
      <nav style={styles.navbar}>
        <h2 style={styles.logo}>Mero App</h2>

        <div style={styles.navLinks}>
          <Link href="/" style={styles.navLink}>Home</Link>
          <Link href="/login" style={styles.navLink}>Login</Link>
          <Link href="/register" style={styles.navLink}>Register</Link>
        </div>
      </nav>

      <section style={styles.hero}>
        <h1>Welcome to Mero App</h1>

        <p>
          Your journey starts here. Create an account
          or login to continue.
        </p>

        <div style={styles.buttons}>
          <Link href="/login" style={styles.loginButton}>
            Login
          </Link>

          <Link href="/register" style={styles.registerButton}>
            Create Account
          </Link>
        </div>
      </section>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #dbeafe, #ede9fe)",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 7%",
    background: "#ffffff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  },
  logo: {
    color: "#2563eb",
    fontSize: "25px",
    margin: 0,
  },
  navLinks: {
    display: "flex",
    gap: "25px",
    flexWrap: "wrap",
  },
  navLink: {
    color: "#334155",
    textDecoration: "none",
    fontWeight: "bold",
  },
  hero: {
    minHeight: "75vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "30px",
    color: "#1e293b",
  },
  buttons: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: "20px",
  },
  loginButton: {
    background: "#2563eb",
    color: "white",
    padding: "13px 28px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
  },
  registerButton: {
    background: "#16a34a",
    color: "white",
    padding: "13px 28px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
  },
};
