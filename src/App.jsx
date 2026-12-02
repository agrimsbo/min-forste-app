import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Circle, Plus, Trash2 } from "lucide-react";

const standardOppgaver = [
  { id: 1, title: "Lære GitHub Pages", done: false },
  { id: 2, title: "Publisere min første app", done: false },
];

export default function App() {
  const [text, setText] = useState("");

  const [tasks, setTasks] = useState(() => {
  try {
    const savedTasks = localStorage.getItem("oppgaver");

    if (savedTasks) {
      return JSON.parse(savedTasks);
    }
  } catch (error) {
    console.error("Kunne ikke lese lagrede oppgaver:", error);
  }

  return standardOppgaver;
});

  const completed = useMemo(
    () => tasks.filter((task) => task.done).length,
    [tasks]
  );

  useEffect(() => {
    localStorage.setItem("oppgaver", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(e) {
    e.preventDefault();

    const title = text.trim();

    if (!title) return;

    setTasks((previousTasks) => [
      ...previousTasks,
      {
        id: Date.now(),
        title,
        done: false,
      },
    ]);

    setText("");
  }

  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  function removeTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  }

  return (
    <main>
      <section className="card">

        <small>MIN FØRSTE APP</small>

        <h1>Oppgaver</h1>

        <p className="muted">
          {completed} av {tasks.length} oppgaver fullført
        </p>

        <form onSubmit={addTask}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Skriv en ny oppgave..."
          />

          <button type="submit">
            <Plus size={18} />
            Legg til
          </button>
        </form>

        <div className="tasks">

          {tasks.map((task) => (
            <div className="task" key={task.id}>

              <button
                className="icon"
                onClick={() => toggleTask(task.id)}
                aria-label="Endre status"
              >
                {task.done
                  ? <CheckCircle2 />
                  : <Circle />
                }
              </button>

              <span className={task.done ? "done" : ""}>
                {task.title}
              </span>

              <button
                className="icon danger"
                onClick={() => removeTask(task.id)}
                aria-label="Slett oppgave"
              >
                <Trash2 size={18} />
              </button>

            </div>
          ))}

        </div>

      </section>
    </main>
  );
}
