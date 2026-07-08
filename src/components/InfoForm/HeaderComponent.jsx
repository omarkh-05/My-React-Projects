import { Link } from "react-router-dom";
import "./InfoForm.css";

export default function HeaderComponent() {
  return (
    <header>
      <h1>Requesting A Loan</h1>
      <Link to={"/"}>
        <p>Back To Main</p>
      </Link>
      <hr />
    </header>
  );
}
