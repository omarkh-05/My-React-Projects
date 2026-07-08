import { v4 as uuid } from "uuid";

const initTasks = [
  {
    id: uuid(),
    title: "test 1",
    details: "test test test",
    isCompleted: false,
  },
  {
    id: uuid(),
    title: "test 2",
    details: "test test test",
    isCompleted: true,
  },
  {
    id: uuid(),
    title: "test 3",
    details: "test test test",
    isCompleted: false,
  },
  {
    id: uuid(),
    title: "test 4",
    details: "test test test",
    isCompleted: true,
  },
];

export default function Reducer(currentTodo, action) {
  switch (action.type) {
    case "add": {
      const newTask = {
        id: uuid(),
        title: action.payload.title,
        details: "",
        isCompleted: false,
      };
      const updateTodoList = [...currentTodo, newTask];
      localStorage.setItem("TodoList", JSON.stringify(updateTodoList));
      return updateTodoList;
    }

    case "delete": {
      const deletedTask = currentTodo.filter(
        (t) => t.id !== action.payload.taskId,
      );
      localStorage.setItem("TodoList", JSON.stringify(deletedTask));
      return deletedTask;
    }

    case "edit": {
      const updatedTasks = currentTodo.map((t) => {
        if (t.id === action.payload.taskId) {
          return {
            ...t,
            title: action.payload.title,
            details: action.payload.details,
          };
        }
        return t;
      });
      localStorage.setItem("TodoList", JSON.stringify(updatedTasks));
      return updatedTasks;
    }

    case "toggle": {
      const updatedTasks = currentTodo.map((t) => {
        if (t.id === action.payload.taskId) {
          return { ...t, isCompleted: !t.isCompleted };
        }
        return t;
      });
      localStorage.setItem("TodoList", JSON.stringify(updatedTasks));
      return updatedTasks;
    }

    case "set": {
      return action.payload;
    }

    case "get": {
      const storageTodoList = localStorage.getItem("TodoList");
      return storageTodoList ? JSON.parse(storageTodoList) : initTasks;
    }
    default:
      throw Error("Unkown Action " + action.type);
  }
}
