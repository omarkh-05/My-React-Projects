import "./EditModal.css";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { useState } from "react";
import { useToast } from "../contexts/ToastContextValue";
import { useTask } from "../contexts/TaskContext";

export default function EditModalComp({ inputs, taskId, onClose }) {
  const [inputsValue, setInputsValue] = useState({
    title: inputs.title,
    details: inputs.details,
  });

  const { ShowHideToast } = useToast(); // custom Context we build it to prevent use --> useContext(ToastContext)
  const { dispatch } = useTask();
  const HandleEditBtn = () => {
    dispatch({
      type: "edit",
      payload: {
        taskId: taskId,
        title: inputsValue.title,
        details: inputsValue.details,
      },
    });
    onClose();
    ShowHideToast("تم تعديل المهمة بنجاح", "info");
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <h3>تعديل المهمة</h3>
        <div className="inputs-panel">
          <TextField
            dir="rtl"
            id="title"
            label="العنوان"
            variant="standard"
            color="modal_buttons"
            value={inputsValue.title}
            onChange={(e) => {
              setInputsValue({ ...inputsValue, title: e.target.value });
            }}
          />
          <TextField
            dir="rtl"
            id="details"
            label="التفاصيل"
            variant="standard"
            color="modal_buttons"
            value={inputsValue.details}
            onChange={(e) => {
              setInputsValue({ ...inputsValue, details: e.target.value });
            }}
          />
        </div>
        <div className="modal-btns">
          <Stack direction="row">
            <Button color="primary" onClick={HandleEditBtn}>
              تعديل
            </Button>
            <Button color="primary" onClick={onClose}>
              الغاء
            </Button>
          </Stack>
        </div>
      </div>
    </div>
  );
}
