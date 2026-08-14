import Link from "next/link";

export default function Register() {
  return (
    <main className="auth">
      <div className="authBox">
        <Link href="/" className="back">
          ← AliEarns
        </Link>

        <h1>Create your account</h1>

        <p className="muted">
          Your account must be activated before you can use
          earning activities.
        </p>

        <form action="/activate">
          <label>Full name</label>
          <input
            name="name"
            type="text"
            placeholder="Your full name"
            required
          />

          <label>Email address</label>
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            required
          />

          <label>M-Pesa phone number</label>
          <input
            name="phone"
            type="tel"
            placeholder="07XXXXXXXX"
            required
          />

          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="Create a password"
            required
          />

          <div className="fee">
            <span>Account activation</span>
            <strong>KES 45</strong>
          </div>

          <button className="button full">
            Continue to M-Pesa
          </button>
        </form>

        <p className="center">
          Already have an account? <Link href="/login">Login</Link>
        </p>
      </div>
    </main>
  );
}
