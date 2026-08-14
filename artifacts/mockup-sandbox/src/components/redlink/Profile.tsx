import { BackButton, PageCard } from "./BrandHeader";
import type { RedlinkUser } from "../../types/redlink";

interface ProfileProps {
  user: RedlinkUser;
  onBack: () => void;
}

export function Profile({ user, onBack }: ProfileProps) {
  return (
    <main className="container">
      <PageCard>
        <BackButton onClick={onBack} />
        <p className="eyebrow">YOUR REDLINK RECORD</p>
        <h2>My Profile</h2>

        <div className="profile-intro">
          <div className="profile-avatar">{user.name.charAt(0).toUpperCase()}</div>
          <div>
            <h3>{user.name}</h3>
            <p className="muted">@{user.username}</p>
          </div>
        </div>

        <div className="profile-stats">
          <div>
            <strong>{user.xp}</strong>
            <span>XP earned</span>
          </div>
          <div>
            <strong>{user.completed.length}</strong>
            <span>Lessons complete</span>
          </div>
          <div>
            <strong>{user.quizAttempts}</strong>
            <span>Quiz attempts</span>
          </div>
        </div>

        <h3>Badges</h3>
        {user.badges.length === 0 ? (
          <p className="empty-state">No badges yet. Start learning!</p>
        ) : (
          <div className="badges">
            {user.badges.map((badge) => (
              <span className="badge" key={badge}>
                {badge}
              </span>
            ))}
          </div>
        )}
      </PageCard>
    </main>
  );
}