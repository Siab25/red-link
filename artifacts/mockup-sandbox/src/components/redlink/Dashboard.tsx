import { PageCard, ProgressBar } from "./BrandHeader";
import type { RedlinkPage, RedlinkUser } from "../../types/redlink";

interface DashboardProps {
  user: RedlinkUser;
  onNavigate: (page: RedlinkPage) => void;
  onLogout: () => void;
}

export function Dashboard({ user, onNavigate, onLogout }: DashboardProps) {
  const progress = Math.round((user.completed.length / 24) * 100);

  return (
    <main className="container">
      <PageCard className="welcome-card center">
        <div className="hero-orb" aria-hidden="true">
          +
        </div>
        <p className="eyebrow">RED CROSS CLUB MEMBER</p>
        <h2>Welcome, {user.name}</h2>
        <p className="motto">“When Everyone Freezes, We Respond.”</p>
        <p className="school-name">Edgar Lungu National STEM Secondary School</p>
        <p className="muted">Your calm, prepared response starts here.</p>
      </PageCard>

      <PageCard>
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR LEARNING SPACE</p>
            <h2>REDLINK Dashboard</h2>
          </div>
          <span className="status-chip">{user.xp} XP</span>
        </div>
        <div className="dashboard-grid">
          <button className="dashboard-button" onClick={() => onNavigate("academy")}>
            <span className="dashboard-icon">+</span>
            <strong>First Aid Academy</strong>
            <small>24 practical lessons</small>
          </button>
          <button
            className="dashboard-button dashboard-alert"
            onClick={() => onNavigate("response")}
          >
            <span className="dashboard-icon">!</span>
            <strong>Emergency Response</strong>
            <small>When Everyone Freezes, We Respond</small>
          </button>
          <button
            className="dashboard-button dashboard-blue"
            onClick={() => onNavigate("quiz")}
          >
            <span className="dashboard-icon">?</span>
            <strong>REDLINK Quiz</strong>
            <small>Test your knowledge</small>
          </button>
          <button
            className="dashboard-button dashboard-dark"
            onClick={() => onNavigate("profile")}
          >
            <span className="dashboard-icon">●</span>
            <strong>My Profile</strong>
            <small>XP, badges and progress</small>
          </button>
        </div>
      </PageCard>

      <PageCard>
        <div className="section-heading">
          <div>
            <p className="eyebrow">KEEP MOVING FORWARD</p>
            <h2>Academy Progress</h2>
          </div>
          <span className="progress-percent">{progress}%</span>
        </div>
        <ProgressBar
          value={progress}
          label={`${user.completed.length} / 24 lessons completed — ${progress}%`}
        />
      </PageCard>

      <PageCard className="center logout-card">
        <button className="button button-secondary" onClick={onLogout}>
          Log out
        </button>
      </PageCard>
    </main>
  );
}