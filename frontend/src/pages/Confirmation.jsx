import { useLocation } from "react-router-dom";

export default function Confirmation() {
  const { state } = useLocation();

  if (!state) return <h2 style={{ color: "white" }}>No Data</h2>;

  // 🎯 RANDOM TEAM (20 → pick 5)
  const team = [
    "Arjun", "Rahul", "Sneha", "Priya", "Kiran",
    "Rohit", "Anjali", "Vikram", "Meera", "Sanjay",
    "Amit", "Divya", "Nikhil", "Pooja", "Ramesh",
    "Neha", "Varun", "Kavya", "Deepak", "Shreya"
  ];

  const assigned = team.sort(() => 0.5 - Math.random()).slice(0, 5);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🎉 Booking Confirmed 🎉</h1>

        <h2 style={styles.name}>{state.name}</h2>

        <p style={styles.text}>
          Your <b>{state.type}</b> event has been successfully booked!
        </p>

        <h3 style={styles.total}>Total Paid: ₹{state?.total ||0}</h3>

        <h3 style={{ marginTop: "20px" }}>👥 Your Team</h3>

        <ul>
          {assigned.map((member, i) => (
            <li key={i}>{member}</li>
          ))}
        </ul>

        <p style={styles.footer}>
          📞 Contact: 9876543210 <br />
          📧 eventplanner@gmail.com
        </p>
      </div>
    </div>
  );
}

// 🎨 STYLES (same as summary)
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(to right, #1a1a2e, #16213e), url('https://www.transparenttextures.com/patterns/flowers.png')",
    color: "white"
  },
  card: {
    background: "#222",
    padding: "30px",
    borderRadius: "20px",
    width: "400px",
    textAlign: "center",
    boxShadow: "0 0 20px rgba(255,255,255,0.1)"
  },
  title: {
    marginBottom: "10px"
  },
  name: {
    color: "#ff69b4"
  },
  text: {
    marginTop: "10px"
  },
  total: {
    marginTop: "15px",
    color: "#00ffcc"
  },
  footer: {
    marginTop: "20px",
    fontSize: "14px",
    color: "#aaa"
  }
};