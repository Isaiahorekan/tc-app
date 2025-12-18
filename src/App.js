import { useState } from "react";
import { screens } from "./lessons";

const allBadges = [
  { name: "First 5 Lessons", requirement: 5 },
  { name: "First Quiz Perfect", requirement: 1 },
  { name: "XP 100+", requirement: 100 },
];

const modules = [
  { name: "Money Basics", start: 0, end: 9 },
  { name: "Saving & Budgeting", start: 10, end: 19 },
  { name: "Investing", start: 20, end: 29 },
  // Add more modules as needed
];

function App() {
  const [current, setCurrent] = useState(null); // null = dashboard, number = lesson index
  const [xp, setXp] = useState(0);
  const [streak] = useState(0); // <-- fixed: removed unused setStreak
  const [completedLessons, setCompletedLessons] = useState([]);
  const [unlockedRules, setUnlockedRules] = useState([]);
  const [openModules, setOpenModules] = useState({});

  const ruleUnlocks = {
    5: "🎉 Rule unlocked: Always save before spending!",
    10: "🎯 Quiz unlocked: Can you list 3 ways to track spending?",
    20: "💡 Rule unlocked: Track all subscriptions monthly",
    30: "🎯 Mini-quiz: Identify needs vs wants in your spending!"
  };

  const completeLesson = (lessonIndex) => {
    if (!completedLessons.includes(lessonIndex)) {
      setCompletedLessons([...completedLessons, lessonIndex]);
      setXp(xp + 5);
      if (ruleUnlocks[lessonIndex]) {
        setUnlockedRules([...unlockedRules, ruleUnlocks[lessonIndex]]);
      }
    }
    setCurrent(lessonIndex);
  };

  const goToDashboard = () => setCurrent(null);

  const badges = allBadges.map(badge => {
    const earned = badge.requirement <= completedLessons.length || badge.requirement <= xp;
    return { ...badge, earned };
  });

  const toggleModule = (moduleName) => {
    setOpenModules({ ...openModules, [moduleName]: !openModules[moduleName] });
  };

  // Dashboard view
  if (current === null) {
    return (
      <div style={{ padding: 40, fontFamily: "Arial, sans-serif", backgroundColor: "#F3E8FF", minHeight: "100vh" }}>
        <h1 style={{ color: "#6A0DAD", fontSize: 48, marginBottom: 10 }}>TC</h1>
        <p style={{ fontSize: 18, marginBottom: 20 }}>
          Reasoning together, Questioning everything and sticking to what works
        </p>

        <p style={{ fontWeight: "bold", marginBottom: 20 }}>XP: {xp} | Streak: {streak} days</p>

        <div style={{ backgroundColor: "#E6CCFF", borderRadius: 8, height: 20, marginBottom: 20 }}>
          <div style={{
            width: `${(completedLessons.length / screens.length) * 100}%`,
            height: "100%",
            backgroundColor: "#6A0DAD",
            borderRadius: 8
          }}></div>
        </div>

        <h2 style={{ color: "#6A0DAD" }}>Lessons</h2>
        <div style={{ marginBottom: 20 }}>
          {modules.map((module, idx) => (
            <div key={idx} style={{ marginBottom: 15 }}>
              <button
                onClick={() => toggleModule(module.name)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "10px 15px",
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                  backgroundColor: "#B19CD9",
                  color: "white",
                  fontWeight: "bold",
                  marginBottom: 5
                }}
              >
                {module.name} {openModules[module.name] ? "▼" : "▶"}
              </button>

              {openModules[module.name] && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 5 }}>
                  {screens.slice(module.start, module.end + 1).map((screen, i) => {
                    const index = module.start + i;
                    const completed = completedLessons.includes(index);
                    const locked = index > completedLessons.length;
                    return (
                      <button
                        key={index}
                        onClick={() => completeLesson(index)}
                        disabled={locked}
                        style={{
                          padding: "8px 12px",
                          borderRadius: 8,
                          border: "none",
                          cursor: locked ? "not-allowed" : "pointer",
                          backgroundColor: completed ? "#9B30FF" : "#B19CD9",
                          color: "white",
                          opacity: locked ? 0.5 : 1
                        }}
                      >
                        {screen.title} {completed ? "✅" : locked ? "🔒" : ""}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        <h2 style={{ color: "#6A0DAD" }}>Badges</h2>
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          {badges.map((badge, idx) => (
            <div key={idx} style={{
              padding: "8px 12px",
              borderRadius: 8,
              backgroundColor: badge.earned ? "#6A0DAD" : "#E6CCFF",
              color: badge.earned ? "white" : "#6A0DAD",
              fontWeight: "bold"
            }}>
              {badge.name}
            </div>
          ))}
        </div>

        <h2 style={{ color: "#6A0DAD" }}>Rules Unlocked</h2>
        <ul>
          {unlockedRules.map((rule, idx) => (
            <li key={idx} style={{ marginBottom: 5, color: "#9B30FF" }}>{rule}</li>
          ))}
        </ul>
      </div>
    );
  }

  // Lesson view with Back / Continue
  return (
    <div style={{ padding: 40, fontFamily: "Arial, sans-serif", backgroundColor: "#F3E8FF", minHeight: "100vh" }}>
      <h1 style={{ color: "#6A0DAD", marginBottom: 15 }}>{screens[current].title}</h1>
      {screens[current].body.map((line, index) => (
        <p key={index} style={{ fontSize: 18, marginBottom: 10 }}>{line}</p>
      ))}

      <div style={{ marginTop: 30 }}>
        <button
          onClick={() => setCurrent(current - 1)}
          disabled={current === 0}
          style={{
            marginRight: 10,
            padding: "10px 20px",
            backgroundColor: "#B19CD9",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: current === 0 ? "not-allowed" : "pointer"
          }}
        >
          Back
        </button>

        <button
          onClick={() => setCurrent(current + 1)}
          disabled={current === screens.length - 1}
          style={{
            padding: "10px 20px",
            backgroundColor: "#6A0DAD",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: current === screens.length - 1 ? "not-allowed" : "pointer"
          }}
        >
          Continue
        </button>

        <button
          onClick={goToDashboard}
          style={{
            marginLeft: 10,
            padding: "10px 20px",
            backgroundColor: "#9B30FF",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer"
          }}
        >
          Dashboard
        </button>
      </div>
    </div>
  );
}

export default App;



