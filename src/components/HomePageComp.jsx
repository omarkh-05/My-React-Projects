import { useContext } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";
import { UserContext } from "../contexts/UserContext";

export default function HomePageComp() {
  const { currentUser } = useContext(UserContext);

  return (
    <>
      <div className="home-container">
        <div className="home-content">
          <h1>
            {currentUser ? `Welcome, ${currentUser.username}` : "Welcome"}
          </h1>
          <p>
            {currentUser
              ? `Signed in as ${currentUser.email}`
              : "Choose one of the options below"}
          </p>

          <div className="buttons">
            <Link to={"/TodoList"}>
              <button>Todo List</button>
            </Link>
            <Link to={"/Weather"}>
              <button className="primary-btn">Weather APP</button>
            </Link>
            <Link to={"/Info"}>
              <button className="secondary-btn">Info Form</button>
            </Link>
            <Link to={"/Register"}>
              <button className="secondary-btn">Register</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
