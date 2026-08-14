import { BackButton, PageCard } from "./BrandHeader";
import type { Lesson } from "../../types/redlink";

interface LessonViewProps {
  lesson: Lesson;
  completed: boolean;
  onBack: () => void;
  onComplete: () => void;
}

export function LessonView({
  lesson,
  completed,
  onBack,
  onComplete,
}: LessonViewProps) {
  return (
    <main className="container">
      <PageCard className="lesson-screen">
        <BackButton onClick={onBack} children="← Back to Academy" />
        <p className="eyebrow">FIRST AID ACADEMY • LESSON</p>
        <h2>{lesson.title}</h2>

        <section className="lesson-section">
          <h3>Learning Objective</h3>
          <p>{lesson.objective}</p>
        </section>

        <section className="lesson-section">
          <h3>First-Aid Lesson</h3>
          {lesson.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className="health-talk">
          <p className="eyebrow">TEEN HEALTH TALK</p>
          <h3>Health belongs in the conversation.</h3>
          <p>{lesson.health}</p>
        </section>

        <section className="response-box">
          <p className="eyebrow">REMEMBER</p>
          <p className="remember-text">{lesson.remember}</p>
        </section>

        <section className="challenge-box">
          <p className="eyebrow">PRACTICAL CHALLENGE</p>
          <h3>Think like a responder.</h3>
          <p>{lesson.challenge}</p>
        </section>

        <section className="video-box">
          <p className="eyebrow">SUPPLEMENTARY LEARNING</p>
          <h3>Recommended video search</h3>
          <p>
            Use videos as supplementary learning and follow your qualified
            instructor&apos;s training.
          </p>
          <button
            className="button button-blue"
            onClick={() => window.open(lesson.video, "_blank", "noopener,noreferrer")}
          >
            Watch video
          </button>
        </section>

        {completed ? (
          <div className="response-box completed-box">
            <h3>Lesson completed</h3>
            <p>You have already completed this lesson.</p>
          </div>
        ) : (
          <button className="button button-green" onClick={onComplete}>
            Mark lesson complete · +10 XP
          </button>
        )}
      </PageCard>
    </main>
  );
}