import { useState } from "react";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import TasksComp from "./TasksComp";
import { useToast } from "../contexts/ToastContextValue";
import TodoListProvider from "../contexts/TaskContextProvider";
import { useTask } from "../contexts/TaskContext";
import "./TodoList.css";

function TodoListContent() {
  const { ShowHideToast } = useToast();
  const { setFilter, dispatch } = useTask();
  const [taskTitle, setTaskTitle] = useState("");

  const HandleAddTaskToPanel = () => {
    if (taskTitle.trim().length === 0) return;
    dispatch({
      type: "add",
      payload: {
        title: taskTitle.trim(),
        details: "",
      },
    });
    setTaskTitle("");
    ShowHideToast("تم اضافة المهمة بنجاح", "success");
  };

  const buttons = [
    <Button
      key="one"
      value="NotCompleted"
      onClick={(e) => setFilter(e.target.value)}
    >
      غير منجز
    </Button>,
    <Button
      key="two"
      value="Completed"
      onClick={(e) => setFilter(e.target.value)}
    >
      منجز
    </Button>,
    <Button key="three" value="All" onClick={(e) => setFilter(e.target.value)}>
      الكل
    </Button>,
  ];

  return (
    <div className="Todo-container">
      <h1>مهامي</h1>
      <div className="buttons-panel">
        <ButtonGroup
          size="small"
          aria-label="Small button group"
          color="primary"
          id="aa11"
        >
          {buttons}
        </ButtonGroup>
      </div>
      <div className="tasks-panel">
        <TasksComp />
      </div>
      <div className="addTask-panel">
        <button
          id="add-btn"
          disabled={taskTitle.trim().length === 0}
          style={
            taskTitle.trim().length === 0
              ? { background: "gray", cursor: "not-allowed" }
              : {}
          }
          onClick={HandleAddTaskToPanel}
        >
          اضافة
        </button>
        <input
          type="text"
          placeholder="عنوان المهمة"
          name="taskName"
          id="taskName"
          value={taskTitle}
          onChange={(e) => {
            setTaskTitle(e.target.value);
          }}
        />
      </div>
    </div>
  );
}

export default function TodoListComp() {
  return (
    <TodoListProvider>
      <TodoListContent />
    </TodoListProvider>
  );
}
