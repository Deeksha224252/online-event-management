import { useNavigate, useLocation } from "react-router-dom";

export default function TemplateSelect() {
  const nav = useNavigate();
  const { state } = useLocation();

  return (
    <div className="container">
      <h1>Templates</h1>

      <button onClick={()=>nav("/summary",{state:{...state,template:"Floral"}})}>
        Floral
      </button>
    </div>
  );
}