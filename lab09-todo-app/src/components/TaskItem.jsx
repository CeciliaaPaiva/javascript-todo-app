import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskItem({ task }) {
  const { toggleTask } = useContext(TaskContext);

  return (
    <div>
      <p style={{ textDecoration: task.completed ? "line-through" : "none" }}>
        {task.text}
      </p>

      <button onClick={() => toggleTask(task.id)}>
        {task.completed ? "Desfazer" : "Concluir"}
      </button>
    </div>
  );
}

export default TaskItem;