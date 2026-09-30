import { useEffect, useState } from "react";
import "./App.css";
import "./index.css";

const navItems = [
  { icon: "⌂", label: "Home" },
  { icon: "✎", label: "Notes" },
  { icon: "☰", label: "Calendar" },
  { icon: "☼", label: "Weather" },
  { icon: "✦", label: "Flashcards" },
  { icon: "◌", label: "Gallery" },
  { icon: "♫", label: "Music" },
  { icon: "✧", label: "Astro" },
];

function App() {
  const [message, setMessage] = useState("");
  const [activeNav, setActiveNav] = useState("Home");
  const [dawnMode, setDawnMode] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [reply, setReply] = useState(() => {
    return localStorage.getItem("astro-reply") || "Hey there. I was watching the stars.";
  });

  const tracks = [
    { title: "Cosmic Lullaby", detail: "Lo-fi • Space Vibes" },
    { title: "Orbiting Quietly", detail: "Ambient • Deep Space" },
    { title: "Starlight Study", detail: "Piano • Night Shift" },
  ];

  useEffect(() => {
    localStorage.setItem("astro-reply", reply);
  }, [reply]);

  function talkToAstro(event) {
    event.preventDefault();

    if (!message.trim()) return;

    const text = message.toLowerCase();

    if (text.includes("weather")) {
      setReply("It is 24° and partly cloudy. A perfect day to dream bigger.");
    } else if (text.includes("black hole")) {
      setReply("The black hole outside the window is slowly rotating. It feels calm.");
    } else if (text.includes("hello") || text.includes("hi")) {
      setReply("Hello! I am Astro. What shall we explore today?");
    } else {
      setReply(`I heard you say: "${message}". I am here with you.`);
    }

    setMessage("");
  }

  return (
    <main className={`space-dashboard ${dawnMode ? "dawn-mode" : ""}`}>
      <div className="stars stars-one" />
      <div className="stars stars-two" />

      <header className="topbar">
        <div className="brand">
          <span className="star-badge">✦</span>
          <span>COMFORT ORBIT</span>
        </div>

        <div className="header-actions">
          <div className="time-pill">12:28 PM</div>
          <button
            className="mode-pill"
            type="button"
            aria-pressed={dawnMode}
            onClick={() => setDawnMode((currentMode) => !currentMode)}
          >
            {dawnMode ? "Night mode" : "Dawn mode"}
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="main-title">ASTRO</div>
          <p>
            lost in the black hole, found in myself <span>♡</span>
          </p>
        </div>

        <div className="scene" aria-label="Animated black hole">
          <div className="space-glow" />
          <div className="accretion-disk disk-back" />
          <div className="accretion-disk disk-front" />
          <div className="black-hole">
            <div className="event-horizon" />
          </div>
        </div>
      </section>

      <section className="mid-row">
        <aside className="glass-card weather-card">
          <div className="card-head">
            <h3>Today's Weather</h3>
            <span>✧</span>
          </div>

          <div className="weather-main">
            <div className="cloud">☁</div>
            <div className="temp">24°</div>
          </div>

          <p className="muted">Partly Cloudy</p>
          <p className="muted small">Feels like 22°</p>
          <p className="muted small">H: 26° &nbsp;•&nbsp; L: 18°</p>
          <p className="note">A good day to dream bigger. <span>♡</span></p>
        </aside>

        <aside className="glass-card fact-card">
          <div className="card-head">
            <h3>★ Space Fact</h3>
          </div>

          <p>
            A black hole's gravity is so strong that even light cannot escape from it.
          </p>

          <div className="fact-link">Next fact →</div>
        </aside>
      </section>

      <section className="astro-room">
        <div className="room-window">
          <div className="window-frame vertical-frame" />
          <div className="window-frame horizontal-frame" />

          <div className="mini-stars">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>

          <div className="mini-disk" />
          <div className="mini-black-hole" />

          <span className="window-label">Observation window</span>
        </div>

        <div className="astro-chat glass-card">
          <div className="chat-heading">
            <div>
              <h3>Astro</h3>
              <p>Your quiet space companion</p>
            </div>
            <span className="live-dot" />
          </div>

          <div className="chat-message">
            <span className="chat-avatar">✦</span>
            <p>{reply}</p>
          </div>

          <form className="chat-form" onSubmit={talkToAstro}>
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Talk to Astro..."
              aria-label="Talk to Astro"
            />
            <button type="submit">Send</button>
          </form>
        </div>
      </section>

      <section className="bottom-panel">
        <div className="mini-card">
          <h4>Today</h4>
          <p>Same universe...</p>
          <p>Different you</p>

          <div className="schedule">
            <div className="row">
              <span>Study — Physics</span>
              <span>10:00 AM</span>
            </div>
            <div className="row">
              <span>Notes — Black Hole</span>
              <span>1:00 PM</span>
            </div>
            <div className="row">
              <span>Call Mom</span>
              <span>7:00 PM</span>
            </div>
            <div className="row">
              <span>Stargaze</span>
              <span>9:00 PM</span>
            </div>
          </div>
        </div>

        <nav className="dock">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`dock-item ${activeNav === item.label ? "active" : ""}`}
              type="button"
              aria-pressed={activeNav === item.label}
              onClick={() => setActiveNav(item.label)}
            >
              <span>{item.icon}</span>
              <small>{item.label}</small>
            </button>
          ))}
        </nav>

        <div className="music-card glass-card">
          <h3>{tracks[trackIndex].title}</h3>

          <div className="music-controls">
            <button
              type="button"
              aria-label="Previous track"
              onClick={() => setTrackIndex((currentTrack) => (currentTrack + tracks.length - 1) % tracks.length)}
            >
              ◀
            </button>
            <button
              className="pause"
              type="button"
              aria-label={isPlaying ? "Pause music" : "Play music"}
              onClick={() => setIsPlaying((playing) => !playing)}
            >
              {isPlaying ? "Ⅱ" : "▶"}
            </button>
            <button
              type="button"
              aria-label="Next track"
              onClick={() => setTrackIndex((currentTrack) => (currentTrack + 1) % tracks.length)}
            >
              ▶
            </button>
          </div>

          <div className="progress-bar">
            <span />
          </div>

          <p>{isPlaying ? `Playing • ${tracks[trackIndex].detail}` : tracks[trackIndex].detail}</p>
        </div>
      </section>
    </main>
  );
}

export default App;