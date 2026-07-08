import { createContext, useContext } from "react";

export const TaskContext = createContext(null);

export const useTask = () => {
  return useContext(TaskContext);
};

export default TaskContext;
