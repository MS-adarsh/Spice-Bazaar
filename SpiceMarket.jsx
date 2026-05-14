import { useState, useEffect, useRef } from "react";

// ─── MOCK DATABASE ───────────────────────────────────────────────────────────
const INITIAL_SPICES = [
  { id: 1, name: "Kashmiri Saffron", category: "Rare Spices", price: 850, unit: "g", stock: 50, seller: "Aromatic Farms", sellerId: "s1", location: "Jammu & Kashmir", rating: 4.9, reviews: 214, img: "https://images.unsplash.com/photo-1638137072636-f8093e949d48?w=400&q=80", description: "World's finest saffron threads, hand-picked from the valleys of Kashmir. Rich aroma and deep color.", tags: ["premium", "organic"], sold: 1240 },
  { id: 2, name: "Turmeric Powder", category: "Ground Spices", price: 48, unit: "250g", stock: 200, seller: "Kerala Spice Co.", sellerId: "s2", location: "Kerala", rating: 4.7, reviews: 892, img: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&q=80", description: "High-curcumin Lakadong turmeric. Bright golden color and earthy flavor.", tags: ["organic", "bestseller"], sold: 5600 },
  { id: 3, name: "Black Pepper Whole", category: "Whole Spices", price: 120, unit: "200g", stock: 150, seller: "Malabar Spices", sellerId: "s3", location: "Kerala", rating: 4.8, reviews: 567, img: "https://images.unsplash.com/photo-1599909631966-e9fd56464ab3?w=400&q=80", description: "Bold and pungent Malabar black pepper, freshly harvested.", tags: ["bestseller"], sold: 3400 },
  { id: 4, name: "Cardamom Green", category: "Whole Spices", price: 380, unit: "100g", stock: 80, seller: "Idukki Estates", sellerId: "s4", location: "Tamil Nadu", rating: 4.9, reviews: 341, img: "https://images.unsplash.com/photo-1638137072636-f8093e949d48?w=400&q=80", description: "Aromatic green cardamom pods from the hills of Idukki.", tags: ["premium"], sold: 1800 },
  { id: 5, name: "Cinnamon Sticks Ceylon", category: "Whole Spices", price: 95, unit: "100g", stock: 120, seller: "Aromatic Farms", sellerId: "s1", location: "Karnataka", rating: 4.6, reviews: 423, img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&q=80", description: "True Ceylon cinnamon with sweet, delicate flavor.", tags: ["organic"], sold: 2100 },
  { id: 6, name: "Red Chilli Powder", category: "Ground Spices", price: 65, unit: "250g", stock: 300, seller: "Guntur Farms", sellerId: "s5", location: "Andhra Pradesh", rating: 4.5, reviews: 1203, img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80", description: "Extra hot Guntur chilli powder for that fiery kick.", tags: ["bestseller", "hot"], sold: 7800 },
  { id: 7, name: "Star Anise", category: "Whole Spices", price: 180, unit: "100g", stock: 90, seller: "Spice Route", sellerId: "s6", location: "Tamil Nadu", rating: 4.7, reviews: 289, img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80", description: "Premium whole star anise with intense licorice aroma.", tags: ["premium"], sold: 950 },
  { id: 8, name: "Cloves Whole", category: "Whole Spices", price: 210, unit: "100g", stock: 110, seller: "Malabar Spices", sellerId: "s3", location: "Kerala", rating: 4.8, reviews: 445, img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400&q=80", description: "Strong and aromatic whole cloves packed with essential oils.", tags: ["organic"], sold: 2300 },
  { id: 9, name: "Garam Masala Blend", category: "Blends", price: 85, unit: "200g", stock: 250, seller: "Old Delhi Masala", sellerId: "s7", location: "Delhi", rating: 4.9, reviews: 2100, img: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400&q=80", description: "Traditional north Indian blend with 12 hand-ground spices.", tags: ["bestseller", "blend"], sold: 12000 },
  { id: 10, name: "Cumin Seeds", category: "Whole Spices", price: 55, unit: "200g", stock: 400, seller: "Rajasthan Farms", sellerId: "s8", location: "Rajasthan", rating: 4.6, reviews: 780, img: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&q=80", description: "Earthy and nutty cumin seeds from the Rajasthan desert.", tags: ["organic", "bestseller"], sold: 6700 },
  { id: 11, name: "Fenugreek Seeds", category: "Whole Spices", price: 40, unit: "200g", stock: 180, seller: "Gujarat Spices", sellerId: "s9", location: "Gujarat", rating: 4.4, reviews: 356, img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80", description: "Slightly bitter fenugreek seeds, perfect for curries and pickling.", tags: ["organic"], sold: 1500 },
  { id: 12, name: "Coriander Seeds", category: "Whole Spices", price: 38, unit: "200g", stock: 220, seller: "Rajasthan Farms", sellerId: "s8", location: "Rajasthan", rating: 4.5, reviews: 612, img: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&q=80", description: "Citrusy whole coriander seeds for tempering and grinding.", tags: ["organic"], sold: 3200 },
];

const CATEGORIES = ["All", "Whole Spices", "Ground Spices", "Blends", "Rare Spices"];
const SELLERS = {
  s1: { name: "Aromatic Farms", verified: true, rating: 4.8, totalSales: 3340, since: "2019" },
  s2: { name: "Kerala Spice Co.", verified: true, rating: 4.7, totalSales: 5600, since: "2018" },
  s3: { name: "Malabar Spices", verified: true, rating: 4.8, totalSales: 5700, since: "2017" },
};

// ─── STYLES ─────────────────────────────────────────────────────────────────
const G = {
  bg: "#0a0f0a",
  surface: "#111811",
  card: "#161e16",
  border: "#1e2e1e",
  green: "#22c55e",
  greenDark: "#16a34a",
  greenLight: "#4ade80",
  yellow: "#facc15",
  yellowDark: "#ca8a04",
  white: "#f0faf0",
  muted: "#6b8f6b",
  accent: "#bbf7d0",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body, #root { background: ${G.bg}; color: ${G.white}; font-family: 'DM Sans', sans-serif; min-height: 100vh; }
  ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: ${G.surface}; } ::-webkit-scrollbar-thumb { background: ${G.greenDark}; border-radius: 4px; }
  input, textarea, select { background: ${G.surface}; border: 1px solid ${G.border}; color: ${G.white}; font-family: 'DM Sans', sans-serif; border-radius: 8px; padding: 10px 14px; outline: none; width: 100%; font-size: 14px; transition: border-color 0.2s; }
  input:focus, textarea:focus, select:focus { border-color: ${G.green}; }
  select option { background: ${G.surface}; }
  button { cursor: pointer; font-family: 'DM Sans', sans-serif; border: none; outline: none; transition: all 0.2s; }
  .tag { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
  .tag-green { background: #052e16; color: ${G.greenLight}; }
  .tag-yellow { background: #451a03; color: ${G.yellow}; }
  .tag-muted { background: #1a2e1a; color: ${G.muted}; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes spin { to { transform: rotate(360deg); } }
  .fade-up { animation: fadeUp 0.4s ease forwards; }
  .spin { animation: spin 1s linear infinite; }
  .toast { position: fixed; bottom: 24px; right: 24px; background: ${G.green}; color: #052e16; padding: 12px 20px; border-radius: 10px; font-weight: 600; font-size: 14px; z-index: 9999; animation: fadeUp 0.3s ease; box-shadow: 0 8px 32px rgba(34,197,94,0.4); }
`;

// ─── HELPERS ────────────────────────────────────────────────────────────────
const Star = ({ n = 5, val }) => [...Array(5)].map((_, i) => (
  <span key={i} style={{ color: i < Math.round(val) ? G.yellow : G.border, fontSize: 13 }}>★</span>
));

const Rupee = ({ amt }) => <span>₹{Number(amt).toLocaleString("en-IN")}</span>;

const Badge = ({ text, type = "muted" }) => <span className={`tag tag-${type}`}>{text}</span>;

function useToast() {
  const [msg, setMsg] = useState(null);
  const show = (m) => { setMsg(m); setTimeout(() => setMsg(null), 2500); };
  return [msg, show];
}

// ─── NAV ────────────────────────────────────────────────────────────────────
function Nav({ page, setPage, cart, user, setUser }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav style={{ background: G.surface, borderBottom: `1px solid ${G.border}`, position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(12px)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", gap: 16, height: 60 }}>
        <div onClick={() => setPage("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 32, height: 32, background: `linear-gradient(135deg, ${G.green}, ${G.yellow})`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌿</div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 20, color: G.white }}>Spice<span style={{ color: G.green }}>Bazaar</span></span>
        </div>

        <div style={{ flex: 1, maxWidth: 480, position: "relative" }}>
          <input placeholder="Search spices, blends, herbs..." style={{ paddingLeft: 40, height: 38 }} />
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: G.muted }}>🔍</span>
        </div>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          <Btn ghost sm onClick={() => setPage("listings")}>Browse</Btn>
          <Btn ghost sm onClick={() => setPage("sell")}>Sell</Btn>
          <div onClick={() => setPage("cart")} style={{ position: "relative", cursor: "pointer", padding: "6px 12px", borderRadius: 8, background: G.card, border: `1px solid ${G.border}`, display: "flex", alignItems: "center", gap: 6, fontSize: 14 }}>
            🛒 Cart {cart.length > 0 && <span style={{ background: G.green, color: "#052e16", borderRadius: "50%", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, position: "absolute", top: -6, right: -6 }}>{cart.length}</span>}
          </div>
          {user ? (
            <div onClick={() => setPage("dashboard")} style={{ cursor: "pointer", width: 36, height: 36, borderRadius: "50%", background: G.greenDark, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, color: G.white }}>
              {user.name[0]}
            </div>
          ) : (
            <Btn primary sm onClick={() => setPage("auth")}>Login</Btn>
          )}
        </div>
      </div>
    </nav>
  );
}

// ─── BUTTON ─────────────────────────────────────────────────────────────────
function Btn({ children, onClick, primary, ghost, danger, sm, full, disabled, style: extra = {} }) {
  const base = {
    padding: sm ? "7px 16px" : "11px 22px",
    borderRadius: 9,
    fontWeight: 600,
    fontSize: sm ? 13 : 15,
    width: full ? "100%" : "auto",
    opacity: disabled ? 0.5 : 1,
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "all 0.18s",
    ...(primary ? { background: G.green, color: "#052e16" } :
       ghost ? { background: "transparent", border: `1px solid ${G.border}`, color: G.white } :
       danger ? { background: "#7f1d1d", color: "#fca5a5" } :
       { background: G.card, border: `1px solid ${G.border}`, color: G.white }),
    ...extra,
  };
  return <button style={base} onClick={disabled ? undefined : onClick}>{children}</button>;
}

// ─── SPICE CARD ──────────────────────────────────────────────────────────────
function SpiceCard({ spice, onAdd, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onClick(spice)}
      style={{ background: G.card, border: `1px solid ${hover ? G.green + "60" : G.border}`, borderRadius: 14, overflow: "hidden", cursor: "pointer", transition: "all 0.2s", transform: hover ? "translateY(-2px)" : "none", boxShadow: hover ? `0 8px 32px rgba(34,197,94,0.15)` : "none" }}
    >
      <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
        <img src={spice.img} alt={spice.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s", transform: hover ? "scale(1.06)" : "scale(1)" }} onError={e => { e.target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"; }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)" }} />
        <div style={{ position: "absolute", top: 10, left: 10, display: "flex", gap: 4, flexWrap: "wrap" }}>
          {spice.tags.includes("bestseller") && <Badge text="🔥 Hot" type="yellow" />}
          {spice.tags.includes("organic") && <Badge text="🌿 Organic" type="green" />}
          {spice.tags.includes("premium") && <Badge text="✨ Premium" type="yellow" />}
        </div>
        <div style={{ position: "absolute", bottom: 8, right: 10, fontSize: 11, color: G.accent, background: "rgba(0,0,0,0.5)", padding: "2px 8px", borderRadius: 20 }}>
          {spice.sold.toLocaleString()} sold
        </div>
      </div>
      <div style={{ padding: "14px 16px" }}>
        <p style={{ fontSize: 12, color: G.muted, marginBottom: 2 }}>{spice.category}</p>
        <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: G.white, marginBottom: 4, lineHeight: 1.3 }}>{spice.name}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
          <Star val={spice.rating} />
          <span style={{ fontSize: 12, color: G.muted }}>({spice.reviews})</span>
        </div>
        <p style={{ fontSize: 12, color: G.muted, marginBottom: 10, lineHeight: 1.5 }}>{spice.description.slice(0, 60)}...</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 20, color: G.green }}>₹{spice.price}</span>
            <span style={{ fontSize: 12, color: G.muted }}>/{spice.unit}</span>
          </div>
          <button
            onClick={e => { e.stopPropagation(); onAdd(spice); }}
            style={{ background: G.green, color: "#052e16", border: "none", borderRadius: 8, padding: "7px 14px", fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "all 0.2s" }}
          >Add +</button>
        </div>
        <p style={{ fontSize: 11, color: G.muted, marginTop: 8 }}>📍 {spice.location} · by {spice.seller}</p>
      </div>
    </div>
  );
}

// ─── HOME ────────────────────────────────────────────────────────────────────
function Home({ setPage, spices, onAdd, onView }) {
  const featured = spices.filter(s => s.tags.includes("bestseller")).slice(0, 4);
  const premium = spices.filter(s => s.tags.includes("premium"));

  return (
    <div>
      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg, ${G.surface} 0%, #0a1a0a 50%, #051405 100%)`, padding: "80px 20px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 50%, rgba(34,197,94,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(250,204,21,0.06) 0%, transparent 40%)" }} />
        <div style={{ maxWidth: 720, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "inline-block", background: "#052e16", border: `1px solid ${G.green}30`, borderRadius: 20, padding: "4px 16px", fontSize: 13, color: G.greenLight, marginBottom: 20 }}>🌶️ India's #1 Spice Marketplace</div>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 56, lineHeight: 1.1, marginBottom: 20, color: G.white }}>
            Source the Finest<br /><span style={{ color: G.green }}>Spices</span> Directly
          </h1>
          <p style={{ color: G.muted, fontSize: 18, maxWidth: 500, margin: "0 auto 32px", lineHeight: 1.7 }}>
            Connect with verified spice farmers and traders across India. Fresh, authentic, and straight to your kitchen.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Btn primary onClick={() => setPage("listings")} style={{ fontSize: 16, padding: "13px 32px" }}>Shop Now 🛒</Btn>
            <Btn ghost onClick={() => setPage("sell")} style={{ fontSize: 16, padding: "13px 32px" }}>Start Selling →</Btn>
          </div>
          <div style={{ display: "flex", gap: 32, justifyContent: "center", marginTop: 48 }}>
            {[["500+", "Sellers"], ["10K+", "Buyers"], ["1200+", "Products"], ["4.8★", "Rating"]].map(([n, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 24, color: G.green }}>{n}</div>
                <div style={{ fontSize: 12, color: G.muted }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 20px 0" }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 24, marginBottom: 20 }}>Shop by Category</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 12 }}>
          {[["🌿", "Whole Spices"], ["🫙", "Ground Spices"], ["🎨", "Blends"], ["💎", "Rare Spices"], ["🧄", "Seeds"], ["🌺", "Floral"]].map(([emoji, cat]) => (
            <div key={cat} onClick={() => setPage("listings")} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: "18px 12px", textAlign: "center", cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = G.green + "80"; e.currentTarget.style.background = "#1a2e1a"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = G.border; e.currentTarget.style.background = G.card; }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{emoji}</div>
              <div style={{ fontSize: 13, fontWeight: 500, color: G.white }}>{cat}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bestsellers */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 24 }}>🔥 Bestsellers</h2>
          <Btn ghost sm onClick={() => setPage("listings")}>View All →</Btn>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 18 }}>
          {featured.map(s => <SpiceCard key={s.id} spice={s} onAdd={onAdd} onClick={onView} />)}
        </div>
      </div>

      {/* Banner */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px 40px" }}>
        <div style={{ background: `linear-gradient(135deg, #052e16, #14532d)`, borderRadius: 18, padding: "40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20, border: `1px solid ${G.green}30` }}>
          <div>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 28, color: G.white, marginBottom: 8 }}>Sell your spices on SpiceBazaar</h3>
            <p style={{ color: G.accent, maxWidth: 400, lineHeight: 1.6 }}>Join 500+ verified sellers and reach thousands of buyers across India. Free listing, zero hidden charges.</p>
          </div>
          <Btn primary onClick={() => setPage("sell")} style={{ padding: "14px 32px", fontSize: 16 }}>Start Selling Free →</Btn>
        </div>
      </div>
    </div>
  );
}

// ─── LISTINGS ────────────────────────────────────────────────────────────────
function Listings({ spices, onAdd, onView }) {
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("popular");
  const [search, setSearch] = useState("");

  let filtered = spices.filter(s =>
    (cat === "All" || s.category === cat) &&
    (s.name.toLowerCase().includes(search.toLowerCase()) || s.category.toLowerCase().includes(search.toLowerCase()))
  );
  if (sort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else filtered = [...filtered].sort((a, b) => b.sold - a.sold);

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "30px 20px" }}>
      <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 32, marginBottom: 24 }}>All Spices</h1>
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
        <input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 220, height: 38 }} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{ padding: "7px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, border: `1px solid ${cat === c ? G.green : G.border}`, background: cat === c ? "#052e16" : G.card, color: cat === c ? G.green : G.muted, cursor: "pointer", transition: "all 0.2s" }}>{c}</button>
          ))}
        </div>
        <select value={sort} onChange={e => setSort(e.target.value)} style={{ width: 160, height: 38 }}>
          <option value="popular">Most Popular</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
      <p style={{ color: G.muted, fontSize: 14, marginBottom: 20 }}>{filtered.length} spices found</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 18 }}>
        {filtered.map(s => <SpiceCard key={s.id} spice={s} onAdd={onAdd} onClick={onView} />)}
      </div>
    </div>
  );
}

// ─── PRODUCT DETAIL ──────────────────────────────────────────────────────────
function ProductDetail({ spice, onAdd, onBack }) {
  const [qty, setQty] = useState(1);
  const [aiReview, setAiReview] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  const getAIPairing = async () => {
    setLoadingAI(true);
    setAiReview("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 200,
          messages: [{ role: "user", content: `Give 3 quick culinary uses and best food pairings for ${spice.name}. Be concise and helpful. Format as a short paragraph.` }],
        }),
      });
      const d = await res.json();
      setAiReview(d.content?.[0]?.text || "");
    } catch { setAiReview("Could not load AI suggestions at this time."); }
    setLoadingAI(false);
  };

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "30px 20px" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: G.muted, fontSize: 14, cursor: "pointer", marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}>← Back to listings</button>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
        <div>
          <img src={spice.img} alt={spice.name} style={{ width: "100%", height: 380, objectFit: "cover", borderRadius: 16, border: `1px solid ${G.border}` }} onError={e => { e.target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"; }} />
        </div>
        <div>
          <p style={{ color: G.muted, fontSize: 13, marginBottom: 8 }}>{spice.category}</p>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 32, color: G.white, marginBottom: 12 }}>{spice.name}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <Star val={spice.rating} />
            <span style={{ color: G.yellow, fontWeight: 700 }}>{spice.rating}</span>
            <span style={{ color: G.muted, fontSize: 13 }}>({spice.reviews} reviews)</span>
          </div>
          <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
            {spice.tags.map(t => <Badge key={t} text={t} type={t === "bestseller" || t === "premium" ? "yellow" : "green"} />)}
          </div>
          <div style={{ background: G.surface, borderRadius: 12, padding: 16, marginBottom: 20, border: `1px solid ${G.border}` }}>
            <div style={{ display: "flex", gap: 6, alignItems: "baseline", marginBottom: 4 }}>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 36, color: G.green }}>₹{spice.price}</span>
              <span style={{ color: G.muted }}>per {spice.unit}</span>
            </div>
            <p style={{ color: G.muted, fontSize: 13 }}>📦 {spice.stock} units in stock · 📍 {spice.location}</p>
          </div>
          <p style={{ color: G.muted, lineHeight: 1.7, marginBottom: 24, fontSize: 15 }}>{spice.description}</p>

          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 0, border: `1px solid ${G.border}`, borderRadius: 9, overflow: "hidden" }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ background: G.card, color: G.white, width: 36, height: 40, fontSize: 18, border: "none", cursor: "pointer" }}>−</button>
              <span style={{ width: 44, textAlign: "center", fontWeight: 700 }}>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} style={{ background: G.card, color: G.white, width: 36, height: 40, fontSize: 18, border: "none", cursor: "pointer" }}>+</button>
            </div>
            <Btn primary full onClick={() => onAdd(spice, qty)} style={{ flex: 1 }}>Add to Cart — ₹{spice.price * qty}</Btn>
          </div>

          <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <p style={{ fontWeight: 600, fontSize: 15 }}>🤖 AI Culinary Suggestions</p>
              <Btn ghost sm onClick={getAIPairing} disabled={loadingAI}>{loadingAI ? "Loading..." : "Get Suggestions"}</Btn>
            </div>
            {aiReview ? <p style={{ color: G.muted, fontSize: 14, lineHeight: 1.7 }}>{aiReview}</p> : <p style={{ color: G.muted, fontSize: 13 }}>Click to get AI-powered pairing and usage suggestions for this spice.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SELL PAGE ───────────────────────────────────────────────────────────────
function Sell({ spices, setSpices, user, setPage, showToast }) {
  const [form, setForm] = useState({ name: "", category: "Whole Spices", price: "", unit: "100g", stock: "", description: "", location: "", tags: [] });
  const [imgPreview, setImgPreview] = useState(null);
  const [imgBase64, setImgBase64] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef();

  const handleImg = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImgPreview(url);
    const reader = new FileReader();
    reader.onload = ev => setImgBase64(ev.target.result);
    reader.readAsDataURL(file);
  };

  const toggleTag = (tag) => setForm(f => ({ ...f, tags: f.tags.includes(tag) ? f.tags.filter(t => t !== tag) : [...f.tags, tag] }));

  const submit = async () => {
    if (!form.name || !form.price || !form.stock) { showToast("⚠️ Please fill all required fields"); return; }
    if (!user) { setPage("auth"); return; }
    setSubmitting(true);
    const newSpice = {
      id: Date.now(), ...form, price: Number(form.price), stock: Number(form.stock),
      seller: user.name, sellerId: user.id, rating: 0, reviews: 0,
      img: imgPreview || "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&q=80",
      sold: 0,
    };
    await new Promise(r => setTimeout(r, 800));
    setSpices(s => [newSpice, ...s]);
    showToast("✅ Spice listed successfully!");
    setPage("listings");
    setSubmitting(false);
  };

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "40px 20px" }}>
      <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 32, marginBottom: 8 }}>List Your Spice</h1>
      <p style={{ color: G.muted, marginBottom: 32 }}>Fill in the details below to list your spice on SpiceBazaar.</p>

      <div style={{ display: "grid", gap: 20 }}>
        {/* Image Upload */}
        <div>
          <label style={{ fontSize: 13, color: G.muted, display: "block", marginBottom: 8 }}>Product Image</label>
          <div
            onClick={() => fileRef.current.click()}
            style={{ border: `2px dashed ${imgPreview ? G.green : G.border}`, borderRadius: 14, height: 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", overflow: "hidden", position: "relative", background: G.card, transition: "border-color 0.2s" }}
          >
            {imgPreview ? (
              <img src={imgPreview} alt="preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <>
                <div style={{ fontSize: 40, marginBottom: 12 }}>📸</div>
                <p style={{ color: G.muted, fontSize: 14 }}>Click to upload spice image</p>
                <p style={{ color: G.muted, fontSize: 12 }}>JPG, PNG up to 5MB</p>
              </>
            )}
          </div>
          <input type="file" ref={fileRef} accept="image/*" style={{ display: "none" }} onChange={handleImg} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, color: G.muted, display: "block", marginBottom: 6 }}>Spice Name *</label>
            <input placeholder="e.g. Kashmiri Saffron" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: 13, color: G.muted, display: "block", marginBottom: 6 }}>Category *</label>
            <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
              {["Whole Spices", "Ground Spices", "Blends", "Rare Spices"].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, color: G.muted, display: "block", marginBottom: 6 }}>Price (₹) *</label>
            <input type="number" placeholder="0" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: 13, color: G.muted, display: "block", marginBottom: 6 }}>Per Unit</label>
            <select value={form.unit} onChange={e => setForm(f => ({ ...f, unit: e.target.value }))}>
              {["g", "100g", "200g", "250g", "500g", "kg", "piece"].map(u => <option key={u}>{u}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 13, color: G.muted, display: "block", marginBottom: 6 }}>Stock (units) *</label>
            <input type="number" placeholder="0" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} />
          </div>
        </div>

        <div>
          <label style={{ fontSize: 13, color: G.muted, display: "block", marginBottom: 6 }}>Location / Farm</label>
          <input placeholder="e.g. Idukki, Kerala" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} />
        </div>

        <div>
          <label style={{ fontSize: 13, color: G.muted, display: "block", marginBottom: 6 }}>Description</label>
          <textarea rows={4} placeholder="Describe your spice — origin, taste, aroma, uses..." value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} style={{ resize: "vertical" }} />
        </div>

        <div>
          <label style={{ fontSize: 13, color: G.muted, display: "block", marginBottom: 10 }}>Tags</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["organic", "bestseller", "premium", "hot", "blend"].map(tag => (
              <button key={tag} onClick={() => toggleTag(tag)} style={{ padding: "6px 14px", borderRadius: 6, fontSize: 13, fontWeight: 600, border: `1px solid ${form.tags.includes(tag) ? G.green : G.border}`, background: form.tags.includes(tag) ? "#052e16" : G.card, color: form.tags.includes(tag) ? G.green : G.muted, cursor: "pointer", transition: "all 0.2s" }}>
                {tag}
              </button>
            ))}
          </div>
        </div>

        <Btn primary full onClick={submit} disabled={submitting} style={{ marginTop: 8 }}>
          {submitting ? "⏳ Listing..." : "List My Spice →"}
        </Btn>
      </div>
    </div>
  );
}

// ─── CART ────────────────────────────────────────────────────────────────────
function Cart({ cart, setCart, showToast }) {
  const [placed, setPlaced] = useState(false);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const remove = (id) => setCart(c => c.filter(i => i.id !== id));
  const updateQty = (id, delta) => setCart(c => c.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));

  const checkout = async () => {
    await new Promise(r => setTimeout(r, 1000));
    setPlaced(true);
    setCart([]);
    showToast("🎉 Order placed successfully!");
  };

  if (placed) return (
    <div style={{ maxWidth: 600, margin: "80px auto", padding: 40, textAlign: "center" }}>
      <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
      <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 28, color: G.green, marginBottom: 12 }}>Order Placed!</h2>
      <p style={{ color: G.muted }}>Your spices are on their way. You'll receive a confirmation shortly.</p>
    </div>
  );

  if (cart.length === 0) return (
    <div style={{ maxWidth: 600, margin: "80px auto", padding: 40, textAlign: "center" }}>
      <div style={{ fontSize: 64, marginBottom: 20 }}>🛒</div>
      <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 24, marginBottom: 12 }}>Your cart is empty</h2>
      <p style={{ color: G.muted }}>Add some spices to get started!</p>
    </div>
  );

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 20px" }}>
      <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 32, marginBottom: 28 }}>Your Cart ({cart.length})</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, alignItems: "start" }}>
        <div style={{ display: "grid", gap: 12 }}>
          {cart.map(item => (
            <div key={item.id} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, padding: 16, display: "flex", gap: 16, alignItems: "center" }}>
              <img src={item.img} alt={item.name} style={{ width: 72, height: 72, borderRadius: 10, objectFit: "cover" }} onError={e => { e.target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200"; }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{item.name}</p>
                <p style={{ color: G.muted, fontSize: 13 }}>₹{item.price}/{item.unit}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button onClick={() => updateQty(item.id, -1)} style={{ width: 28, height: 28, borderRadius: 6, background: G.surface, border: `1px solid ${G.border}`, color: G.white, cursor: "pointer" }}>−</button>
                <span style={{ fontWeight: 700, minWidth: 24, textAlign: "center" }}>{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)} style={{ width: 28, height: 28, borderRadius: 6, background: G.surface, border: `1px solid ${G.border}`, color: G.white, cursor: "pointer" }}>+</button>
              </div>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: G.green, minWidth: 70, textAlign: "right" }}>₹{item.price * item.qty}</span>
              <button onClick={() => remove(item.id)} style={{ background: "none", border: "none", color: G.muted, cursor: "pointer", fontSize: 18, padding: "0 4px" }}>✕</button>
            </div>
          ))}
        </div>
        <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 16, padding: 24, position: "sticky", top: 80 }}>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Order Summary</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: G.muted, fontSize: 14 }}><span>Subtotal</span><span>₹{total.toLocaleString("en-IN")}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", color: G.muted, fontSize: 14 }}><span>Delivery</span><span style={{ color: G.green }}>FREE</span></div>
            <div style={{ borderTop: `1px solid ${G.border}`, paddingTop: 12, display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 18 }}><span>Total</span><span style={{ color: G.green }}>₹{total.toLocaleString("en-IN")}</span></div>
          </div>
          <Btn primary full onClick={checkout} style={{ marginBottom: 12 }}>Place Order →</Btn>
          <p style={{ color: G.muted, fontSize: 11, textAlign: "center" }}>🔒 Secure checkout · Free returns</p>
        </div>
      </div>
    </div>
  );
}

// ─── AUTH ────────────────────────────────────────────────────────────────────
function Auth({ setUser, setPage }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "buyer" });

  const submit = () => {
    if (!form.email) return;
    setUser({ id: "u_" + Date.now(), name: form.name || form.email.split("@")[0], email: form.email, role: form.role });
    setPage("home");
  };

  return (
    <div style={{ maxWidth: 440, margin: "60px auto", padding: "0 20px" }}>
      <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 18, padding: 36 }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🌿</div>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 26 }}>{mode === "login" ? "Welcome Back" : "Join SpiceBazaar"}</h2>
        </div>
        <div style={{ display: "flex", background: G.surface, borderRadius: 10, padding: 4, marginBottom: 24 }}>
          {["login", "signup"].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{ flex: 1, padding: "8px", borderRadius: 7, border: "none", fontWeight: 600, fontSize: 14, background: mode === m ? G.green : "transparent", color: mode === m ? "#052e16" : G.muted, cursor: "pointer", transition: "all 0.2s" }}>
              {m === "login" ? "Login" : "Sign Up"}
            </button>
          ))}
        </div>
        <div style={{ display: "grid", gap: 14 }}>
          {mode === "signup" && <input placeholder="Full Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />}
          <input type="email" placeholder="Email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
          <input type="password" placeholder="Password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
          {mode === "signup" && (
            <div>
              <label style={{ fontSize: 13, color: G.muted, display: "block", marginBottom: 8 }}>I am a...</label>
              <div style={{ display: "flex", gap: 10 }}>
                {["buyer", "seller"].map(r => (
                  <button key={r} onClick={() => setForm(f => ({ ...f, role: r }))} style={{ flex: 1, padding: "10px", borderRadius: 8, border: `1px solid ${form.role === r ? G.green : G.border}`, background: form.role === r ? "#052e16" : G.card, color: form.role === r ? G.green : G.muted, fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}>
                    {r === "buyer" ? "🛒 Buyer" : "🌾 Seller"}
                  </button>
                ))}
              </div>
            </div>
          )}
          <Btn primary full onClick={submit} style={{ marginTop: 4 }}>
            {mode === "login" ? "Login →" : "Create Account →"}
          </Btn>
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────
function Dashboard({ user, spices, setPage }) {
  const mySpices = spices.filter(s => s.sellerId === user?.id);
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 20px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: G.greenDark, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22 }}>
          {user?.name?.[0] || "U"}
        </div>
        <div>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 26 }}>Hey, {user?.name}! 👋</h1>
          <p style={{ color: G.muted, fontSize: 14 }}>{user?.role === "seller" ? "Seller Dashboard" : "My Account"} · {user?.email}</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
        {[["My Listings", mySpices.length, "🌿"], ["Orders", "12", "📦"], ["Revenue", "₹48,200", "💰"]].map(([label, val, icon]) => (
          <div key={label} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, padding: 20 }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 28, color: G.green, marginBottom: 4 }}>{val}</div>
            <div style={{ color: G.muted, fontSize: 13 }}>{label}</div>
          </div>
        ))}
      </div>

      {mySpices.length > 0 ? (
        <>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 16 }}>My Listings</h2>
          <div style={{ display: "grid", gap: 12 }}>
            {mySpices.map(s => (
              <div key={s.id} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: 16, display: "flex", gap: 16, alignItems: "center" }}>
                <img src={s.img} style={{ width: 56, height: 56, borderRadius: 8, objectFit: "cover" }} onError={e => { e.target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100"; }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600 }}>{s.name}</p>
                  <p style={{ color: G.muted, fontSize: 13 }}>{s.category}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: G.green }}>₹{s.price}/{s.unit}</p>
                  <p style={{ color: G.muted, fontSize: 12 }}>{s.stock} in stock</p>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 16, padding: 40, textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🌾</div>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 8 }}>No listings yet</h3>
          <p style={{ color: G.muted, marginBottom: 20 }}>Start selling your spices on SpiceBazaar</p>
          <Btn primary onClick={() => setPage("sell")}>List a Spice →</Btn>
        </div>
      )}
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [spices, setSpices] = useState(INITIAL_SPICES);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [selectedSpice, setSelectedSpice] = useState(null);
  const [toast, showToast] = useToast();

  const addToCart = (spice, qty = 1) => {
    setCart(c => {
      const existing = c.find(i => i.id === spice.id);
      if (existing) return c.map(i => i.id === spice.id ? { ...i, qty: i.qty + qty } : i);
      return [...c, { ...spice, qty }];
    });
    showToast(`✅ ${spice.name} added to cart`);
  };

  const viewSpice = (spice) => { setSelectedSpice(spice); setPage("product"); };

  const renderPage = () => {
    switch (page) {
      case "home": return <Home setPage={setPage} spices={spices} onAdd={addToCart} onView={viewSpice} />;
      case "listings": return <Listings spices={spices} onAdd={addToCart} onView={viewSpice} />;
      case "product": return selectedSpice ? <ProductDetail spice={selectedSpice} onAdd={addToCart} onBack={() => setPage("listings")} /> : null;
      case "sell": return <Sell spices={spices} setSpices={setSpices} user={user} setPage={setPage} showToast={showToast} />;
      case "cart": return <Cart cart={cart} setCart={setCart} showToast={showToast} />;
      case "auth": return <Auth setUser={setUser} setPage={setPage} />;
      case "dashboard": return user ? <Dashboard user={user} spices={spices} setPage={setPage} /> : <Auth setUser={setUser} setPage={setPage} />;
      default: return null;
    }
  };

  return (
    <>
      <style>{css}</style>
      <Nav page={page} setPage={setPage} cart={cart} user={user} setUser={setUser} />
      <div className="fade-up" key={page}>{renderPage()}</div>
      {/* Footer */}
      <footer style={{ borderTop: `1px solid ${G.border}`, background: G.surface, marginTop: 60, padding: "40px 20px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
          <div>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 20, marginBottom: 8, color: G.white }}>Spice<span style={{ color: G.green }}>Bazaar</span></div>
            <p style={{ color: G.muted, fontSize: 13, maxWidth: 260, lineHeight: 1.7 }}>India's trusted marketplace for authentic spices, connecting farmers to foodies.</p>
          </div>
          {[["Explore", ["All Spices", "New Arrivals", "Bestsellers", "Premium"]], ["Sellers", ["Start Selling", "Seller Dashboard", "Pricing", "Support"]], ["Company", ["About Us", "Blog", "Careers", "Contact"]]].map(([title, links]) => (
            <div key={title}>
              <p style={{ fontWeight: 700, fontSize: 14, marginBottom: 12, color: G.white }}>{title}</p>
              {links.map(l => <p key={l} style={{ color: G.muted, fontSize: 13, marginBottom: 8, cursor: "pointer" }}>{l}</p>)}
            </div>
          ))}
        </div>
        <div style={{ maxWidth: 1280, margin: "24px auto 0", paddingTop: 20, borderTop: `1px solid ${G.border}`, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <p style={{ color: G.muted, fontSize: 12 }}>© 2025 SpiceBazaar. All rights reserved.</p>
          <p style={{ color: G.muted, fontSize: 12 }}>Made with 🌿 in India</p>
        </div>
      </footer>
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
