import { useEffect, useState } from "react";
import { Academy } from "./components/redlink/Academy";
import { AuthScreen, validateRegistration } from "./components/redlink/AuthScreen";
import {
  BrandFooter,
  BrandHeader,
} from "./components/redlink/BrandHeader";
import { Dashboard } from "./components/redlink/Dashboard";
import { EmergencyResponse } from "./components/redlink/EmergencyResponse";
import { LessonView } from "./components/redlink/LessonView";
import { Profile } from "./components/redlink/Profile";
import { Quiz } from "./components/redlink/Quiz";
import { lessons, quizQuestions } from "./data/redlinkData";
import {
  clearCurrentUsername,
  getUsers,
  normalizeUser,
  restoreCurrentUser,
  saveUser,
  setCurrentUsername,
} from "./lib/prototypeStorage";
import type { RedlinkPage, RedlinkUser } from "./types/redlink";

type ApiStatus = "checking" | "online" | "offline";

function App() {
  const restoredUser = restoreCurrentUser();
  const [user, setUser] = useState<RedlinkUser | null>(restoredUser);
  const [page, setPage] = useState<RedlinkPage>(
    restoredUser ? "home" : "login",
  );
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [apiStatus, setApiStatus] = useState<ApiStatus>("checking");

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 4000);

    fetch("/api/redlink/status", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("API unavailable");
        setApiStatus("online");
      })
      .catch(() => setApiStatus("offline"))
      .finally(() => window.clearTimeout(timeout));

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, []);

  function commitUser(nextUser: RedlinkUser) {
    const normalized = normalizeUser(nextUser);
    setUser(normalized);
    saveUser(normalized);
  }

  function handleRegister(
    name: string,
    username: string,
    password: string,
  ): string | null {
    const validationError = validateRegistration(name, username, password);
    if (validationError) return validationError;

    const normalizedUsername = username.trim().toLowerCase();
    if (getUsers().some((item) => item.username === normalizedUsername)) {
      return "Username already exists.";
    }

    saveUser({
      name: name.trim(),
      username: normalizedUsername,
      password,
      xp: 0,
      completed: [],
      quizAttempts: 0,
      badges: [],
    });
    return null;
  }

  function handleLogin(username: string, password: string): string | null {
    const normalizedUsername = username.trim().toLowerCase();
    const found = getUsers().find(
      (item) =>
        item.username === normalizedUsername && item.password === password,
    );

    if (!found) return "Incorrect username or password.";

    const nextUser = normalizeUser(found);
    setUser(nextUser);
    setCurrentUsername(nextUser.username);
    setPage("home");
    return null;
  }

  function handleLogout() {
    setUser(null);
    clearCurrentUsername();
    setPage("login");
    setActiveLessonId(null);
  }

  function openLesson(id: string) {
    setActiveLessonId(id);
    setPage("lesson");
  }

  function completeLesson() {
    if (!user || !activeLessonId || user.completed.includes(activeLessonId)) {
      return;
    }

    const completed = [...user.completed, activeLessonId];
    const badges = [...user.badges];
    const addBadge = (badge: string) => {
      if (!badges.includes(badge)) badges.push(badge);
    };

    if (completed.length >= 1) addBadge("First Step");
    if (completed.length >= 12) addBadge("Halfway Hero");
    if (completed.length >= 24) addBadge("REDLINK Graduate");

    commitUser({
      ...user,
      completed,
      xp: user.xp + 10,
      badges,
    });
    setPage("academy");
  }

  function completeQuiz(score: number): number {
    if (!user) return 0;

    const xp = score * 5;
    const badges = [...user.badges];
    if (score === quizQuestions.length && !badges.includes("Quiz Master")) {
      badges.push("Quiz Master");
    }

    commitUser({
      ...user,
      xp: user.xp + xp,
      quizAttempts: user.quizAttempts + 1,
      badges,
    });
    return xp;
  }

  function renderPage() {
    if (!user) {
      return (
        <AuthScreen
          mode={page === "register" ? "register" : "login"}
          onModeChange={setPage}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      );
    }

    switch (page) {
      case "academy":
        return (
          <Academy
            user={user}
            lessons={lessons}
            onBack={() => setPage("home")}
            onOpenLesson={openLesson}
          />
        );
      case "lesson": {
        const lesson = lessons.find((item) => item.id === activeLessonId);
        if (!lesson) {
          setPage("academy");
          return null;
        }
        return (
          <LessonView
            lesson={lesson}
            completed={user.completed.includes(lesson.id)}
            onBack={() => setPage("academy")}
            onComplete={completeLesson}
          />
        );
      }
      case "response":
        return <EmergencyResponse onBack={() => setPage("home")} />;
      case "quiz":
        return (
          <Quiz
            questions={quizQuestions}
            onBack={() => setPage("home")}
            onComplete={completeQuiz}
          />
        );
      case "profile":
        return <Profile user={user} onBack={() => setPage("home")} />;
      case "home":
      default:
        return (
          <Dashboard user={user} onNavigate={setPage} onLogout={handleLogout} />
        );
    }
  }

  return (
    <div className="redlink-app">
      <BrandHeader apiStatus={apiStatus} />
      {renderPage()}
      <BrandFooter />
    </div>
  );
}

export default App;