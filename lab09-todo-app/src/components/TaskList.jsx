import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskItem from "./TaskItem";

function TaskList() {
  const { tasks } = useContext(TaskContext);

  return (
    <div>
      <h2>Lista de tarefas</h2>

      {tasks.length === 0 ? (
        <p>Nenhuma tarefa ainda</p>
      ) : (
        tasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))
      )}
    </div>
  );
}

export default TaskList;