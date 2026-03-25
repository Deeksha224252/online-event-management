import { useLocation, useNavigate } from "react-router-dom";

export default function Preview() {
  const nav = useNavigate();
  const { state } = useLocation();

  return (
    <div className="container">
      <h1>📩 Preview</h1>

      <div className="card">
        <h2>{state.name}</h2>
        <p>{state.type} Invitation 🎉</p>
        <p>{state.date}</p>
      </div>

      <button onClick={()=>nav("/services",{state})}>
        Continue →
      </button>
    </div>
  );
}