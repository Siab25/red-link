import { BackButton, PageCard, ProgressBar } from "./BrandHeader";
import type { Lesson, RedlinkUser } from "../../types/redlink";

interface AcademyProps {
  user: RedlinkUser;
  lessons: Lesson[];
  onBack: () => void;
  onOpenLesson: (id: string) => void;
}

export function Academy({
  user,
  lessons,
  onBack,
  onOpenLesson,
}: AcademyProps) {
  const progress = Math.round((user.completed.length / lessons.length) * 100);

  return (
    <main className="container">
      <PageCard>
        <BackButton onClick={onBack} />
        <div className="section-heading academy-heading">
          <div>
            <p className="eyebrow">LEARN, PRACTISE, RESPOND</p>
            <h2>First Aid Academy</h2>
          </div>
          <span className="status-chip">{user.xp} XP</span>
        </div>
        <p className="lead-copy">
          Complete the lessons and learn how to respond safely to emergencies
          while developing healthy habits.
        </p>
        <ProgressBar
          value={progress}
          label={`${user.completed.length} of ${lessons.length} lessons completed — ${progress}%`}
        />
      </PageCard>

      <div className="lesson-list">
        {lessons.map((lesson, index) => {
          const completed = user.completed.includes(lesson.id);
          return (
            <article className="lesson-card" key={lesson.id}>
              <div className="lesson-number">{String(index + 1).padStart(2, "0")}</div>
              <div className="lesson-summary">
                <div className="lesson-title-row">
                  <h3>{lesson.title}</h3>
                  <span className={completed ? "completion complete" : "completion"}>
                    {completed ? "Completed" : "Not completed"}
                  </span>
                </div>
                <p>{lesson.objective}</p>
                <button className="button" onClick={() => onOpenLesson(lesson.id)}>
                  Open lesson
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}