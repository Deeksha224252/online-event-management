import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();

  return (
    <div style={styles.container}>
      
      {/* 🌸 FLOATING FLOWERS */}
      <div style={styles.flower1}>🌸</div>
      <div style={styles.flower2}>🌼</div>
      <div style={styles.flower3}>🌺</div>

      <div style={styles.card}>
        <h1 style={styles.brand}>✨ VelvetVows ✨</h1>

        <p style={styles.tagline}>
          Crafting Magical Moments 💫
        </p>

        <button style={styles.btn} onClick={() => nav("/event")}>
          Start Booking 🎉
        </button>

        <button style={styles.admin} onClick={() => nav("/admin")}>
          Admin Panel 👩‍💼
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    overflow: "hidden",
    position: "relative",
    color: "white"
  },

  card: {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    padding: "50px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 0 40px rgba(255,105,180,0.3)",
    zIndex: 2
  },

  brand: {
    fontSize: "40px",
    color: "#ff69b4",
    fontWeight: "bold",
    textShadow: "0 0 15px pink"
  },

  tagline: {
    margin: "15px 0 30px",
    color: "#ddd"
  },

  btn: {
    padding: "12px 30px",
    margin: "10px",
    borderRadius: "10px",
    border: "none",
    background: "#ff69b4",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    boxShadow: "0 0 15px pink"
  },

  admin: {
    padding: "10px 25px",
    marginTop: "10px",
    borderRadius: "10px",
    border: "none",
    background: "#00c9a7",
    color: "white",
    cursor: "pointer"
  },

  // 🌸 ANIMATED FLOWERS
  flower1: {
    position: "absolute",
    top: "10%",
    left: "10%",
    fontSize: "30px",
    animation: "float 6s infinite"
  },

  flower2: {
    position: "absolute",
    top: "70%",
    left: "80%",
    fontSize: "25px",
    animation: "float 8s infinite"
  },

  flower3: {
    position: "absolute",
    top: "40%",
    left: "50%",
    fontSize: "35px",
    animation: "float 7s infinite"
  }
};