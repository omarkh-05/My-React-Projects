import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export default function ToastComp({ open, message, messageStatus }) {
  return (
    <Snackbar open={open}>
      <Alert severity={messageStatus} variant="filled" sx={{ width: "100%" }}>
        {message}
      </Alert>
    </Snackbar>
  );
}
