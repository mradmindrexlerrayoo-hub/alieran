import Link from "next/link";

const tasks = [
  {
    icon: "📝",
    name: "Surveys",
    description: "Complete available surveys.",
  },
  {
    icon: "📺",
    name: "Watch Ads",
    description: "Watch qualifying advertisements.",
  },
  {
    icon: "📰",
    name: "Blogs",
    description: "Complete approved content tasks.",
  },
  {
    icon: "💬",
    name: "Chat & Tasks",
    description: "Complete available moderated tasks.",
  },
];

export default function Dashboard() {
  return (
    <main>
      <nav className="nav">
        <div className="logo">AliEarns</div>

        <Link href="/" className="navLink">
          Logout
        </Link>
      </nav>

      <div className="dashboard">
        <div className="welcome">
          <div>
            <p className="muted">Welcome back</p>
            <h1>Your AliEarns Dashboard</h1>
          </div>

          <span className="active">
            ● Account Activated
          </span>
        </div>

        <div className="balances">
          <div className="balance">
            <p>Available Balance</p>
            <strong>KES 0.00</strong>
          </div>

          <div className="balance">
            <p>Pending Rewards</p>
            <strong>KES 0.00</strong>
          </div>

          <div className="balance">
            <p>Total Earned</p>
            <strong>KES 0.00</strong>
          </div>
        </div>

        <h2>Available activities</h2>

        <div className="cards">
          {tasks.map((task) => (
            <div className="card" key={task.name}>
              <div className="icon">{task.icon}</div>
              <h3>{task.name}</h3>
              <p>{task.description}</p>
              <button className="button">
                Start
              </button>
            </div>
          ))}
        </div>

        <div className="dashboardLinks">
          <Link href="/wallet" className="card">
            <h3>💰 Wallet</h3>
            <p>View balance and withdrawals.</p>
          </Link>

          <Link href="/history" className="card">
            <h3>📊 Activity History</h3>
            <p>View your completed activities.</p>
          </Link>
        </div>
      </div>
    </main>
  );
}
