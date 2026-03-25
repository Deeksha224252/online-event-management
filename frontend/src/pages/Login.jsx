import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  return (
    <div className="container">
      <h1>🎉 Event Planner</h1>
      <button onClick={() => nav("/event")}>Start Booking</button>
      <button onClick={() => nav("/admin")}>Admin</button>
    </div>
  );
}