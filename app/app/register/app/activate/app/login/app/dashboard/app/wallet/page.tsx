import Link from "next/link";

export default function Wallet() {
  return (
    <main className="dashboard">
      <Link href="/dashboard">← Dashboard</Link>

      <h1>My Wallet</h1>

      <div className="balance large">
        <p>Available balance</p>
        <strong>KES 0.00</strong>
      </div>

      <br />

      <button className="button">
        Request Withdrawal
      </button>

      <div className="card history">
        <h2>Transactions</h2>

        <p className="muted">
          No transactions yet.
        </p>
      </div>
    </main>
  );
}
