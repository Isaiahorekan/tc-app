import { useState, useEffect } from "react";
import './App.css';
import { screens, modules } from "./lessons";
import logo from './logo.png'; // Make sure the file exists in the src folder!

function App() {
  const [current, setCurrent] = useState(null);
  const [completedLessons, setCompletedLessons] = useState(() => {
    const saved = localStorage.getItem('doercap_completed');
    return saved ? JSON.parse(saved) : [];
  });
  const [openModules, setOpenModules] = useState({});
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(() => {
    return !localStorage.getItem('doercap_email_captured');
  });
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const progressPercent = (completedLessons.length / screens.length) * 100;

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('doercap_completed', JSON.stringify(completedLessons));
  }, [completedLessons]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (current === null) return;
      if (e.key === 'ArrowLeft' && current > 0) {
        setCurrent(current - 1);
        setFadeIn(false);
        setTimeout(() => setFadeIn(true), 10);
      }
      if (e.key === 'ArrowRight' && current < screens.length - 1) {
        setCurrent(current + 1);
        setFadeIn(false);
        setTimeout(() => setFadeIn(true), 10);
      }
      if (e.key === ' ' && screens[current].type === 'lesson' && !completedLessons.includes(current)) {
        e.preventDefault();
        markComplete();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [current, completedLessons]);

  // Fade in effect
  useEffect(() => {
    if (current !== null) {
      setFadeIn(false);
      setTimeout(() => setFadeIn(true), 10);
    }
  }, [current]);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      localStorage.setItem('doercap_email', email);
      localStorage.setItem('doercap_email_captured', 'true');
      setEmailSubmitted(true);
      setTimeout(() => {
        setShowEmailModal(false);
      }, 2000);
    }
  };

  const markComplete = () => {
    if (current !== null && !completedLessons.includes(current)) {
      setCompletedLessons([...completedLessons, current]);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 2000);
    }
  };

  const getCurrentModule = () => {
    if (current === null) return null;
    return modules.find(m => current >= m.start && current <= m.end);
  };

  const getNextLesson = () => {
    const incomplete = screens.findIndex((_, i) => !completedLessons.includes(i));
    return incomplete !== -1 ? incomplete : null;
  };

  if (current === null) {
    const nextLesson = getNextLesson();
    
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #FAF8FF 0%, #F3EFFF 100%)", fontFamily: '"Tiempos Text", Georgia, serif' }}>
        {showEmailModal && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}>
            <div style={{ background: "#FFF", borderRadius: 20, padding: 48, maxWidth: 500, width: "100%", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
              {!emailSubmitted ? (
                <>
                  <h2 style={{ fontSize: 28, fontWeight: 400, marginBottom: 16, color: "#2D2438" }}>Welcome to Doer Cap 👋</h2>
                  <p style={{ fontSize: 16, color: "#6B5B82", marginBottom: 24, lineHeight: 1.6 }}>
                    Join thousands learning financial literacy. Get updates on new lessons and features.
                  </p>
                  <form onSubmit={handleEmailSubmit}>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      style={{ width: "100%", padding: "14px 20px", borderRadius: 10, border: "2px solid rgba(157,78,221,0.2)", fontSize: 16, marginBottom: 16, fontFamily: '"Tiempos Text", Georgia, serif' }}
                    />
                    <button type="submit" style={{ width: "100%", padding: "14px", background: "linear-gradient(135deg, #9D4EDD, #C77DFF)", color: "#FFF", border: "none", borderRadius: 10, fontSize: 16, fontWeight: 500, cursor: "pointer", marginBottom: 12, fontFamily: '"Tiempos Text", Georgia, serif' }}>
                      Get Started
                    </button>
                    <button type="button" onClick={() => { localStorage.setItem('doercap_email_captured', 'true'); setShowEmailModal(false); }} style={{ width: "100%", padding: "14px", background: "transparent", color: "#9B8AAD", border: "none", fontSize: 14, cursor: "pointer", fontFamily: '"Tiempos Text", Georgia, serif' }}>
                      Skip for now
                    </button>
                  </form>
                </>
              ) : (
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
                  <h2 style={{ fontSize: 24, fontWeight: 400, color: "#10B981", marginBottom: 8 }}>You're all set!</h2>
                  <p style={{ fontSize: 16, color: "#6B5B82" }}>Let's start learning.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {showCelebration && (
          <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 1000, fontSize: 64, animation: "celebrate 0.6s ease-out" }}>🎉</div>
        )}
        
        <style>{`
          @keyframes celebrate {
            0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
            50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
            100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>

        <div style={{ background: "rgba(255,255,255,0.6)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(157,78,221,0.08)", padding: "20px 40px", position: "sticky", top: 0, zIndex: 100 }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img src={logo} alt="Logo" style={{ height: 42, width: 'auto', borderRadius: 8 }} />
              <span style={{ fontSize: 24, fontWeight: 400, letterSpacing: "-0.01em", background: "linear-gradient(135deg, #7B2CBF, #9D4EDD)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Doer Cap</span>
            </div>
            <div style={{ color: "#7B6B92", fontSize: 14 }}>Financial Learning</div>
          </div>
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: 48 }}>
          {nextLesson !== null && (
            <div style={{ background: "linear-gradient(135deg, rgba(157,78,221,0.1), rgba(199,125,255,0.1))", border: "1px solid rgba(157,78,221,0.2)", borderRadius: 18, padding: 32, marginBottom: 32, boxShadow: "0 4px 16px rgba(157,78,221,0.1)" }}>
              <div style={{ color: "#7B2CBF", fontSize: 13, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 500 }}>Continue Learning</div>
              <div style={{ fontSize: 24, fontWeight: 400, color: "#2D2438", marginBottom: 12 }}>{screens[nextLesson].title}</div>
              <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 20 }}>
                <span style={{ fontSize: 14, color: "#6B5B82" }}>Lesson {nextLesson + 1} of {screens.length}</span>
                <span style={{ color: "#9B8AAD" }}>•</span>
                <span style={{ fontSize: 14, color: "#6B5B82" }}>{screens[nextLesson].time} min</span>
              </div>
              <button onClick={() => setCurrent(nextLesson)} style={{ padding: "12px 28px", background: "linear-gradient(135deg, #9D4EDD, #C77DFF)", color: "#FFF", border: "none", borderRadius: 10, cursor: "pointer", fontWeight: 500, fontSize: 15, boxShadow: "0 4px 14px rgba(157,78,221,0.3)", fontFamily: '"Tiempos Text", Georgia, serif' }}>
                Continue →
              </button>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, marginBottom: 48 }}>
            <div style={{ background: "rgba(255,255,255,0.75)", backdropFilter: "blur(12px)", border: "1px solid rgba(157,78,221,0.1)", borderRadius: 18, padding: 32, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
              <div style={{ color: "#9B8AAD", fontSize: 12, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 500 }}>Your Progress</div>
              <div style={{ fontSize: 48, fontWeight: 300, background: "linear-gradient(135deg, #9D4EDD, #C77DFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.03em" }}>{Math.round(progressPercent)}%</div>
              <div style={{ color: "#6B5B82", fontSize: 15, marginTop: 8 }}>{completedLessons.length} of {screens.length} lessons</div>
              <div style={{ marginTop: 20, height: 6, background: "rgba(157,78,221,0.1)", borderRadius: 999, overflow: "hidden" }}>
                <div style={{ width: `${progressPercent}%`, height: "100%", background: "linear-gradient(90deg, #9D4EDD, #C77DFF)", borderRadius: 999, transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)" }}></div>
              </div>
            </div>
            
            <div style={{ background: "rgba(255,255,255,0.75)", backdropFilter: "blur(12px)", border: "1px solid rgba(157,78,221,0.1)", borderRadius: 18, padding: 32, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
              <div style={{ color: "#9B8AAD", fontSize: 12, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 500 }}>Status</div>
              <div style={{ fontSize: 26, fontWeight: 400, color: progressPercent === 100 ? "#10B981" : progressPercent > 50 ? "#9D4EDD" : "#374151", letterSpacing: "-0.01em" }}>
                {progressPercent === 100 ? "Complete!" : progressPercent > 50 ? "On Track" : "Getting Started"}
              </div>
              <div style={{ color: "#6B5B82", fontSize: 14, marginTop: 12, lineHeight: 1.5 }}>
                {progressPercent === 100 ? "All lessons mastered" : progressPercent > 50 ? "Keep up the great work" : "Start your journey"}
              </div>
            </div>
          </div>

          {modules.map((module, idx) => {
            const moduleCompleted = screens.slice(module.start, module.end + 1).every((_, i) => completedLessons.includes(module.start + i));
            const moduleProgress = screens.slice(module.start, module.end + 1).filter((_, i) => completedLessons.includes(module.start + i)).length;
            const moduleTotal = module.end - module.start + 1;
            const progressPct = Math.round((moduleProgress / moduleTotal) * 100);

            return (
              <div key={idx} style={{ marginBottom: 20 }}>
                <button onClick={() => setOpenModules({ ...openModules, [module.name]: !openModules[module.name] })}
                  style={{ width: "100%", padding: "24px 28px", borderRadius: 16, border: "1px solid rgba(157,78,221,0.12)", cursor: "pointer", background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", color: "#2D2438", fontWeight: 400, fontSize: 17, display: "flex", justifyContent: "space-between", boxShadow: "0 2px 10px rgba(0,0,0,0.03)", transition: "all 0.2s", fontFamily: '"Tiempos Text", Georgia, serif' }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 9, height: 9, borderRadius: "50%", background: moduleCompleted ? "linear-gradient(135deg, #10B981, #34D399)" : moduleProgress > 0 ? "linear-gradient(135deg, #9D4EDD, #C77DFF)" : "#D1D5DB", boxShadow: (moduleCompleted || moduleProgress > 0) ? "0 2px 8px rgba(157,78,221,0.3)" : "none" }}></div>
                    <div style={{ textAlign: "left" }}>
                      <div>{module.name}</div>
                      <div style={{ fontSize: 13, color: "#9B8AAD", marginTop: 4 }}>{progressPct}% complete</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <span style={{ fontSize: 14, color: "#9B8AAD", fontWeight: 400 }}>{moduleProgress}/{moduleTotal}</span>
                    <span style={{ color: "#9D4EDD", fontSize: 16, transition: "transform 0.2s", transform: openModules[module.name] ? "rotate(180deg)" : "rotate(0)" }}>▼</span>
                  </div>
                </button>

                {openModules[module.name] && (
                  <div style={{ marginTop: 16, padding: 24, background: "rgba(255,255,255,0.5)", backdropFilter: "blur(12px)", borderRadius: 16, border: "1px solid rgba(157,78,221,0.08)" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
                      {screens.slice(module.start, module.end + 1).map((screen, i) => {
                        const index = module.start + i;
                        const completed = completedLessons.includes(index);
                        const locked = index > 0 && !completedLessons.includes(index - 1);
                        const isQuiz = screen.type === "quiz";

                        return (
                          <button key={index} onClick={() => !locked && setCurrent(index)} disabled={locked}
                            style={{ padding: "18px 20px", borderRadius: 12, border: completed ? "1px solid rgba(16,185,129,0.3)" : "1px solid rgba(157,78,221,0.12)", cursor: locked ? "not-allowed" : "pointer", background: completed ? "rgba(16,185,129,0.06)" : "rgba(255,255,255,0.8)", color: locked ? "#9CA3AF" : "#2D2438", textAlign: "left", fontSize: 14, fontWeight: isQuiz ? 500 : 400, transition: "all 0.2s", boxShadow: completed ? "0 2px 8px rgba(16,185,129,0.12)" : "0 1px 4px rgba(0,0,0,0.02)", fontFamily: '"Tiempos Text", Georgia, serif' }}>
                            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
                              <span style={{ flex: 1, lineHeight: 1.4 }}>{isQuiz ? "📝 " : ""}{screen.title}</span>
                              {completed && <span style={{ color: "#10B981", fontSize: 16 }}>✓</span>}
                              {locked && <span style={{ opacity: 0.4 }}>🔒</span>}
                            </div>
                            <div style={{ fontSize: 12, color: "#9B8AAD" }}>
                              Lesson {index + 1} • {screen.time} min
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const currentScreen = screens[current];
  const isQuiz = currentScreen.type === "quiz";
  const currentModule = getCurrentModule();
  const lessonNumber = current + 1;
  const nextLessonIndex = current < screens.length - 1 ? current + 1 : null;
  const nextLessonPreview = nextLessonIndex !== null ? screens[nextLessonIndex] : null;

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #FAF8FF 0%, #F3EFFF 100%)", fontFamily: '"Tiempos Text", Georgia, serif' }}>
      <div style={{ background: "rgba(255,255,255,0.6)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(157,78,221,0.08)", padding: "20px 40px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img src={logo} alt="Logo" style={{ height: 42, width: 'auto', borderRadius: 8 }} />
            <span style={{ fontSize: 24, fontWeight: 400, letterSpacing: "-0.01em", background: "linear-gradient(135deg, #7B2CBF, #9D4EDD)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Doer Cap</span>
          </div>
          <button onClick={() => { setCurrent(null); setQuizSubmitted(false); setQuizAnswers({}); }}
            style={{ padding: "10px 24px", background: "rgba(157,78,221,0.08)", color: "#7B2CBF", border: "1px solid rgba(157,78,221,0.2)", borderRadius: 10, cursor: "pointer", fontWeight: 400, fontSize: 15, fontFamily: '"Tiempos Text", Georgia, serif' }}>← Dashboard</button>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 48px 0" }}>
        <div style={{ fontSize: 14, color: "#9B8AAD", marginBottom: 8 }}>
          Dashboard {currentModule && <> &gt; {currentModule.name}</>} &gt; Lesson {lessonNumber}
        </div>
        <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
          {screens.map((_, idx) => {
            const isCurrent = idx === current;
            const isCompleted = completedLessons.includes(idx);
            return (
              <div key={idx} style={{ height: 4, flex: 1, background: isCurrent ? "#9D4EDD" : isCompleted ? "#10B981" : "rgba(157,78,221,0.2)", borderRadius: 2, transition: "all 0.3s" }} />
            );
          })}
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 48px 48px" }}>
        <div style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", border: "1px solid rgba(157,78,221,0.1)", borderRadius: 20, padding: 48, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", opacity: fadeIn ? 1 : 0, transform: fadeIn ? "translateY(0)" : "translateY(10px)", transition: "opacity 0.3s ease, transform 0.3s ease" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 24 }}>
            <div>
              <div style={{ fontSize: 13, color: "#9B8AAD", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                Lesson {lessonNumber} of {screens.length}
              </div>
              <h1 style={{ background: "linear-gradient(135deg, #7B2CBF, #9D4EDD)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 8, fontSize: 38, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.2 }}>{currentScreen.title}</h1>
            </div>
            <div style={{ background: "rgba(157,78,221,0.1)", padding: "8px 16px", borderRadius: 8, fontSize: 13, color: "#7B2CBF", whiteSpace: "nowrap" }}>
              {currentScreen.time} min
            </div>
          </div>

          {!isQuiz ? (
            <div>{currentScreen.body.map((line, i) => <p key={i} style={{ fontSize: 20, marginBottom: 20, lineHeight: 1.8, color: "#374151", fontWeight: 400 }}>{line}</p>)}</div>
          ) : (
            <div>
              {currentScreen.questions.map((question, qIdx) => {
                const userAnswer = quizAnswers[qIdx];
                const isCorrect = userAnswer === question.correct;
                const showExplanation = quizSubmitted && userAnswer !== undefined;
                
                return (
                  <div key={qIdx} style={{ marginBottom: 36, padding: 28, background: "rgba(250,248,255,0.9)", borderRadius: 16, border: "1px solid rgba(157,78,221,0.1)" }}>
                    <p style={{ fontWeight: 500, marginBottom: 20, fontSize: 17, color: "#2D2438", lineHeight: 1.5 }}>{question.q}</p>
                    {question.options.map((option, oIdx) => {
                      const isSelected = quizAnswers[qIdx] === oIdx;
                      const isCorrectOption = oIdx === question.correct;
                      const showResult = quizSubmitted;
                      let bgColor = "rgba(255,255,255,0.9)", borderColor = "rgba(157,78,221,0.15)";
                      if (showResult && isCorrectOption) { bgColor = "rgba(16,185,129,0.08)"; borderColor = "rgba(16,185,129,0.4)"; }
                      else if (showResult && isSelected && !isCorrectOption) { bgColor = "rgba(239,68,68,0.06)"; borderColor = "rgba(239,68,68,0.4)"; }
                      else if (isSelected) { borderColor = "rgba(157,78,221,0.4)"; bgColor = "rgba(157,78,221,0.05)"; }

                      return (
                        <button key={oIdx} onClick={() => !quizSubmitted && setQuizAnswers({ ...quizAnswers, [qIdx]: oIdx })} disabled={quizSubmitted}
                          style={{ display: "block", width: "100%", padding: "16px 20px", marginBottom: 12, borderRadius: 12, border: `2px solid ${borderColor}`, background: bgColor, cursor: quizSubmitted ? "default" : "pointer", textAlign: "left", fontSize: 16, color: "#2D2438", transition: "all 0.2s", fontFamily: '"Tiempos Text", Georgia, serif' }}>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span>{option}</span>
                            {showResult && isCorrectOption && <span style={{ color: "#10B981", fontSize: 18 }}>✓</span>}
                            {showResult && isSelected && !isCorrectOption && <span style={{ color: "#EF4444", fontSize: 18 }}>✗</span>}
                          </div>
                        </button>
                      );
                    })}
                    
                    {showExplanation && (
                      <div style={{ marginTop: 16, padding: 16, background: isCorrect ? "rgba(16,185,129,0.05)" : "rgba(157,78,221,0.05)", borderLeft: `3px solid ${isCorrect ? "#10B981" : "#9D4EDD"}`, borderRadius: 8, fontSize: 15, color: "#374151", lineHeight: 1.6, animation: "fadeIn 0.3s ease" }}>
                        <div style={{ fontWeight: 500, marginBottom: 8, color: isCorrect ? "#059669" : "#7B2CBF" }}>
                          {isCorrect ? "✓ Correct!" : "ℹ️ Explanation:"}
                        </div>
                        {question.explanation}
                      </div>
                    )}
                  </div>
                );
              })}

              {!quizSubmitted ? (
                <button onClick={() => { setQuizSubmitted(true); if (currentScreen.questions.every((q, i) => quizAnswers[i] === q.correct) && !completedLessons.includes(current)) { setCompletedLessons([...completedLessons, current]); setShowCelebration(true); setTimeout(() => setShowCelebration(false), 2000); } }}
                  disabled={Object.keys(quizAnswers).length !== currentScreen.questions.length}
                  style={{ padding: "16px 36px", background: Object.keys(quizAnswers).length === currentScreen.questions.length ? "linear-gradient(135deg, #9D4EDD, #C77DFF)" : "#E5E7EB", color: Object.keys(quizAnswers).length === currentScreen.questions.length ? "#FFF" : "#9CA3AF", border: "none", borderRadius: 12, cursor: Object.keys(quizAnswers).length === currentScreen.questions.length ? "pointer" : "not-allowed", fontWeight: 400, fontSize: 16, boxShadow: Object.keys(quizAnswers).length === currentScreen.questions.length ? "0 4px 14px rgba(157,78,221,0.3)" : "none", fontFamily: '"Tiempos Text", Georgia, serif', transition: "all 0.2s" }}>
                  Submit Quiz ({Object.keys(quizAnswers).length}/{currentScreen.questions.length})
                </button>
              ) : (
                <div style={{ padding: 20, background: completedLessons.includes(current) ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.08)", borderRadius: 12, border: `1px solid ${completedLessons.includes(current) ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}` }}>
                  <p style={{ fontWeight: 400, margin: 0, color: completedLessons.includes(current) ? "#059669" : "#DC2626" }}>
                    {completedLessons.includes(current) ? "✓ Perfect! All correct" : "Review the explanations above"}
                  </p>
                </div>
              )}
            </div>
          )}

          <div style={{ marginTop: 40, display: "flex", gap: 12, flexWrap: "wrap"}}>
            <button onClick={() => { setCurrent(current - 1); setQuizSubmitted(false); setQuizAnswers({}); }} disabled={current === 0}
              style={{ padding: "12px 28px", background: current === 0 ? "#F3F4F6" : "rgba(157,78,221,0.08)", color: current === 0 ? "#9CA3AF" : "#7B2CBF", border: `1px solid ${current === 0 ? "#E5E7EB" : "rgba(157,78,221,0.2)"}`, borderRadius: 10, cursor: current === 0 ? "not-allowed" : "pointer", fontWeight: 400, fontFamily: '"Tiempos Text", Georgia, serif', transition: "all 0.2s" }}>
              ← Back
            </button>
            {!isQuiz && (
              <button onClick={markComplete} disabled={completedLessons.includes(current)}
                style={{ padding: "12px 28px", background: completedLessons.includes(current) ? "rgba(16,185,129,0.1)" : "linear-gradient(135deg, #9D4EDD, #C77DFF)", color: completedLessons.includes(current) ? "#10B981" : "#FFF", border: `1px solid ${completedLessons.includes(current) ? "rgba(16,185,129,0.3)" : "transparent"}`, borderRadius: 10, cursor: completedLessons.includes(current) ? "default" : "pointer", fontWeight: 400, boxShadow: completedLessons.includes(current) ? "none" : "0 4px 14px rgba(157,78,221,0.3)", fontFamily: '"Tiempos Text", Georgia, serif', transition: "all 0.2s" }}>
                {completedLessons.includes(current) ? "Completed ✓" : "Mark Complete (Space)"}
              </button>
            )}

            <button onClick={() => { setCurrent(current + 1); setQuizSubmitted(false); setQuizAnswers({}); }} disabled={current === screens.length - 1}
              style={{ padding: "12px 28px", background: current === screens.length - 1 ? "#F3F4F6" : "linear-gradient(135deg, #9D4EDD, #C77DFF)", color: current === screens.length - 1 ? "#9CA3AF" : "#FFF", border: "none", borderRadius: 10, cursor: current === screens.length - 1 ? "not-allowed" : "pointer", fontWeight: 400, boxShadow: current === screens.length - 1 ? "none" : "0 4px 14px rgba(157,78,221,0.3)", fontFamily: '"Tiempos Text", Georgia, serif', transition: "all 0.2s" }}>
              Continue →
            </button>
          </div>

          <div style={{ marginTop: 24, padding: 16, background: "rgba(157,78,221,0.05)", borderRadius: 10, fontSize: 13, color: "#7B6B92", textAlign: "center" }}>
            💡 Use arrow keys ← → to navigate lessons {!isQuiz && "| Press Space to mark complete"}
          </div>
        </div>

        {nextLessonPreview && (
          <div style={{ marginTop: 32, padding: 24, background: "rgba(255,255,255,0.7)", backdropFilter: "blur(12px)", border: "1px solid rgba(157,78,221,0.1)", borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 13, color: "#9B8AAD", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>Up Next</div>
            <div style={{ fontSize: 20, fontWeight: 400, color: "#2D2438", marginBottom: 8 }}>{nextLessonPreview.title}</div>
            <div style={{ fontSize: 14, color: "#6B5B82" }}>
              Lesson {nextLessonIndex + 1} • {nextLessonPreview.time} min • {nextLessonPreview.type === "quiz" ? "Quiz" : "Lesson"}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;




