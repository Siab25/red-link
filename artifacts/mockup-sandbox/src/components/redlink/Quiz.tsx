import { useState } from "react";
import { BackButton, PageCard } from "./BrandHeader";
import type { QuizQuestion } from "../../types/redlink";

interface QuizProps {
  questions: QuizQuestion[];
  onBack: () => void;
  onComplete: (score: number) => number;
}

export function Quiz({ questions, onBack, onComplete }: QuizProps) {
  const [answers, setAnswers] = useState<Array<number | null>>(
    () => questions.map(() => null),
  );
  const [result, setResult] = useState<{ score: number; xp: number } | null>(
    null,
  );
  const [message, setMessage] = useState("");

  function selectAnswer(questionIndex: number, answerIndex: number) {
    setAnswers((current) => {
      const next = [...current];
      next[questionIndex] = answerIndex;
      return next;
    });
    setMessage("");
  }

  function finishQuiz() {
    if (answers.some((answer) => answer === null)) {
      setMessage("Please answer every question.");
      return;
    }

    const score = questions.reduce(
      (total, question, index) =>
        total + (answers[index] === question.answer ? 1 : 0),
      0,
    );
    setResult({ score, xp: onComplete(score) });
  }

  function tryAgain() {
    setAnswers(questions.map(() => null));
    setResult(null);
    setMessage("");
  }

  return (
    <main className="container">
      <PageCard>
        <BackButton onClick={onBack} />
        <p className="eyebrow">CHECK YOUR KNOWLEDGE</p>
        <h2>REDLINK Quiz</h2>

        {result ? (
          <div className="quiz-result center">
            <div className="result-medal">+</div>
            <p className="eyebrow">QUIZ COMPLETE</p>
            <h3>
              {result.score} / {questions.length}
            </h3>
            <p>
              You earned <strong>{result.xp} XP</strong>
            </p>
            <button className="button" onClick={tryAgain}>
              Try again
            </button>
            <button className="button button-secondary" onClick={onBack}>
              ← Home
            </button>
          </div>
        ) : (
          <>
            {questions.map((question, questionIndex) => (
              <fieldset className="quiz-question" key={question.q}>
                <legend>
                  {questionIndex + 1}. {question.q}
                </legend>
                <div className="quiz-options">
                  {question.options.map((option, optionIndex) => (
                    <button
                      className={
                        answers[questionIndex] === optionIndex
                          ? "quiz-option selected"
                          : "quiz-option"
                      }
                      key={option}
                      onClick={() => selectAnswer(questionIndex, optionIndex)}
                      type="button"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
            {message && <p className="error">{message}</p>}
            <button className="button button-green" onClick={finishQuiz}>
              Finish quiz
            </button>
          </>
        )}
      </PageCard>
    </main>
  );
}