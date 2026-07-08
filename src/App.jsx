import { Routes, Route } from "react-router-dom";
import HomePageComp from "./components/HomePageComp";
import TodoListComp from "./components/TodoListComp";
import NotFoundComp from "./components/NotFoundComp";
import WeatherPageComp from "./components/WeatherApp/WeatherPageComp";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import "./App.css";
import { ToastProvider } from "./contexts/ToastContext";
import InfoFormComponent from "./components/InfoForm/InfoFormContainer";
import RegisterComp from "./components/Register/RegisterComp";
import { UserProvider } from "./contexts/UserContext";

function App() {
  const theme = createTheme({
    typography: {
      fontFamily: ["IBM"],
    },
    palette: {
      primary: { main: "#963131" },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <UserProvider>
          <div className="component-show-page">
            <Routes>
              <Route path="/" element={<HomePageComp />} />
              <Route path="/TodoList" element={<TodoListComp />} />
              <Route path="/Weather" element={<WeatherPageComp />} />
              <Route path="/Info" element={<InfoFormComponent />} />
              <Route path="/Register" element={<RegisterComp />} />
              <Route path="*" element={<NotFoundComp />} />
            </Routes>
          </div>
        </UserProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
