import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EventForm() {
  const nav = useNavigate();

  const [data, setData] = useState({
    name: "",
    type: "Birthday",
    venue: "",
    venuePrice: 0,
    photographer: "",
    photographerPrice: 0,
    makeup: "",
    makeupPrice: 0,
    dj: "",
    djPrice: 0,
    invitation: "",
    invitationPrice: 0
  });

  const select = (field, item) => {
    setData(prev => ({
      ...prev,
      [field]: item.name,
      [`${field}Price`]: item.price
    }));
  };

  const isSelected = (field, name) => data[field] === name;

  // DATA
  const venues = [
    { name: "Grand Hall", price: 50000 },
    { name: "Garden Lawn", price: 30000 },
    { name: "Beach Resort", price: 70000 }
  ];

  const photographers = [
    { name: "Arjun Studio", price: 15000 },
    { name: "Royal Clicks", price: 20000 },
    { name: "Dream Frames", price: 12000 }
  ];

  const makeupArtists = [
    { name: "Glam Studio", price: 8000 },
    { name: "Beauty Hub", price: 10000 },
    { name: "Glow Experts", price: 12000 }
  ];

  const djs = [
    { name: "DJ Night", price: 7000 },
    { name: "DJ Beats", price: 9000 },
    { name: "DJ Party", price: 11000 }
  ];

  const invitations = [
    {
      name: "Floral",
      price: 199,
      img: "https://images.unsplash.com/photo-1520857014576-2c4f4c972b57"
    },
    {
      name: "Royal",
      price: 499,
      img: "https://images.unsplash.com/photo-1519741497674-611481863552"
    },
    {
      name: "Minimal",
      price: 299,
      img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
    }
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>✨ Event Planner ✨</h1>

      {/* NAME */}
      <input
        style={styles.input}
        placeholder="Enter Name"
        onChange={e => setData({ ...data, name: e.target.value })}
      />

      {/* EVENT TYPE */}
      <select
        style={styles.input}
        onChange={e => setData({ ...data, type: e.target.value })}
      >
        <option>Birthday</option>
        <option>Wedding</option>
        <option>Engagement</option>
        <option>Baby Shower</option>
      </select>

      {/* VENUE */}
      <h3>🏛 Venue</h3>
      <div style={styles.grid}>
        {venues.map(v => (
          <button
            key={v.name}
            onClick={() => select("venue", v)}
            style={isSelected("venue", v.name) ? styles.selected : styles.btn}
          >
            {v.name} <br /> ₹{v.price}
          </button>
        ))}
      </div>

      {/* PHOTOGRAPHERS */}
      <h3>📸 Photographers</h3>
      <div style={styles.grid}>
        {photographers.map(p => (
          <button
            key={p.name}
            onClick={() => select("photographer", p)}
            style={
              isSelected("photographer", p.name)
                ? styles.selected
                : styles.btn
            }
          >
            {p.name} <br /> ₹{p.price}
          </button>
        ))}
      </div>

      {/* MAKEUP */}
      <h3>💄 Makeup</h3>
      <div style={styles.grid}>
        {makeupArtists.map(m => (
          <button
            key={m.name}
            onClick={() => select("makeup", m)}
            style={
              isSelected("makeup", m.name)
                ? styles.selected
                : styles.btn
            }
          >
            {m.name} <br /> ₹{m.price}
          </button>
        ))}
      </div>

      {/* DJ */}
      <h3>🎧 DJ</h3>
      <div style={styles.grid}>
        {djs.map(d => (
          <button
            key={d.name}
            onClick={() => select("dj", d)}
            style={isSelected("dj", d.name) ? styles.selected : styles.btn}
          >
            {d.name} <br /> ₹{d.price}
          </button>
        ))}
      </div>

      {/* INVITATION */}
      <h3>💌 Invitation</h3>
      <div style={styles.grid}>
        {invitations.map(i => (
          <div key={i.name} style={{ textAlign: "center" }}>
            <img src={i.img} style={styles.img} />
            <button
              onClick={() => select("invitation", i)}
              style={
                isSelected("invitation", i.name)
                  ? styles.selected
                  : styles.btn
              }
            >
              {i.name} ₹{i.price}
            </button>
          </div>
        ))}
      </div>

      <button
        style={styles.next}
        onClick={() => nav("/summary", { state: data })}
      >
        Next →
      </button>
    </div>
  );
}

// 🎨 STYLES
const styles = {
  container: {
    minHeight: "100vh",
    padding: "20px",
    color: "white",
    background:
      "linear-gradient(to right, #1a1a2e, #16213e), url('https://www.transparenttextures.com/patterns/flowers.png')"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px"
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "10px",
    border: "none"
  },
  grid: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap"
  },
  btn: {
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    background: "#444",
    color: "white",
    cursor: "pointer"
  },
  selected: {
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    background: "#ff69b4",
    color: "white",
    boxShadow: "0 0 15px pink",
    transform: "scale(1.05)",
    cursor: "pointer"
  },
  next: {
    marginTop: "20px",
    padding: "10px 20px",
    borderRadius: "10px",
    background: "#00c9a7",
    border: "none",
    cursor: "pointer"
  },
  img: {
    width: "120px",
    borderRadius: "10px"
  }
};