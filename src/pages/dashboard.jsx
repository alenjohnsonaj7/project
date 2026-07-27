function Dashboard() {
  return (
    <div className="dashboard">

      <nav className="navbar">
        <h2>📚 LearnLoop</h2>

        <div>
          <button className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="welcome">
        <h1>Welcome 👋</h1>
        <p>Learn • Teach • Connect</p>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search Skills (React, Python, AI...)"
        />
        <button>Search</button>
      </div>

      <div className="cards">

        <div className="card">
          <h3>🎓 Skills I Can Teach</h3>
          <p>Python</p>
          <p>React</p>
          <p>Java</p>
        </div>

        <div className="card">
          <h3>📚 Skills I Want to Learn</h3>
          <p>AWS</p>
          <p>Artificial Intelligence</p>
          <p>Flutter</p>
        </div>

        <div className="card">
          <h3>👥 Find Mentors</h3>
          <button>View Mentors</button>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;