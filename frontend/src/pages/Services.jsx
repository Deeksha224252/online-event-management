import { useLocation, useNavigate } from "react-router-dom";

export default function Services() {
  const nav = useNavigate();
  const { state } = useLocation();

  return (
    <div className="container">
      <h1>🎭 Services</h1>

      <div className="card">
        <img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed"/>
        <p>Full Package ₹20000</p>

        <button onClick={()=>nav("/summary",{state:{...state,servicePrice:20000}})}>
          Select →
        </button>
      </div>
    </div>
  );
}