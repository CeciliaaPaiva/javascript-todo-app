import { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function AddTask() {
  const [text, setText] = useState("");
  const { addTask } = useContext(TaskContext);

  function handleAdd() {
    if (text.trim() === "") return;

    addTask(text);
    setText("");
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Digite uma tarefa..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Adicionar</button>
    </div>
  );
}

export default AddTask;