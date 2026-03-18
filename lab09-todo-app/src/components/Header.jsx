import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function Header() {
  const { tasks } = useContext(TaskContext);

  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;

  return (
    <header>
      <h1>To-do App</h1>
      <p>Total: {total}</p>
      <p>Concluídas: {completed}</p>
    </header>
  );
}

export default Header;