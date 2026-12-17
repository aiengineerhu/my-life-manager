import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const [tasks, setTasks] = useState(() =>
    JSON.parse(localStorage.getItem("lifeTasks") || "[]")
  );

  const [goals, setGoals] = useState(() =>
    JSON.parse(localStorage.getItem("lifeGoals") || "[]")
  );

  const [subjects, setSubjects] = useState(() =>
    JSON.parse(localStorage.getItem("lifeSubjects") || "[]")
  );

  const [newTask, setNewTask] = useState("");
  const [goalTitle, setGoalTitle] = useState("");
  const [goalDate, setGoalDate] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [chapterName, setChapterName] = useState("");
  const [studyHours, setStudyHours] = useState("");

  useEffect(() => {
    localStorage.setItem("lifeTasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("lifeGoals", JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem("lifeSubjects", JSON.stringify(subjects));
  }, [subjects]);

  function addTask() {
    if (!newTask.trim()) return;
    setTasks([...tasks, {
      id: Date.now(),
      title: newTask,
      done: false
    }]);
    setNewTask("");
  }

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  function addGoal() {
    if (!goalTitle.trim()) return;
    setGoals([...goals, {
      id: Date.now(),
      title: goalTitle,
      date: goalDate,
      progress: 0
    }]);
    setGoalTitle("");
    setGoalDate("");
  }

  function updateGoal(id, progress) {
    setGoals(goals.map(goal =>
      goal.id === id ? { ...goal, progress: Number(progress) } : goal
    ));
  }

  function deleteGoal(id) {
    setGoals(goals.filter(goal => goal.id !== id));
  }

  function addSubject() {
    if (!subjectName.trim()) return;
    setSubjects([...subjects, {
      id: Date.now(),
      name: subjectName,
      chapters: [],
      hours: 0
    }]);
    setSubjectName("");
  }

  function addChapter(subjectId) {
    if (!chapterName.trim()) return;

    setSubjects(subjects.map(subject =>
      subject.id === subjectId
        ? {
            ...subject,
            chapters: [...subject.chapters, {
              id: Date.now(),
              name: chapterName,
              done: false
            }]
          }
        : subject
    ));

    setChapterName("");
  }

  function toggleChapter(subjectId, chapterId) {
    setSubjects(subjects.map(subject =>
      subject.id === subjectId
        ? {
            ...subject,
            chapters: subject.chapters.map(chapter =>
              chapter.id === chapterId
                ? { ...chapter, done: !chapter.done }
                : chapter
            )
          }
        : subject
    ));
  }

  function addStudyHours(subjectId) {
    const hours = Number(studyHours);
    if (!hours || hours <= 0) return;

    setSubjects(subjects.map(subject =>
      subject.id === subjectId
        ? { ...subject, hours: subject.hours + hours }
        : subject
    ));

    setStudyHours("");
  }

  function deleteSubject(id) {
    setSubjects(subjects.filter(subject => subject.id !== id));
  }

  const totalHours = subjects.reduce(
    (total, subject) => total + subject.hours, 0
  );

  const completedChapters = subjects.reduce(
    (total, subject) =>
      total + subject.chapters.filter(chapter => chapter.done).length, 0
  );

  const totalChapters = subjects.reduce(
    (total, subject) => total + subject.chapters.length, 0
  );

  const menu = [
    "Dashboard",
    "Daily Planner",
    "Goals",
    "Study Tracker",
    "Fitness Tracker",
    "Expense Tracker",
    "Progress"
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>My Life Manager</h2>

        <nav>
          {menu.map(item => (
            <button
              key={item}
              className={activeTab === item ? "nav-item active" : "nav-item"}
              onClick={() => setActiveTab(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <h1>{activeTab}</h1>
          <p>Organize your day. Improve yourself.</p>
        </header>

        {activeTab === "Dashboard" && (
          <section className="content">
            <h2>Welcome to My Life Manager</h2>
            <p>Your personal space to organize your life.</p>

            <div className="stats-grid">
              <div className="stat-card">
                <h3>{tasks.length}</h3>
                <p>Total Tasks</p>
              </div>

              <div className="stat-card">
                <h3>{goals.length}</h3>
                <p>Total Goals</p>
              </div>

              <div className="stat-card">
                <h3>{totalHours}</h3>
                <p>Study Hours</p>
              </div>

              <div className="stat-card">
                <h3>{completedChapters}/{totalChapters}</h3>
                <p>Chapters Completed</p>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Daily Planner" && (
          <section className="content">
            <h2>Daily Planner</h2>
            <p>Add and manage your daily tasks.</p>

            <div className="task-form">
              <input
                value={newTask}
                onChange={e => setNewTask(e.target.value)}
                placeholder="Enter a new task"
              />
              <button onClick={addTask}>Add Task</button>
            </div>

            <div className="task-list">
              {tasks.map(task => (
                <div className="task" key={task.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => toggleTask(task.id)}
                    />
                    <span className={task.done ? "done" : ""}>
                      {task.title}
                    </span>
                  </label>
                  <button onClick={() => deleteTask(task.id)}>Delete</button>
                </div>
              ))}

              {tasks.length === 0 && <p>No tasks added yet.</p>}
            </div>
          </section>
        )}

        {activeTab === "Goals" && (
          <section className="content">
            <h2>Goals Tracker</h2>
            <p>Set goals and track your progress.</p>

            <div className="task-form">
              <input
                value={goalTitle}
                onChange={e => setGoalTitle(e.target.value)}
                placeholder="Enter your goal"
              />
              <input
                type="date"
                value={goalDate}
                onChange={e => setGoalDate(e.target.value)}
              />
              <button onClick={addGoal}>Add Goal</button>
            </div>

            {goals.map(goal => (
              <div className="goal" key={goal.id}>
                <div className="goal-heading">
                  <h3>{goal.title}</h3>
                  <button onClick={() => deleteGoal(goal.id)}>
                    Delete
                  </button>
                </div>

                <p>Target date: {goal.date || "Not set"}</p>
                <p>Progress: {goal.progress}%</p>

                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={goal.progress}
                  onChange={e => updateGoal(goal.id, e.target.value)}
                />

                <progress value={goal.progress} max="100" />
              </div>
            ))}

            {goals.length === 0 && <p>No goals added yet.</p>}
          </section>
        )}

        {activeTab === "Study Tracker" && (
          <section className="content">
            <h2>Study Tracker</h2>
            <p>Track your subjects, chapters and study hours.</p>

            <div className="stats-grid">
              <div className="stat-card">
                <h3>{subjects.length}</h3>
                <p>Subjects</p>
              </div>

              <div className="stat-card">
                <h3>{totalHours}</h3>
                <p>Total Study Hours</p>
              </div>

              <div className="stat-card">
                <h3>{completedChapters}/{totalChapters}</h3>
                <p>Completed Chapters</p>
              </div>
            </div>

            <h3>Add a Subject</h3>

            <div className="task-form">
              <input
                value={subjectName}
                onChange={e => setSubjectName(e.target.value)}
                placeholder="Example: Physics"
              />
              <button onClick={addSubject}>Add Subject</button>
            </div>

            <h3>Your Subjects</h3>

            {subjects.map(subject => (
              <div className="goal" key={subject.id}>
                <div className="goal-heading">
                  <h3>{subject.name}</h3>
                  <button onClick={() => deleteSubject(subject.id)}>
                    Delete Subject
                  </button>
                </div>

                <p>Study hours: {subject.hours}</p>

                <div className="task-form">
                  <input
                    value={chapterName}
                    onChange={e => setChapterName(e.target.value)}
                    placeholder="Enter chapter name"
                  />
                  <button onClick={() => addChapter(subject.id)}>
                    Add Chapter
                  </button>
                </div>

                {subject.chapters.map(chapter => (
                  <div className="task" key={chapter.id}>
                    <label>
                      <input
                        type="checkbox"
                        checked={chapter.done}
                        onChange={() =>
                          toggleChapter(subject.id, chapter.id)
                        }
                      />
                      <span className={chapter.done ? "done" : ""}>
                        {chapter.name}
                      </span>
                    </label>
                  </div>
                ))}

                {subject.chapters.length === 0 && (
                  <p>No chapters added yet.</p>
                )}

                <div className="task-form">
                  <input
                    type="number"
                    min="0.25"
                    step="0.25"
                    value={studyHours}
                    onChange={e => setStudyHours(e.target.value)}
                    placeholder="Study hours"
                  />
                  <button onClick={() => addStudyHours(subject.id)}>
                    Add Study Time
                  </button>
                </div>
              </div>
            ))}

            {subjects.length === 0 && (
              <p>You haven't added any subjects yet.</p>
            )}
          </section>
        )}

        {activeTab === "Fitness Tracker" && (
          <section className="content">
            <h2>Fitness Tracker</h2>
            <p>We will build this section next.</p>
          </section>
        )}

        {activeTab === "Expense Tracker" && (
          <section className="content">
            <h2>Expense Tracker</h2>
            <p>We will build this section next.</p>
          </section>
        )}

        {activeTab === "Progress" && (
          <section className="content">
            <h2>Progress Reports</h2>
            <p>We will build this section next.</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;