import Link from "next/link";

export default function Home() {
  return (
    <>
      <nav className="nav">
        <div className="logo">AliEarns</div>

        <div>
          <Link href="/login" className="navLink">
            Login
          </Link>

          <Link href="/register" className="button">
            Register
          </Link>
        </div>
      </nav>

      <main>
        <section className="hero">
          <p className="tag">KENYA REWARDS PLATFORM</p>

          <h1>Complete activities.<br />Earn rewards.</h1>

          <p>
            Earn rewards through eligible surveys, advertisements,
            content and approved online tasks.
          </p>

          <Link href="/register" className="button big">
            Join AliEarns
          </Link>

          <div className="activation">
            <strong>KES 45</strong>
            <span>one-time account activation fee via M-Pesa</span>
          </div>
        </section>

        <section className="section">
          <h2>Ways to earn</h2>

          <div className="cards">
            <div className="card">
              <div className="icon">📝</div>
              <h3>Surveys</h3>
              <p>
                Complete eligible surveys and receive the reward
                displayed for each task.
              </p>
            </div>

            <div className="card">
              <div className="icon">📺</div>
              <h3>Watch Ads</h3>
              <p>
                Watch qualifying advertisements and videos for
                approved rewards.
              </p>
            </div>

            <div className="card">
              <div className="icon">📰</div>
              <h3>Blogs</h3>
              <p>
                Read or contribute approved content where rewards
                are available.
              </p>
            </div>

            <div className="card">
              <div className="icon">💬</div>
              <h3>Chat & Tasks</h3>
              <p>
                Complete legitimate and moderated online tasks.
              </p>
            </div>
          </div>
        </section>

        <section className="section light">
          <h2>How AliEarns works</h2>

          <div className="steps">
            <div>
              <b>1</b>
              <h3>Create an account</h3>
              <p>Register using your details and M-Pesa number.</p>
            </div>

            <div>
              <b>2</b>
              <h3>Activate</h3>
              <p>Pay the one-time KES 45 activation fee.</p>
            </div>

            <div>
              <b>3</b>
              <h3>Complete activities</h3>
              <p>Choose eligible activities available to you.</p>
            </div>

            <div>
              <b>4</b>
              <h3>Withdraw</h3>
              <p>Request a withdrawal when you meet the requirements.</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <strong>AliEarns</strong>
        <p>
          Earnings vary by activity and availability. No income is
          guaranteed.
        </p>
      </footer>
    </>
  );
}
