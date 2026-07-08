import { createContext, useContext } from "react";

export let ToastContext = createContext([]);

export const useToast = ()=>{
  return useContext(ToastContext);
};