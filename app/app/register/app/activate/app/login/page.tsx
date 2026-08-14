import Link from "next/link";

export default function Login() {
  return (
    <main className="auth">
      <div className="authBox">
        <Link href="/" className="back">
          ← AliEarns
        </Link>

        <h1>Welcome back</h1>

        <form action="/dashboard">
          <label>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Your password"
            required
          />

          <button className="button full">
            Login
          </button>
        </form>

        <p className="center">
          Don't have an account?{" "}
          <Link href="/register">Register</Link>
        </p>
      </div>
    </main>
  );
}
