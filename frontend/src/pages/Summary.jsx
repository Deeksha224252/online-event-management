import { useLocation, useNavigate } from "react-router-dom";

export default function Summary() {
  const { state } = useLocation();
  const nav = useNavigate();

  if (!state) return <h2 style={{ color: "white" }}>No Data</h2>;

  const total =
    Number(state.venuePrice || 0) +
    Number(state.photographerPrice || 0) +
    Number(state.makeupPrice || 0) +
    Number(state.djPrice || 0) +
    Number(state.invitationPrice || 0);

  const confirm = async () => {
    const res = await fetch("http://localhost:5000/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(state)
    });

    const data = await res.json();

    nav("/confirmation", {
      state: { ...state, total: data.total }
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>✨ Booking Summary ✨</h1>

        <div style={styles.row}>
          <span>Name:</span> <b>{state.name}</b>
        </div>

        <div style={styles.row}>
          <span>Event:</span> <b>{state.type}</b>
        </div>

        <div style={styles.row}>
          <span>Venue:</span> <b>{state.venue} (₹{state.venuePrice})</b>
        </div>

        <div style={styles.row}>
          <span>Photographer:</span>{" "}
          <b>{state.photographer} (₹{state.photographerPrice})</b>
        </div>

        <div style={styles.row}>
          <span>Makeup:</span>{" "}
          <b>{state.makeup} (₹{state.makeupPrice})</b>
        </div>

        <div style={styles.row}>
          <span>DJ:</span> <b>{state.dj} (₹{state.djPrice})</b>
        </div>

        <div style={styles.row}>
          <span>Invitation:</span>{" "}
          <b>{state.invitation} (₹{state.invitationPrice})</b>
        </div>

        <h2 style={styles.total}>Total: ₹{total}</h2>

        <button style={styles.btn} onClick={confirm}>
          Confirm Booking 🎉
        </button>
      </div>
    </div>
  );
}

// 🎨 STYLES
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
    boxShadow: "0 0 20px rgba(255,255,255,0.1)"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px"
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    margin: "10px 0"
  },
  total: {
    textAlign: "center",
    marginTop: "20px",
    color: "#00ffcc"
  },
  btn: {
    width: "100%",
    padding: "12px",
    marginTop: "20px",
    borderRadius: "10px",
    border: "none",
    background: "#ff69b4",
    color: "white",
    cursor: "pointer",
    fontSize: "16px"
  }
};