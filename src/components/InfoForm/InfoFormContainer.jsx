import HeaderComponent from "./HeaderComponent";
import InfoFormComponent from "./InfoFormComponent";
import "./InfoForm.css";

export default function InfoForm() {
  return (
    <section id="center">
      <div className="loancard">
        <HeaderComponent />
        <InfoFormComponent />
      </div>
    </section>
  );
}
