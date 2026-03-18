import { createContext, useState } from "react";

// cria o contexto
export const TaskContext = createContext();

// provider (onde fica o estado global)
export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);

  // adicionar tarefa
  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  }

  // alternar status
  function toggleTask(id) {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
  }

  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleTask }}>
      {children}
    </TaskContext.Provider>
  );
}