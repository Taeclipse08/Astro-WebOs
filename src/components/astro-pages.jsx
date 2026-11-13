import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  CloudMoon,
  CloudSun,
  Home,
  ImagePlus,
  ListMusic,
  Moon,
  Music2,
  NotebookPen,
  Paperclip,
  Pause,
  Play,
  Plus,
  Send,
  Sparkles,
  Sun,
  Volume2,
  X,
} from "lucide-react";

const photo = (id, width = 1200) =>
  id.startsWith("https://")
    ? id
    : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const trackList = [
  { title: "Interstellar Main Theme", artist: "Hans Zimmer · Interstellar", color: "blue" },
];

const spaceFacts = [
  { image: "photo-1519681393784-d120267933ba", category: "GALAXIES", title: "A universe of islands", text: "The Milky Way is about 100,000 light-years across and may contain 100–400 billion stars." },
  { image: "https://cdn.eso.org/images/large/eso1907a.jpg", category: "BLACK HOLES", title: "Time bends nearby", text: "To a distant observer, time appears to slow down near the event horizon of a black hole." },
  { image: "photo-1462331940025-496dfbfc7564", category: "STARS", title: "Stardust, quite literally", text: "Many elements in your body were forged in the cores of stars that lived long before our Sun." },
];

const startingNotes = [
  { title: "Little things lately", date: "Today · 10:42 AM", category: "Journal", body: "The light looked softer this morning. I want to remember that small, ordinary moments can feel like a whole universe." },
  { title: "Thoughts on the universe", date: "Yesterday · 8:16 PM", category: "Ideas", body: "Maybe the stars feel far away because we're supposed to take our time getting there." },
  { title: "Remember to breathe", date: "Monday · 7:30 AM", category: "Favorites", body: "One thing at a time. One breath, one thought, one small step." },
];

export function HomeScreen({ onNavigate, reply, playing, onPlay, audioProgress, audioDuration, formatTime, fact }) {
  const currentTrack = trackList[0];
  const features = [
    { label: "Chat", icon: Sparkles, subtitle: "A little company, anytime" },
    { label: "Notes", icon: NotebookPen, subtitle: "Thoughts worth keeping" },
    { label: "Calendar", icon: CalendarDays, subtitle: "Make room for what matters" },
    { label: "Weather", icon: CloudSun, subtitle: "A little forecast for you" },
    { label: "Flashcards", icon: Check, subtitle: "Small steps, big knowledge" },
    { label: "Gallery", icon: ImagePlus, subtitle: "A universe of beautiful things" },
    { label: "Music", icon: Music2, subtitle: "Sounds for softer focus" },
    { label: "Space Facts", icon: Moon, subtitle: "Big thoughts, tiny planet" },
  ];

  return (
    <div className="home-screen">
      <section className="cosmic-room">
        <div className="room-backdrop" />
        <div className="room-vignette" />
        <div className="room-left-column">
          <article className="room-widget room-weather">
            <div className="room-widget-heading"><span><CloudSun size={14} /> New Delhi</span><small>Today</small></div>
            <div className="room-temp"><CloudSun size={27} /><strong>24°</strong></div>
            <p>Partly cloudy</p>
            <div className="room-weather-days"><span>Now <b>☁</b> 24°</span><span>2 PM <b>☀</b> 26°</span><span>4 PM <b>☀</b> 25°</span></div>
          </article>
          <article className="room-widget room-schedule">
            <div className="room-widget-heading"><span><CalendarDays size={13} /> On your orbit</span><button type="button" onClick={() => onNavigate("Calendar")}>See all</button></div>
            <div className="room-event"><i /><div><strong>Physics revision</strong><small>Today · 4:00 PM</small></div></div>
            <div className="room-event"><i /><div><strong>Study notes</strong><small>Today · 6:30 PM</small></div></div>
          </article>
        </div>

        <div className="room-scene">
          <img
            className="room-scene-image"
            src={photo("photo-1446776811953-b23d57bd21aa", 1600)}
            alt="Sunlit clouds across the curved Earth, seen from orbit"
          />
          <div className="room-scene-copy"><span>A VIEW OF OUR LIVING UNIVERSE</span><h2>Lost in the stars.<br /><em>Found in yourself.</em></h2><button type="button" onClick={() => onNavigate("Chat")}>Come say hello <ArrowRight size={13} /></button></div>
          <div className="room-chat-float"><span className="room-chat-float-avatar"><Sparkles size={13} /></span><div><strong>Astro <i /></strong><p>{reply}</p></div></div>
        </div>

        <div className="room-right-column">
          <article className="room-widget room-fact-widget">
            <div className="room-widget-heading"><span><Sparkles size={13} /> A little wonder</span><button type="button" onClick={() => onNavigate("Space Facts")}>Explore</button></div>
            <div className="room-fact-content">
              <span style={{ backgroundImage: `url(${photo(fact.image, 320)})` }} />
              <p><small>{fact.category}</small><strong>{fact.title}</strong></p>
            </div>
          </article>
          <div className="room-widget room-track-widget"><div className="room-widget-heading"><span><Music2 size={13} /> Now playing</span><button type="button" onClick={() => onNavigate("Music")}>All</button></div><div className="room-track"><div className={`room-album room-album--${currentTrack.color}`}><Moon size={15} /></div><div><strong>{currentTrack.title}</strong><small>{currentTrack.artist}</small></div></div><div className="room-track-progress"><i style={{ width: audioDuration ? `${(audioProgress / audioDuration) * 100}%` : "0%" }} /></div><div className="room-track-controls"><span>{formatTime(audioProgress)} / {formatTime(audioDuration)}</span><button type="button" aria-label={playing ? "Pause music" : "Play music"} onClick={onPlay}>{playing ? <Pause size={12} /> : <Play size={12} fill="currentColor" />}</button></div></div>
        </div>
      </section>

      <nav className="home-navigation-dock" aria-label="Astro home navigation">
        {[{ label: "Home", icon: Home }, ...features].map(({ label, icon: Icon }) => (
          <button
            className={label === "Home" ? "is-active" : ""}
            key={label}
            type="button"
            aria-current={label === "Home" ? "page" : undefined}
            onClick={() => onNavigate(label)}
          >
            <Icon size={14} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <section className="home-features" aria-labelledby="home-features-title">
        <div className="home-features-heading"><h2 id="home-features-title"><span>02.</span> INSIDE ASTRO — YOUR LITTLE UNIVERSE</h2><p>Everything you need, right where you need it.</p></div>
        <div className="home-feature-grid">
          {features.map(({ label, icon: Icon, subtitle }) => (
            <article
              className={`home-feature-card home-feature-card--${label.toLowerCase().replace(" ", "-")}`}
              key={label}
              tabIndex={0}
              role="link"
              aria-label={`Open ${label}`}
              onClick={() => onNavigate(label)}
              onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onNavigate(label);
                }
              }}
            >
              <div className="home-feature-heading"><div className="home-feature-title"><Icon size={15} /><span><strong>{label}</strong><small>{subtitle}</small></span></div><ArrowRight size={13} /></div>
              {label === "Chat" && <div className="feature-chat-preview"><div><span>✦</span> Hi there. Your own little corner of space is always here.</div><p>Message Astro… <Send size={12} /></p></div>}
              {label === "Notes" && <div className="feature-notes-preview"><span>✧ &nbsp; Little things lately <small>Today · 10:42 AM</small></span><span>☾ &nbsp; Thoughts on the universe <small>Yesterday · 8:16 PM</small></span><div className="feature-note-art" /></div>}
              {label === "Calendar" && <div className="feature-calendar-preview"><div>{["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span key={index}>{day}</span>)}</div><div>{Array.from({ length: 14 }, (_, index) => <span className={index + 1 === new Date().getDate() ? "today" : ""} key={index}>{index + 1}</span>)}</div><p><i /> Physics revision <small>4:00 PM</small></p></div>}
              {label === "Weather" && <div className="feature-weather-preview"><CloudSun size={25} /><div><strong>24°</strong><small>Partly cloudy · New Delhi</small></div><span>H: 26° &nbsp; L: 18°</span></div>}
              {label === "Flashcards" && <div className="feature-flash-preview"><Sparkles size={17} /><strong>What is a black hole?</strong><span>Tap to reveal the answer</span><div><i /></div></div>}
              {label === "Gallery" && <div className="feature-gallery-preview">{["photo-1462331940025-496dfbfc7564", "photo-1519681393784-d120267933ba", "photo-1465101046530-73398c7f28ca", "photo-1446776811953-b23d57bd21aa"].map((image) => <span key={image} style={{ backgroundImage: `url(${photo(image, 240)})` }} />)}</div>}
              {label === "Music" && <div className="feature-music-preview"><div className={`room-album room-album--${currentTrack.color}`}><Moon size={14} /></div><div><strong>{currentTrack.title}</strong><small>{currentTrack.artist}</small></div><Play size={13} /></div>}
              {label === "Space Facts" && <div className="feature-fact-preview"><span style={{ backgroundImage: `url(${photo("photo-1462331940025-496dfbfc7564", 320)})` }} /><p>Did you know?<strong>{fact.text}</strong></p></div>}
              <div className="home-feature-foot">{label === "Chat" ? "Ask questions, get gentle answers." : label === "Notes" ? "Keep your passing thoughts close." : label === "Calendar" ? "Make a little room for what matters." : label === "Weather" ? "A small forecast for the day ahead." : label === "Flashcards" ? "Learn at your own orbit." : label === "Gallery" ? "Take a moment to look up." : label === "Music" ? "Find a softer rhythm." : "Something wonderful is out there."}</div>
            </article>
          ))}
        </div>
      </section>

      <footer className="home-footer">
        <div className="home-footer-message">
          <em>Not just a website...</em>
          <strong>IT’S A PLACE TO FEEL AT HOME.</strong>
          <span className="home-footer-rule"><i />✦<i /></span>
        </div>
        <div className="astro-signature" aria-label="Astro, Comfort Orbit">
          <span className="astro-signature__name">Astro</span>
          <span className="astro-signature__star" aria-hidden="true">✦</span>
          <small>Comfort Orbit</small>
        </div>
      </footer>
    </div>
  );
}

function PageTitle({ kicker, title, detail, action }) {
  return <header className="feature-page-title"><div><p className="eyebrow">{kicker}</p><h1>{title}</h1><p className="feature-page-detail">{detail}</p></div>{action}</header>;
}

export function FeatureScreen({ page, onMessage, reply, playing, onPlay, factIndex, onFact, volume, audioError, audioProgress, audioDuration, formatTime, onSeek, onVolume }) {
  switch (page) {
    case "Chat":
      return <ChatPage onMessage={onMessage} reply={reply} />;
    case "Notes":
      return <NotesPage />;
    case "Calendar":
      return <CalendarPage />;
    case "Weather":
      return <WeatherPage />;
    case "Flashcards":
      return <FlashcardsPage />;
    case "Gallery":
      return <GalleryPage />;
    case "Music":
      return <MusicPage playing={playing} onPlay={onPlay} volume={volume} audioError={audioError} audioProgress={audioProgress} audioDuration={audioDuration} formatTime={formatTime} onSeek={onSeek} onVolume={onVolume} />;
    case "Space Facts":
      return <FactsPage factIndex={factIndex} onFact={onFact} />;
    default:
      return null;
  }
}

function ChatPage({ onMessage, reply }) {
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([
    { from: "astro", text: "Hey, I'm glad you're here. What’s on your mind?" },
    { from: "you", text: "I just wanted a quiet place for a little while." },
    { from: "astro", text: reply },
  ]);
  async function send(event) {
    event.preventDefault();
    if (!text.trim() || isLoading) return;
    const content = text.trim();
    const history = messages.slice(-12).map((item) => ({
      role: item.from === "you" ? "user" : "assistant",
      content: item.text,
    }));
    setText("");
    setError("");
    setIsLoading(true);
    setMessages((current) => [...current, { from: "you", text: content }]);
    try {
      const response = await onMessage(content, history);
      setMessages((current) => [...current, { from: "astro", text: response }]);
    } catch (sendError) {
      setError(sendError instanceof Error ? sendError.message : "Astro could not respond. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }
  return <div className="chat-workspace">
    <PageTitle kicker="A QUIET PLACE TO LAND" title="A little company." detail="No rush. No pressure. Just a small corner of the universe for whatever is on your mind." />
    <section className="chat-window">
      <div className="chat-window-top"><div className="astro-presence"><span className="astro-presence-icon"><Sparkles size={18} /></span><div><strong>Astro</strong><small><i /> your quiet space companion</small></div></div><span className="chat-encryption">A gentle space, just for you</span></div>
      <div className="conversation">
        <div className="conversation-day">TODAY · TAKE YOUR TIME</div>
        {messages.map((item, index) => <div className={`conversation-row conversation-row--${item.from}`} key={`${item.from}-${index}`}>
          {item.from === "astro" && <span className="conversation-avatar"><Sparkles size={13} /></span>}
          <p>{item.text}</p>
        </div>)}
        {isLoading && <div className="conversation-row conversation-row--astro" role="status"><span className="conversation-avatar"><Sparkles size={13} /></span><p>Thinking among the stars…</p></div>}
      </div>
      <form className="composer" onSubmit={send}><button type="button" aria-label="Attach a file" disabled><Paperclip size={17} /></button><input value={text} onChange={(event) => setText(event.target.value)} placeholder="Write whatever feels right..." aria-label="Your message" disabled={isLoading} /><button type="button" aria-label="Create an image" disabled><ImagePlus size={17} /></button><button className="composer-send" type="submit" aria-label="Send message" disabled={isLoading || !text.trim()}><Send size={17} /></button></form>
      {error && <p className="chat-error" role="alert">{error}</p>}
      <div className="chat-soft-note">Messages are sent to OpenAI to generate replies. Avoid sharing sensitive details.</div>
    </section>
  </div>;
}

function NotesPage() {
  const [notes, setNotes] = useState(startingNotes);
  const [selected, setSelected] = useState(0);
  const [folder, setFolder] = useState("All notes");
  const current = notes[selected] || notes[0];
  const visibleNotes = notes
    .map((note, index) => ({ note, index }))
    .filter(({ note }) => folder === "All notes" || note.category === folder);
  function addNote() {
    const next = [...notes, { title: "Untitled thought", date: "Just now", category: folder === "All notes" ? "Ideas" : folder, body: "" }];
    setNotes(next);
    setSelected(next.length - 1);
  }
  function update(field, value) {
    setNotes((items) => items.map((item, index) => index === selected ? { ...item, [field]: value } : item));
  }
  function changeFolder(name) {
    setFolder(name);
    if (name === "All notes") return;
    const firstNote = notes.findIndex((note) => note.category === name);
    if (firstNote >= 0) setSelected(firstNote);
  }
  return <div className="notes-screen">
    <PageTitle kicker="A HOME FOR YOUR THOUGHTS" title="Notes to self." detail="Catch a thought before it floats away." action={<button className="primary-action" type="button" onClick={addNote}><Plus size={15} /> New note</button>} />
    <div className="notes-layout">
      <aside className="notes-sidebar"><div className="notes-search"><span>⌕</span><input placeholder="Find a note..." aria-label="Find a note" /></div><p className="notes-side-label">YOUR NOTEBOOK</p>{["All notes", "Ideas", "Journal", "Favorites"].map((name) => <button key={name} className={`note-folder ${folder === name ? "selected" : ""}`} type="button" onClick={() => changeFolder(name)}><span>{name === "All notes" ? "▤" : name === "Ideas" ? "✧" : name === "Journal" ? "☾" : "♡"}</span>{name}<small>{name === "All notes" ? notes.length : notes.filter((note) => note.category === name).length}</small></button>)}<div className="notes-sidebar-bottom"><span>YOUR SPACE IS PRIVATE</span><p>Every thought deserves somewhere soft to land.</p></div></aside>
      <div className="notes-list"><div className="notes-list-heading"><span>{folder}</span><span>{visibleNotes.length} notes</span></div>{visibleNotes.length === 0 ? <p className="notes-empty">Nothing in this folder yet. Make a new note to start.</p> : visibleNotes.map(({ note, index }) => <button key={`${note.title}-${index}`} className={`note-preview ${selected === index ? "selected" : ""}`} type="button" onClick={() => setSelected(index)}><span className="note-preview-icon">{index % 2 === 0 ? "✧" : "☾"}</span><span><strong>{note.title || "Untitled thought"}</strong><small>{note.date}</small><p>{note.body || "A blank page is a lovely beginning."}</p></span></button>)}</div>
      <article className="note-editor"><div className="editor-toolbar"><span>Saved just now <Check size={12} /></span><button type="button" aria-label="More options">···</button></div><input className="note-title-input" value={current?.title || ""} onChange={(event) => update("title", event.target.value)} aria-label="Note title" /><p className="note-date-line">{current?.date}</p><textarea className="note-body-input" value={current?.body || ""} onChange={(event) => update("body", event.target.value)} placeholder="Let your thoughts drift..." aria-label="Note contents" /><div className="editor-footer"><span>✦ &nbsp; a thought, held gently</span><span>{(current?.body || "").length} characters</span></div></article>
    </div>
  </div>;
}

function CalendarPage() {
  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState(null);
  const today = new Date();
  const date = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const month = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(date);
  const firstDay = (date.getDay() + 6) % 7;
  const days = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const activeDay = selectedDay ?? (monthOffset === 0 ? today.getDate() : 12);
  function changeMonth(offset) {
    setMonthOffset((value) => value + offset);
    setSelectedDay(null);
  }
  return <div className="calendar-screen">
    <PageTitle kicker="GIVE YOUR DAYS SOME ROOM" title="Time, gently arranged." detail="A little structure for the things you want to make space for." action={<button className="primary-action" type="button"><Plus size={15} /> Add reminder</button>} />
    <div className="calendar-layout">
      <section className="calendar-large panel-surface"><div className="calendar-large-heading"><div><span className="eyebrow">YOUR MONTH</span><h2>{month}</h2></div><div className="month-controls"><button type="button" aria-label="Previous month" onClick={() => changeMonth(-1)}><ChevronLeft size={17} /></button><button type="button" aria-label="Next month" onClick={() => changeMonth(1)}><ChevronRight size={17} /></button></div></div><div className="month-grid">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((name) => <span className="weekday" key={name}>{name}</span>)}{Array.from({ length: firstDay }, (_, index) => <span className="empty-day" key={`empty-${index}`} />)}{Array.from({ length: days }, (_, index) => { const day = index + 1; return <button key={day} className={`calendar-day ${day === activeDay ? "is-today" : ""} ${[4, 8, 16, 22].includes(day) ? "has-event" : ""}`} type="button" aria-pressed={day === activeDay} onClick={() => setSelectedDay(day)}><span>{day}</span>{[4, 8, 16, 22].includes(day) && <i />}</button>; })}</div></section>
      <aside className="agenda-panel panel-surface"><div className="agenda-header"><span className="eyebrow">YOUR AGENDA</span><h2>{new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date(date.getFullYear(), date.getMonth(), activeDay))}</h2><p>A day with room to breathe.</p></div><div className="agenda-event"><span>10:00</span><i className="event-lilac" /><div><strong>Physics revision</strong><small>Study · 45 minutes</small></div></div><div className="agenda-event"><span>14:30</span><i className="event-blue" /><div><strong>Journal & reset</strong><small>A little time for yourself</small></div></div><div className="agenda-event"><span>21:00</span><i className="event-pink" /><div><strong>Look at the stars</strong><small>No agenda required</small></div></div><button className="agenda-add" type="button"><Plus size={14} /> Add a little reminder</button><div className="agenda-quote">“Nothing is ever really lost to us as long as we remember it.”</div></aside>
    </div>
  </div>;
}

function WeatherPage() {
  const [unit, setUnit] = useState("C");
  const temp = unit === "C" ? "24°" : "75°";
  return <div className="weather-screen">
    <PageTitle kicker="A SMALL WINDOW ON THE WORLD" title="Weather, wherever you are." detail="A gentle forecast to help you find your way through the day." action={<button className="unit-toggle" type="button" onClick={() => setUnit((value) => value === "C" ? "F" : "C")}>°{unit} <span>/ °{unit === "C" ? "F" : "C"}</span></button>} />
    <section className="weather-hero panel-surface"><div className="weather-hero-image" /><div className="weather-hero-copy"><span className="weather-location">⌖ &nbsp; NEW DELHI, INDIA</span><h2>{temp}</h2><p>Partly cloudy</p><span>Feels like {unit === "C" ? "22°" : "72°"} &nbsp;·&nbsp; H: {unit === "C" ? "26°" : "79°"} &nbsp; L: {unit === "C" ? "18°" : "64°"}</span></div><div className="weather-big-icon"><CloudSun size={82} strokeWidth={1} /></div><div className="weather-sunrise"><span><Sun size={15} /> Sunrise <strong>6:14 AM</strong></span><span><CloudMoon size={15} /> Sunset <strong>6:02 PM</strong></span><span><Cloud size={15} /> Humidity <strong>48%</strong></span></div></section>
    <section className="forecast-panel panel-surface"><div className="forecast-heading"><div><span className="eyebrow">THE HOURS AHEAD</span><h2>Today in little moments</h2></div><span>Clear skies later tonight</span></div><div className="hourly-forecast">{[["Now", "☁", 24], ["2 PM", "☀", 26], ["4 PM", "☀", 25], ["6 PM", "☁", 22], ["8 PM", "☾", 20], ["10 PM", "☾", 19]].map(([time, icon, value]) => <div key={time}><span>{time}</span><b>{icon}</b><strong>{unit === "C" ? `${value}°` : `${Math.round(value * 9 / 5 + 32)}°`}</strong><i style={{ height: `${Math.max(13, Number(value) - 8)}px` }} /></div>)}</div></section>
    <section className="week-forecast"><div className="forecast-heading"><div><span className="eyebrow">A FEW DAYS OUT</span><h2>The week ahead</h2></div></div><div className="week-grid">{[["Today", "CloudSun", 26, 18], ["Wed", "Sun", 27, 19], ["Thu", "Cloud", 25, 17], ["Fri", "Sun", 28, 20], ["Sat", "CloudSun", 26, 18], ["Sun", "Moon", 24, 17], ["Mon", "Sun", 27, 19]].map(([day, icon, high, low]) => <div className="week-day panel-surface" key={day}><span>{day}</span>{icon === "Sun" ? <Sun /> : icon === "Moon" ? <Moon /> : icon === "Cloud" ? <Cloud /> : <CloudSun />}<strong>{unit === "C" ? high : Math.round(high * 9 / 5 + 32)}°</strong><small>{unit === "C" ? low : Math.round(low * 9 / 5 + 32)}°</small></div>)}</div></section>
  </div>;
}

function FlashcardsPage() {
  const cards = [
    ["What is a black hole?", "A region of spacetime where gravity is so strong that nothing—not even light—can escape."],
    ["What is a nebula?", "A vast cloud of gas and dust in space. Many are stellar nurseries where new stars are born."],
    ["How old is the universe?", "About 13.8 billion years, based on measurements of its expansion and the cosmic microwave background."],
  ];
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  function move(direction) {
    setIndex((current) => (current + direction + cards.length) % cards.length);
    setFlipped(false);
  }
  return <div className="flashcards-screen"><PageTitle kicker="A LITTLE WONDER, ONE CARD AT A TIME" title="Learn among the stars." detail="Let curiosity lead. Flip a card when you're ready to see what's on the other side." /><div className="flash-study-layout"><aside className="study-aside panel-surface"><span className="study-orbit"><Sparkles size={21} /></span><p className="eyebrow">YOUR DECK</p><h2>Cosmic curiosities</h2><p>Small facts about the very big universe we call home.</p><div className="study-stats"><span><strong>{cards.length}</strong> cards</span><span><strong>{index + 1}/{cards.length}</strong> in this session</span></div><div className="study-progress"><i style={{ width: `${((index + 1) / cards.length) * 100}%` }} /></div></aside><div className="flash-study"><div className="flash-counter">CARD <strong>{String(index + 1).padStart(2, "0")}</strong><span>/ {String(cards.length).padStart(2, "0")}</span></div><button className={`study-card ${flipped ? "is-flipped" : ""}`} type="button" aria-pressed={flipped} onClick={() => setFlipped((value) => !value)}><span className="study-card-inner"><span className="study-card-face study-card-front"><span className="study-card-glow" /><Sparkles size={22} /><small>A QUESTION FOR YOU</small><strong>{cards[index][0]}</strong><span className="flip-hint">Tap anywhere to reveal the answer</span></span><span className="study-card-face study-card-back"><span className="study-card-glow" /><Sparkles size={22} /><small>THE ANSWER</small><strong>{cards[index][1]}</strong><span className="flip-hint">Tap anywhere to see the question</span></span></span></button><div className="study-controls"><button type="button" onClick={() => move(-1)}><ArrowLeft size={15} /> Previous</button><span>{index + 1} of {cards.length}</span><button type="button" onClick={() => move(1)}>Next <ArrowRight size={15} /></button></div></div></div></div>;
}

const galleryItems = [
  { title: "A nursery of stars", category: "Nebulae", image: "photo-1462331940025-496dfbfc7564" },
  { title: "Milky Way at blue hour", category: "Galaxies", image: "photo-1519681393784-d120267933ba" },
  { title: "Across the Milky Way", category: "Galaxies", image: "photo-1465101046530-73398c7f28ca" },
  { title: "A quiet night", category: "Night Sky", image: "photo-1475274047050-1d0c0975c63e" },
  { title: "Earth from orbit", category: "Planets", image: "photo-1446776811953-b23d57bd21aa" },
  { title: "Event horizon", category: "Black holes", image: "https://cdn.eso.org/images/large/eso1907a.jpg" },
];

function GalleryPage() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const categories = ["All", "Galaxies", "Nebulae", "Night Sky", "Planets", "Black holes"];
  const visible = category === "All" ? galleryItems : galleryItems.filter((item) => item.category === category);
  return   <div className="gallery-screen"><PageTitle kicker="A WINDOW INTO THE INFINITE" title="The universe, collected." detail="Beautiful reminders of how much wonder is waiting out there." /><div className="gallery-toolbar"><div>{categories.map((item) => <button key={item} className={category === item ? "selected" : ""} type="button" onClick={() => setCategory(item)}>{item}</button>)}</div><span>{visible.length} moments from the cosmos</span></div><div className="gallery-masonry">{visible.map((item, index) => <button className={`gallery-photo gallery-photo--${index % 3}`} key={item.title} type="button" onClick={() => setSelected(item)} style={{ backgroundImage: `linear-gradient(0deg, rgba(4,7,19,.72), transparent 48%), url(${photo(item.image, 900)})` }}><span><small>{item.category}</small><strong>{item.title}</strong></span><i><ArrowRight size={16} /></i></button>)}</div>{selected && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}><button className="lightbox-close" type="button" aria-label="Close image"><X size={20} /></button><img src={photo(selected.image, 1800)} alt={selected.title} /><div><small>{selected.category}</small><h2>{selected.title}</h2><p>“Somewhere, something incredible is waiting to be known.”</p></div></div>}</div>;
}

function MusicPage({ playing, onPlay, volume, audioError, audioProgress, audioDuration, formatTime, onSeek, onVolume }) {
  const track = trackList[0];
  const progress = audioDuration ? (audioProgress / audioDuration) * 100 : 0;
  return (
    <div className="music-screen">
      <PageTitle kicker="INTERSTELLAR · BACKGROUND MUSIC" title="A softer kind of sound." detail="Hans Zimmer’s Interstellar Main Theme plays in the background throughout your orbit." />
      <div className="music-workspace">
        <section className="now-playing panel-surface">
          <div className={`album-cover album-cover--${track.color}`}>
            <span className="album-ring album-ring--one" />
            <span className="album-ring album-ring--two" />
            <span className="album-hole" />
            <span className="album-caption">INTERSTELLAR · HANS ZIMMER</span>
          </div>
          <div className="now-playing-track">
            <div>
              <span className="eyebrow">{playing ? "NOW PLAYING · BACKGROUND MUSIC" : "PAUSED"}</span>
              <h2>{track.title}</h2>
              <p>{track.artist}</p>
            </div>
            <button className="favorite-track" type="button" aria-label="Favorite track">♡</button>
          </div>
          <div className="player-progress">
            <input type="range" min="0" max="100" value={progress} disabled={!audioDuration} onChange={(event) => onSeek(event.target.value)} aria-label="Track progress" />
            <div><span>{formatTime(audioProgress)}</span><span>{formatTime(audioDuration)}</span></div>
          </div>
          <div className="player-controls">
            <button type="button" aria-label="Previous track" disabled><ChevronLeft /></button>
            <button className="player-play" type="button" aria-label={playing ? "Pause music" : "Play music"} onClick={onPlay}>{playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}</button>
            <button type="button" aria-label="Next track" disabled><ChevronRight /></button>
            <div className="volume-control"><Volume2 size={16} /><input type="range" min="0" max="100" value={volume * 100} onChange={(event) => onVolume(event.target.value)} aria-label="Volume" /></div>
          </div>
          {audioError && <p className="audio-error" role="alert">{audioError}</p>}
        </section>
        <section className="track-list panel-surface">
          <div className="track-list-heading"><div><span className="eyebrow">NOW PLAYING</span><h2>Interstellar soundtrack</h2></div><ListMusic size={17} /></div>
          <button className="track-row active" type="button" onClick={onPlay}>
            <span className="track-thumb track-thumb--blue">{playing ? <Pause size={13} /> : <Play size={13} />}</span>
            <span className="track-label"><strong>{track.title}</strong><small>{track.artist}</small></span>
            <span className="track-duration">{formatTime(audioDuration)}</span>
          </button>
          <p className="music-quote">“Music is the space between the notes.”</p>
        </section>
      </div>
    </div>
  );
}

function FactsPage({ factIndex, onFact }) {
  const fact = spaceFacts[factIndex];
  return <div className="facts-screen"><PageTitle kicker="AWE, IN SMALL DOSES" title="Somewhere, out there." detail="A few true things about the universe to make your day feel a little bigger." /><section className="featured-fact panel-surface"><div className="featured-fact-image" style={{ backgroundImage: `url(${photo(fact.image, 1500)})` }} /><div className="featured-fact-shade" /><div className="featured-fact-copy"><span className="eyebrow">{fact.category} · FACT 0{factIndex + 1}</span><h2>{fact.title}</h2><p>{fact.text}</p><div className="fact-navigation"><button type="button" onClick={() => onFact(-1)}><ChevronLeft size={16} /> Previous</button><span>0{factIndex + 1} <i /> 0{spaceFacts.length}</span><button type="button" onClick={() => onFact(1)}>Next <ChevronRight size={16} /></button></div></div></section><div className="fact-teasers">{spaceFacts.map((item, index) => <button className={index === factIndex ? "active" : ""} key={item.title} type="button" onClick={() => onFact(index - factIndex)}><img src={photo(item.image, 360)} alt="" /><span><small>{item.category}</small><strong>{item.title}</strong></span><ArrowRight size={15} /></button>)}</div></div>;
}
