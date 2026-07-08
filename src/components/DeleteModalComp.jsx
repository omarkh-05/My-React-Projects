import "./EditModal.css";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { useToast } from "../contexts/ToastContextValue";
import { useTask } from "../contexts/TaskContext";

export default function DeleteModalComp({ taskId, visibility, onClose }) {
  const { ShowHideToast } = useToast(); // custom Context we build it to prevent use --> useContext(ToastContext)
  const { dispatch } = useTask();
  const HandleDeleteBtn = () => {
    dispatch({
      type: "delete",
      payload: {
        taskId: taskId,
      },
    });
    onClose();
    ShowHideToast("تم حذف المهمة بنجاح", "error");
  };

  if (visibility)
    return (
      <div className="overlay" onClick={onClose}>
        <div className="modal-container" onClick={(e) => e.stopPropagation()}>
          <h3>هل انت متأكد من رغبتك في حذف المهمة؟</h3>
          <p>لا يمكنك التراجع عن الحذف في حال اختيار زر الحذف</p>
          <div className="modal-btns">
            <Stack direction="row">
              <Button color="primary" onClick={HandleDeleteBtn}>
                حذف
              </Button>
              <Button color="primary" onClick={onClose}>
                الغاء
              </Button>
            </Stack>
          </div>
        </div>
      </div>
    );
  else return <></>;
}
