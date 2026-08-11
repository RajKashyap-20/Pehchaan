import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  HashRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams
} from "react-router-dom";
import {
  Search,
  Heart,
  User,
  LogIn,
  UserPlus,
  LogOut,
  Menu,
  X,
  Star,
  Coins,
  Compass,
  LayoutDashboard,
  Upload,
  Eye,
  ArrowRight,
  CheckCircle,
  Sparkles,
  BookOpen
} from "lucide-react";
import "./styles.css";

const CONTENT = [
  { id: 1, title: "JavaScript Basics", category: "Programming", author: "Rahul Sharma", price: 0, rating: 4.8, views: 1240, description: "Beginner-friendly notes for variables, functions, arrays and modern JavaScript.", color: "blue" },
  { id: 2, title: "React for Beginners", category: "Programming", author: "Ankit Verma", price: 30, rating: 4.7, views: 980, description: "Learn components, props, state and routing by building a small project.", color: "purple" },
  { id: 3, title: "Resume Building Guide", category: "Career", author: "Priya Singh", price: 20, rating: 4.9, views: 2110, description: "Practical tips for creating a clean and ATS-friendly student resume.", color: "green" },
  { id: 4, title: "SQL Quick Notes", category: "Education", author: "Aman Gupta", price: 10, rating: 4.6, views: 765, description: "Common SQL commands, joins, filtering and interview-focused examples.", color: "orange" },
  { id: 5, title: "English Grammar Cheat Sheet", category: "Education", author: "Neha Kapoor", price: 0, rating: 4.8, views: 1540, description: "Quick revision notes for tenses, clauses, determiners and subject-verb agreement.", color: "pink" },
  { id: 6, title: "Canva Design Starter", category: "Design", author: "Riya Mehta", price: 15, rating: 4.5, views: 620, description: "Simple design principles for posters, presentations and social media graphics.", color: "cyan" }
];

function getUser() {
  try { return JSON.parse(localStorage.getItem("pehchaan_user")) || null; }
  catch { return null; }
}

function getFavorites() {
  try { return JSON.parse(localStorage.getItem("pehchaan_favorites")) || []; }
  catch { return []; }
}

function App() {
  const [user, setUser] = useState(getUser);
  const [favorites, setFavorites] = useState(getFavorites);
  const [query, setQuery] = useState("");

  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      localStorage.setItem("pehchaan_favorites", JSON.stringify(next));
      return next;
    });
  };

  const login = (u) => {
    localStorage.setItem("pehchaan_user", JSON.stringify(u));
    setUser(u);
  };

  const logout = () => {
    localStorage.removeItem("pehchaan_user");
    setUser(null);
  };

  return (
    <div className="app">
      <Navbar user={user} query={query} setQuery={setQuery} logout={logout} />
      <Routes>
        <Route path="/" element={<Home query={query} favorites={favorites} toggleFavorite={toggleFavorite} />} />
        <Route path="/explore" element={<Explore query={query} favorites={favorites} toggleFavorite={toggleFavorite} />} />
        <Route path="/content/:id" element={<Details user={user} favorites={favorites} toggleFavorite={toggleFavorite} />} />
        <Route path="/login" element={<Auth mode="login" login={login} />} />
        <Route path="/signup" element={<Auth mode="signup" login={login} />} />
        <Route path="/dashboard" element={<Protected user={user}><Dashboard user={user} favorites={favorites} /></Protected>} />
        <Route path="/create" element={<Protected user={user}><Create /></Protected>} />
        <Route path="*" element={<Home query={query} favorites={favorites} toggleFavorite={toggleFavorite} />} />
      </Routes>
      <Footer />
    </div>
  );
}

function Navbar({ user, query, setQuery, logout }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>Pehchaan</Link>
        <div className="search">
          <Search size={18} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search content..." />
        </div>
        <button className="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/explore" onClick={() => setOpen(false)}>Explore</Link>
          {user && user.type !== "guest" && <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>}
          {user && user.type !== "guest" && <Link className="create-link" to="/create" onClick={() => setOpen(false)}>Create</Link>}
          {!user ? (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>Log in</Link>
              <Link to="/signup" className="btn small" onClick={() => setOpen(false)}>Sign up</Link>
            </>
          ) : user.type === "guest" ? (
            <>
              <span className="guest-pill">Guest</span>
              <button className="btn small" onClick={() => { setOpen(false); navigate("/login"); }}>Sign in</button>
            </>
          ) : (
            <button className="icon-btn" title="Log out" onClick={logout}><LogOut size={18} /></button>
          )}
        </nav>
      </div>
    </header>
  );
}

function Home({ query, favorites, toggleFavorite }) {
  const items = filterContent(query).slice(0, 4);
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow"><Sparkles size={15} /> Learn. Create. Share.</div>
            <h1>Discover content.<br /><span>Create something great.</span></h1>
            <p>Pehchaan is a simple space for students and creators to discover, publish and share useful digital content.</p>
            <div className="hero-actions">
              <Link to="/explore" className="btn">Explore content <ArrowRight size={17} /></Link>
              <Link to="/signup" className="btn outline">Start creating</Link>
              <Link to="/explore" className="guest-action">Continue as Guest</Link>
            </div>
            <div className="stats">
              <div><b>1,200+</b><span>Resources</span></div>
              <div><b>350+</b><span>Creators</span></div>
              <div><b>4.8/5</b><span>Average rating</span></div>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-card-top"><span>Featured today</span><Star size={18} fill="currentColor" /></div>
            <div className="featured-cover blue"><BookOpen size={48} /></div>
            <h3>Build Your First Web Project</h3>
            <p>Step-by-step beginner notes for HTML, CSS and JavaScript.</p>
            <div className="author-row"><div className="avatar">AS</div><div><b>Arjun Singh</b><small>Web Development</small></div><strong>Free</strong></div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head"><div><span className="label">POPULAR</span><h2>Explore useful content</h2></div><Link to="/explore">View all <ArrowRight size={16} /></Link></div>
          <ContentGrid items={items} favorites={favorites} toggleFavorite={toggleFavorite} />
        </div>
      </section>
    </>
  );
}

function Explore({ query, favorites, toggleFavorite }) {
  const [category, setCategory] = useState("All");
  const categories = ["All", "Programming", "Education", "Career", "Design"];
  const items = useMemo(() => filterContent(query).filter(x => category === "All" || x.category === category), [query, category]);
  return (
    <section className="section">
      <div className="container">
        <div className="page-title">
          <div><span className="label">DISCOVER</span><h1>Explore content</h1><p>Find resources shared by the community.</p></div>
          <Link to="/create" className="btn"><Upload size={17} /> Create content</Link>
        </div>
        <div className="chips">{categories.map(c => <button key={c} className={category === c ? "chip active" : "chip"} onClick={() => setCategory(c)}>{c}</button>)}</div>
        <ContentGrid items={items} favorites={favorites} toggleFavorite={toggleFavorite} />
      </div>
    </section>
  );
}

function ContentGrid({ items, favorites, toggleFavorite }) {
  if (!items.length) return <div className="empty"><Search size={30} /><h3>No content found</h3><p>Try another search term.</p></div>;
  return <div className="grid">{items.map(item => <ContentCard key={item.id} item={item} liked={favorites.includes(item.id)} toggleFavorite={toggleFavorite} />)}</div>;
}

function ContentCard({ item, liked, toggleFavorite }) {
  return (
    <article className="card">
      <Link to={`/content/${item.id}`}>
        <div className={`cover ${item.color}`}><BookOpen size={34} /><span>{item.category}</span></div>
      </Link>
      <div className="card-body">
        <div className="card-top"><span className="tag">{item.price === 0 ? "FREE" : `${item.price} credits`}</span><button className={liked ? "heart liked" : "heart"} onClick={() => toggleFavorite(item.id)}><Heart size={18} fill={liked ? "currentColor" : "none"} /></button></div>
        <Link to={`/content/${item.id}`}><h3>{item.title}</h3></Link>
        <p>{item.description}</p>
        <div className="meta"><span><Star size={14} fill="currentColor" /> {item.rating}</span><span><Eye size={14} /> {item.views}</span><span>{item.author}</span></div>
      </div>
    </article>
  );
}

function Details({ id: routeId, user, favorites, toggleFavorite }) {
  const { id } = useParams();
  const item = CONTENT.find(x => x.id === Number(id || routeId)) || CONTENT[0];
  const [purchased, setPurchased] = useState(item.price === 0);
  const navigate = useNavigate();

  const purchase = () => {
    if (!user || user.type === "guest") {
      alert("Please sign in to continue.");
      navigate("/login");
      return;
    }
    setPurchased(true);
  };

  return (
    <section className="section">
      <div className="container detail">
        <Link to="/explore" className="back">← Back to explore</Link>
        <div className="detail-grid">
          <div className={`detail-cover ${item.color}`}><BookOpen size={76} /><span>{item.category}</span></div>
          <div>
            <div className="tag">{item.price === 0 ? "FREE" : `${item.price} CREDITS`}</div>
            <h1>{item.title}</h1>
            <p className="lead">{item.description}</p>
            <div className="detail-author"><div className="avatar">{item.author.split(" ").map(x => x[0]).join("")}</div><div><b>{item.author}</b><small>Community creator</small></div></div>
            <div className="detail-stats"><span><Star size={16} fill="currentColor" /> {item.rating} rating</span><span><Eye size={16} /> {item.views} views</span></div>
            <div className="button-row">
              <button className="btn" onClick={purchase}>{purchased ? <><CheckCircle size={17} /> Open content</> : <><Coins size={17} /> Purchase for {item.price} credits</>}</button>
              <button className="btn outline" onClick={() => toggleFavorite(item.id)}><Heart size={17} fill={favorites.includes(item.id) ? "currentColor" : "none"} /> {favorites.includes(item.id) ? "Saved" : "Save"}</button>
            </div>
          </div>
        </div>
        <div className="content-preview"><h2>What you'll learn</h2><ul><li>Simple concepts explained with examples</li><li>Practical notes for beginners</li><li>Easy-to-follow exercises</li><li>Useful for college projects and interviews</li></ul></div>
      </div>
    </section>
  );
}

function Auth({ mode, login }) {
  const signup = mode === "signup";
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const submit = e => {
    e.preventDefault();
    login({ name: name || "Student", type: "user" });
    navigate("/dashboard");
  };

  const guest = () => {
    login({ name: "Guest", type: "guest" });
    navigate("/explore");
  };

  return (
    <section className="section auth-page">
      <div className="auth-card">
        <div className="auth-logo">Pehchaan</div>
        <h1>{signup ? "Create your account" : "Welcome back"}</h1>
        <p>{signup ? "Start sharing and discovering useful content." : "Sign in to access your dashboard."}</p>
        <form onSubmit={submit}>
          {signup && <label>Full name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Your name" /></label>}
          <label>Email<input required type="email" placeholder="you@example.com" /></label>
          <label>Password<input required type="password" placeholder="••••••••" /></label>
          <button className="btn full" type="submit">{signup ? <><UserPlus size={17} /> Create account</> : <><LogIn size={17} /> Log in</>}</button>
        </form>
        <div className="divider"><span>or</span></div>
        <button className="guest-btn" onClick={guest}><Eye size={17} /> Continue as Guest</button>
        <p className="switch">{signup ? "Already have an account? " : "Don't have an account? "}<Link to={signup ? "/login" : "/signup"}>{signup ? "Log in" : "Sign up"}</Link></p>
      </div>
    </section>
  );
}

function Protected({ user, children }) {
  if (!user || user.type === "guest") return <NavigateLogin />;
  return children;
}

function NavigateLogin() {
  const navigate = useNavigate();
  React.useEffect(() => { navigate("/login"); }, [navigate]);
  return <div className="section center"><p>Redirecting...</p></div>;
}

function Dashboard({ user, favorites }) {
  return (
    <section className="section">
      <div className="container">
        <div className="page-title"><div><span className="label">MY SPACE</span><h1>Welcome, {user.name}</h1><p>Manage your content and saved resources.</p></div><Link to="/create" className="btn">Create content</Link></div>
        <div className="dash-cards">
          <div><span>Published</span><b>4</b><small>+1 this month</small></div>
          <div><span>Saved</span><b>{favorites.length}</b><small>Your favorites</small></div>
          <div><span>Credits</span><b>120</b><small>Available balance</small></div>
          <div><span>Views</span><b>2.4K</b><small>Total content views</small></div>
        </div>
        <div className="dashboard-layout">
          <div className="panel"><h2>Quick actions</h2><Link to="/create" className="action"><Upload /><div><b>Publish new content</b><small>Share your notes or resources</small></div><ArrowRight /></Link><Link to="/explore" className="action"><Compass /><div><b>Explore marketplace</b><small>Discover community content</small></div><ArrowRight /></Link></div>
          <div className="panel"><h2>Recent activity</h2><div className="activity"><CheckCircle /><div><b>Profile created</b><small>Welcome to Pehchaan</small></div></div><div className="activity"><Heart /><div><b>{favorites.length} saved items</b><small>Stored locally in this demo</small></div></div></div>
        </div>
      </div>
    </section>
  );
}

function Create() {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ title: "", category: "Programming", description: "" });

  const submit = e => { e.preventDefault(); setDone(true); };

  if (done) return <section className="section center"><div className="success"><CheckCircle size={58} /><h1>Content published!</h1><p>This portfolio demo shows a successful publishing state.</p><Link to="/explore" className="btn">View explore</Link></div></section>;

  return (
    <section className="section">
      <div className="container form-page">
        <span className="label">CREATE</span><h1>Publish new content</h1><p>Share something useful with the Pehchaan community.</p>
        <form className="form-card" onSubmit={submit}>
          <label>Title<input required value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="e.g. JavaScript Interview Notes" /></label>
          <label>Category<select value={form.category} onChange={e => setForm({...form, category: e.target.value})}><option>Programming</option><option>Education</option><option>Career</option><option>Design</option></select></label>
          <label>Description<textarea required rows="5" value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Describe your content..." /></label>
          <label>Price in credits<input type="number" min="0" defaultValue="0" /></label>
          <button className="btn" type="submit"><Upload size={17} /> Publish content</button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return <footer><div className="container footer-inner"><div><b className="brand">Pehchaan</b><p>A beginner-friendly digital content space.</p></div><div><b>Explore</b><Link to="/explore">Content</Link><Link to="/signup">Join community</Link></div><div><b>Project</b><span>React + Vite</span><span>Local demo data</span></div></div><div className="copyright">© 2026 Pehchaan. Built as a portfolio project.</div></footer>;
}

function filterContent(query) {
  const q = query.trim().toLowerCase();
  if (!q) return CONTENT;
  return CONTENT.filter(x => `${x.title} ${x.category} ${x.author} ${x.description}`.toLowerCase().includes(q));
}

createRoot(document.getElementById("root")).render(
  <HashRouter>
    <App />
  </HashRouter>
);