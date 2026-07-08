import { useEffect, useMemo, useReducer, useState } from "react";
import Reducer from "../reducers/TodoListReducer";
import { TaskContext } from "./TaskContext";

const TodoListProvider = ({ children }) => {
  const [tasks, dispatch] = useReducer(Reducer, [], (initialValue) => {
    const storedTasks = localStorage.getItem("TodoList");
    return storedTasks ? JSON.parse(storedTasks) : initialValue;
  });
  const [filter, setFilter] = useState("All");

  const displayedTasks = useMemo(() => {
    return tasks.filter((task) => {
      switch (filter) {
        case "NotCompleted":
          return !task.isCompleted;
        case "Completed":
          return task.isCompleted;
        default:
          return true;
      }
    });
  }, [tasks, filter]);

  useEffect(() => {
    localStorage.setItem("TodoList", JSON.stringify(tasks));
  }, [tasks]);

  const setTasks = (nextTasks) => {
    dispatch({ type: "set", payload: nextTasks });
  };

  const value = useMemo(
    () => ({
      taskData: tasks,
      displayedTasks,
      filter,
      setFilter,
      dispatch,
      setTasks,
    }),
    [tasks, displayedTasks, filter],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export default TodoListProvider;
