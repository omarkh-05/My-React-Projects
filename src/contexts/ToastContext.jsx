import { useState } from "react";
import ToastComp from "../components/ToastComp";
import { ToastContext } from "./ToastContextValue";

export const ToastProvider = ({ children }) => {
  const [open, setOpen] = useState(true);
  const [message, setMessage] = useState("");
  const [messageStatus, setMessageStatus] = useState("");

  function ShowHideToast(message, messageStatus) {
    setMessage(message);
    setMessageStatus(messageStatus);
    setOpen(true);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }

  return (
    <ToastContext.Provider value={{ ShowHideToast }}>
      <ToastComp open={open} message={message} messageStatus={messageStatus} />
      {children}
    </ToastContext.Provider>
  );
};
