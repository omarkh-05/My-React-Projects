import { useState } from "react";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import Grid from "@mui/material/Grid";
import EditModalComp from "./EditModalComp";
import DeleteModalComp from "./DeleteModalComp";
import { useTask } from "../contexts/TaskContext";
import { useToast } from "../contexts/ToastContextValue";
import "./Task.css";

export default function TasksComp() {
  const { taskData, displayedTasks, dispatch } = useTask();
  const { ShowHideToast } = useToast(); // custom Context we build it to prevent use --> useContext(ToastContext)

  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [taskId, setTaskId] = useState(0);
  const [inputsValue, setInputsValue] = useState({
    title: "",
    details: "",
  });

  const HandleDeleteClick = (id) => {
    setTaskId(id);
    setShowDeleteModal((e) => !e);
  };

  const HandleEditClick = (id) => {
    const task = taskData.find((t) => t.id === id);
    setTaskId(id);
    setInputsValue({
      title: task.title,
      details: task.details,
    });
    setShowEditModal((e) => !e);
  };

  const HandleCheckChange = (id) => {
    dispatch({
      type: "toggle",
      payload: {
        taskId: id,
      },
    });
    const task = taskData.find((t) => t.id === id);
    if (task) {
      task.isCompleted
        ? ShowHideToast("تم ارجاع المهمة بنجاح", "warning")
        : ShowHideToast("تم انهاء المهمة بنجاح", "success");
    }
  };

  const tasks = displayedTasks.map((t) => {
    return (
      <div key={t.id} className="task-container">
        <Grid container spacing={2}>
          <Grid
            size={5}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              paddingRight: "7%",
            }}
          >
            <div className="task-btns">
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <IconButton
                  aria-label="delete"
                  size="small"
                  sx={{
                    bgcolor: "#eb0f0fee",
                    color: "#ffff",
                    "&:hover": { bgcolor: "#c71111ee" },
                  }}
                  onClick={() => HandleDeleteClick(t.id)}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
                <IconButton
                  aria-label="edit"
                  size="small"
                  sx={{
                    bgcolor: "#4764c0",
                    color: "#ffff",
                    "&:hover": { bgcolor: "#2e4caf" },
                  }}
                  onClick={() => HandleEditClick(t.id)}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton
                  aria-label="completed"
                  size="small"
                  className={
                    t.isCompleted ? "task-completed" : "task-notcompleted"
                  }
                  value={t.isCompleted}
                  onClick={() => HandleCheckChange(t.id)}
                >
                  <CheckIcon fontSize="small" />
                </IconButton>
              </Stack>
            </div>
          </Grid>
          <Grid size={7}>
            <div className="task-info">
              <h3
                style={t.isCompleted ? { textDecoration: "line-through" } : {}}
              >
                {t.title}
              </h3>
              <p style={t.isCompleted ? { display: "none" } : {}}>
                {t.details}
              </p>
            </div>
          </Grid>
        </Grid>
      </div>
    );
  });
  return (
    <>
      {tasks}
      {showEditModal && (
        <EditModalComp
          inputs={inputsValue}
          taskId={taskId}
          onClose={() => setShowEditModal(false)}
        />
      )}
      <DeleteModalComp
        taskId={taskId}
        visibility={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
      />
    </>
  );
}
