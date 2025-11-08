import React, { useState } from "react";

function Task2() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  const add = () => {
    if (task.trim() !== "") {
      setList([...list, { text: task, done: false }]);
      setTask("");
    }
  };

  const del = (i) => {
    setList(list.filter((_, index) => index !== i));
  };

  const markDone = (i) => {
    const newList = [...list];
    newList[i].done = !newList[i].done;
    setList(newList);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>📝 Simple Todo App</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={add}>Add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {list.map((item, i) => (
          <li
            key={i}
            style={{
              textDecoration: item.done ? "line-through" : "none",
              margin: "10px 0",
            }}
          >
            {item.text}{" "}
            <button onClick={() => markDone(i)}>
              {item.done ? "Undo" : "Done"}
            </button>
            <button onClick={() => del(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Task2;
