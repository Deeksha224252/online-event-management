import { useEffect, useState } from "react";

export default function Admin() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5001/bookings")
      .then(res => res.json())
      .then(data => {
        console.log("DATA:", data);
        setBookings(data);
        setLoading(false);
      })
      .catch(err => {
        console.log("ERROR:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>✨ VelvetVows Admin ✨</h1>

      {loading ? (
        <h2>Loading...</h2>
      ) : bookings.length === 0 ? (
        <h3>No bookings yet</h3>
      ) : (
        bookings.map((b, i) => (
          <div key={i} style={styles.card}>
            <h2 style={{ color: "#ff69b4" }}>{b.name}</h2>

            <p>🎉 Event: {b.type || "N/A"}</p>
            <p>📍 Venue: {b.venue || "N/A"}</p>
            <p>👥 Guests: {b.guests || "N/A"}</p>
            <p>💰 Total: ₹{b.total || 0}</p>

            <p style={{ color: "#00ffcc" }}>
              Status: {b.status || "Confirmed"}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "20px",
    background:
      "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "white"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    textShadow: "0 0 10px pink"
  },
  card: {
    background: "rgba(255,255,255,0.05)",
    padding: "20px",
    margin: "15px auto",
    borderRadius: "15px",
    maxWidth: "400px",
    boxShadow: "0 0 20px rgba(255,105,180,0.3)"
  }
};