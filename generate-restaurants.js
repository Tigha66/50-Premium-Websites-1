const fs = require('fs');
const path = require('path');

// Restaurant data
const restaurants = [
  // Manchester (10)
  { name: "Shanghai Restaurant", address: "8 Faulkner Street, M1 4EE", city: "Manchester", cuisine: "Chinese", phone: "0161 236 2888", slug: "shanghai-restaurant-manchester" },
  { name: "The Curry Hut", address: "142 Wilmslow Road, M14 5AH", city: "Manchester", cuisine: "Indian", phone: "0161 224 7799", slug: "curry-hut-manchester" },
  { name: "Golden Dragon Takeaway", address: "78 Oxford Road, M1 5NH", city: "Manchester", cuisine: "Chinese", phone: "0161 273 6655", slug: "golden-dragon-manchester" },
  { name: "Pizza Palace", address: "234 Deansgate, M3 4BQ", city: "Manchester", cuisine: "Italian", phone: "0161 832 1122", slug: "pizza-palace-manchester" },
  { name: "Tandoori Grill", address: "56 Curry Mile, M14 6NA", city: "Manchester", cuisine: "Indian", phone: "0161 225 9988", slug: "tandoori-grill-manchester" },
  { name: "Fish & Chips Express", address: "89 Market Street, M1 1PW", city: "Manchester", cuisine: "British", phone: "0161 237 4433", slug: "fish-chips-express-manchester" },
  { name: "Kebab Kingdom", address: "167 Portland Street, M1 6DJ", city: "Manchester", cuisine: "Mediterranean", phone: "0161 228 5566", slug: "kebab-kingdom-manchester" },
  { name: "Chicken Inn", address: "45 Piccadilly, M1 2AP", city: "Manchester", cuisine: "American", phone: "0161 234 7788", slug: "chicken-inn-manchester" },
  { name: "Thai Orchid", address: "123 King Street, M2 4WU", city: "Manchester", cuisine: "Thai", phone: "0161 839 2211", slug: "thai-orchid-manchester" },
  { name: "Bengal Spice", address: "201 Stockport Road, M13 0PG", city: "Manchester", cuisine: "Indian", phone: "0161 271 3344", slug: "bengal-spice-manchester" },

  // Birmingham (10)
  { name: "Lahore Karahi", address: "348 Stratford Road, B11 4AE", city: "Birmingham", cuisine: "Pakistani", phone: "0121 772 5566", slug: "lahore-karahi-birmingham" },
  { name: "Golden Wok", address: "67 High Street, B4 7SL", city: "Birmingham", cuisine: "Chinese", phone: "0121 236 8899", slug: "golden-wok-birmingham" },
  { name: "Pizza House", address: "189 Broad Street, B15 1AY", city: "Birmingham", cuisine: "Italian", phone: "0121 643 2233", slug: "pizza-house-birmingham" },
  { name: "The Chip Shop", address: "45 Bull Ring, B5 4BU", city: "Birmingham", cuisine: "British", phone: "0121 632 1100", slug: "chip-shop-birmingham" },
  { name: "Spice Village", address: "278 Ladypool Road, B12 8JU", city: "Birmingham", cuisine: "Indian", phone: "0121 449 7788", slug: "spice-village-birmingham" },
  { name: "Istanbul Kebab", address: "92 Corporation Street, B4 6TB", city: "Birmingham", cuisine: "Turkish", phone: "0121 233 4455", slug: "istanbul-kebab-birmingham" },
  { name: "Dragon Palace", address: "156 Hagley Road, B16 9NZ", city: "Birmingham", cuisine: "Chinese", phone: "0121 454 6677", slug: "dragon-palace-birmingham" },
  { name: "Morley's Chicken", address: "234 Soho Road, B21 9LR", city: "Birmingham", cuisine: "American", phone: "0121 554 8899", slug: "morleys-chicken-birmingham" },
  { name: "Taste of India", address: "78 Moseley Road, B12 0DP", city: "Birmingham", cuisine: "Indian", phone: "0121 449 1122", slug: "taste-of-india-birmingham" },
  { name: "Seaside Fish Bar", address: "45 Digbeth, B5 6DY", city: "Birmingham", cuisine: "British", phone: "0121 622 3344", slug: "seaside-fish-bar-birmingham" },

  // London (10)
  { name: "Lucky Star Chinese", address: "145 Whitechapel Road, E1 1DT", city: "London", cuisine: "Chinese", phone: "020 7247 5566", slug: "lucky-star-london" },
  { name: "Brick Lane Curry House", address: "78 Brick Lane, E1 6RL", city: "London", cuisine: "Indian", phone: "020 7377 8899", slug: "brick-lane-curry-london" },
  { name: "Soho Pizza", address: "34 Old Compton Street, W1D 4TF", city: "London", cuisine: "Italian", phone: "020 7437 2233", slug: "soho-pizza-london" },
  { name: "Camden Fish & Chips", address: "89 Camden High Street, NW1 7JE", city: "London", cuisine: "British", phone: "020 7485 1100", slug: "camden-fish-chips-london" },
  { name: "Tandoori Nights", address: "234 Edgware Road, W2 1DH", city: "London", cuisine: "Indian", phone: "020 7723 7788", slug: "tandoori-nights-london" },
  { name: "Kebab Express", address: "56 King's Cross Road, WC1X 9LW", city: "London", cuisine: "Mediterranean", phone: "020 7833 4455", slug: "kebab-express-london" },
  { name: "Golden Dragon", address: "167 Gerrard Street, W1D 7JE", city: "London", cuisine: "Chinese", phone: "020 7437 6677", slug: "golden-dragon-london" },
  { name: "Chicken Cottage", address: "278 Brixton Road, SW9 6DE", city: "London", cuisine: "American", phone: "020 7738 8899", slug: "chicken-cottage-london" },
  { name: "Bangkok Street Food", address: "45 Old Street, EC1V 9HX", city: "London", cuisine: "Thai", phone: "020 7253 1122", slug: "bangkok-street-food-london" },
  { name: "Mediterranean Grill", address: "123 Green Lanes, N16 9DR", city: "London", cuisine: "Mediterranean", phone: "020 8800 3344", slug: "mediterranean-grill-london" },

  // Leeds (10)
  { name: "Pakistani Karahi", address: "67 Potternewton Lane, LS7 3LW", city: "Leeds", cuisine: "Pakistani", phone: "0113 266 5566", slug: "pakistani-karahi-leeds" },
  { name: "Golden Palace", address: "234 Meanwood Road, LS6 4HS", city: "Leeds", cuisine: "Indian", phone: "0113 275 8899", slug: "golden-palace-leeds" },
  { name: "Pizza Delight", address: "89 Briggate, LS1 6BR", city: "Leeds", cuisine: "Italian", phone: "0113 245 2233", slug: "pizza-delight-leeds" },
  { name: "The Fish Bar", address: "45 Headingley Lane, LS6 2AS", city: "Leeds", cuisine: "British", phone: "0113 274 1100", slug: "fish-bar-leeds" },
  { name: "Curry Garden", address: "178 Harehills Lane, LS8 5BD", city: "Leeds", cuisine: "Indian", phone: "0113 249 7788", slug: "curry-garden-leeds" },
  { name: "Shish Kebab House", address: "56 Kirkgate, LS2 7DJ", city: "Leeds", cuisine: "Mediterranean", phone: "0113 243 4455", slug: "shish-kebab-house-leeds" },
  { name: "China Garden", address: "123 Otley Road, LS16 5LX", city: "Leeds", cuisine: "Chinese", phone: "0113 267 6677", slug: "china-garden-leeds" },
  { name: "Spicy Chicken", address: "234 Roundhay Road, LS8 4HS", city: "Leeds", cuisine: "American", phone: "0113 266 8899", slug: "spicy-chicken-leeds" },
  { name: "Thai Basil", address: "78 The Calls, LS2 7EY", city: "Leeds", cuisine: "Thai", phone: "0113 244 1122", slug: "thai-basil-leeds" },
  { name: "Bengal Tandoori", address: "167 Beeston Road, LS11 5ND", city: "Leeds", cuisine: "Indian", phone: "0113 270 3344", slug: "bengal-tandoori-leeds" },

  // Glasgow (10)
  { name: "Shish Mahal", address: "56 Sauchiehall Street, G2 3DE", city: "Glasgow", cuisine: "Indian", phone: "0141 332 5566", slug: "shish-mahal-glasgow" },
  { name: "Wok & Go", address: "234 Byres Road, G12 8TD", city: "Glasgow", cuisine: "Chinese", phone: "0141 339 8899", slug: "wok-and-go-glasgow" },
  { name: "Pizza Factory", address: "89 Argyle Street, G2 8BQ", city: "Glasgow", cuisine: "Italian", phone: "0141 248 2233", slug: "pizza-factory-glasgow" },
  { name: "The Chippy", address: "45 Great Western Road, G4 9AB", city: "Glasgow", cuisine: "British", phone: "0141 331 1100", slug: "the-chippy-glasgow" },
  { name: "Taj Mahal", address: "178 Pollokshaws Road, G41 2HG", city: "Glasgow", cuisine: "Indian", phone: "0141 423 7788", slug: "taj-mahal-glasgow" },
  { name: "Kebab King", address: "56 Trongate, G1 5ES", city: "Glasgow", cuisine: "Mediterranean", phone: "0141 552 4455", slug: "kebab-king-glasgow" },
  { name: "Lucky Dragon", address: "123 Hope Street, G2 6LL", city: "Glasgow", cuisine: "Chinese", phone: "0141 221 6677", slug: "lucky-dragon-glasgow" },
  { name: "Chicken Shack", address: "234 Dumbarton Road, G11 6VE", city: "Glasgow", cuisine: "American", phone: "0141 334 8899", slug: "chicken-shack-glasgow" },
  { name: "Thai Garden", address: "78 Ashton Lane, G12 8SJ", city: "Glasgow", cuisine: "Thai", phone: "0141 334 1122", slug: "thai-garden-glasgow" },
  { name: "Curry House", address: "167 Rutherglen Road, G5 0HY", city: "Glasgow", cuisine: "Indian", phone: "0141 429 3344", slug: "curry-house-glasgow" }
];

// Cuisine color schemes
const cuisineColors = {
  "Chinese": { primary: "#c41e3a", secondary: "#ffd700", accent: "#8b0000" },
  "Indian": { primary: "#ff9933", secondary: "#138808", accent: "#000080" },
  "Pakistani": { primary: "#01411C", secondary: "#FFFFFF", accent: "#01411C" },
  "Italian": { primary: "#009246", secondary: "#ce2b37", accent: "#f1f2f1" },
  "British": { primary: "#00247d", secondary: "#cf142b", accent: "#ffffff" },
  "Mediterranean": { primary: "#0077b6", secondary: "#f8961e", accent: "#43aa8b" },
  "American": { primary: "#bf0a30", secondary: "#002868", accent: "#ffffff" },
  "Thai": { primary: "#a51931", secondary: "#f4f5f8", accent: "#2d2a4a" },
  "Turkish": { primary: "#e30a17", secondary: "#ffffff", accent: "#e30a17" }
};

// Generate HTML for each restaurant
function generateRestaurantHTML(restaurant, index) {
  const colors = cuisineColors[restaurant.cuisine] || { primary: "#d4a962", secondary: "#1a1a1f", accent: "#e8793a" };

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${restaurant.name} | ${restaurant.cuisine} Restaurant in ${restaurant.city}</title>
<meta name="description" content="${restaurant.name} - Authentic ${restaurant.cuisine} cuisine in ${restaurant.city}. ${restaurant.address}. Call ${restaurant.phone} to order.">
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<style>
  :root {
    --bg: #09090b;
    --surface: #111114;
    --surface2: #161619;
    --text: #eae7e2;
    --muted: #5a5a5e;
    --border: #1e1e22;
    --primary: ${colors.primary};
    --secondary: ${colors.secondary};
    --accent: ${colors.accent};
    --r: 16px;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Outfit', sans-serif;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
    min-height: 100vh;
  }

  /* Mesh Gradient Background */
  .mesh-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
  }
  .mesh-bg canvas { width: 100%; height: 100%; }

  /* Hero Section */
  .hero {
    position: relative;
    z-index: 1;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 40px 24px;
  }
  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 20px;
    background: rgba(255,255,255,0.05);
    border: 1px solid var(--border);
    border-radius: 100px;
    font-size: 12px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 24px;
    opacity: 0;
    transform: translateY(20px);
  }
  .hero-badge-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--primary);
  }
  .hero-title {
    font-size: clamp(40px, 10vw, 100px);
    font-weight: 800;
    letter-spacing: -0.04em;
    line-height: 1;
    margin-bottom: 16px;
    opacity: 0;
    transform: translateY(30px);
  }
  .hero-title span {
    background: linear-gradient(135deg, var(--primary), var(--accent));
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .hero-cuisine {
    font-size: clamp(20px, 4vw, 32px);
    font-weight: 300;
    color: var(--muted);
    margin-bottom: 32px;
    opacity: 0;
  }
  .hero-info {
    display: flex;
    flex-direction: column;
    gap: 12px;
    opacity: 0;
  }
  .hero-address, .hero-phone {
    font-size: 16px;
    color: var(--muted);
  }
  .hero-phone a {
    color: var(--primary);
    text-decoration: none;
    font-weight: 600;
  }

  /* CTA Button */
  .cta-btn {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    margin-top: 40px;
    padding: 16px 40px;
    background: var(--primary);
    color: #fff;
    font-family: inherit;
    font-size: 16px;
    font-weight: 600;
    border: none;
    border-radius: 100px;
    cursor: pointer;
    text-decoration: none;
    transition: transform 0.3s, box-shadow 0.3s;
    opacity: 0;
  }
  .cta-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
  }

  /* Scroll Hint */
  .scroll-hint {
    position: absolute;
    bottom: 40px;
    font-size: 12px;
    color: var(--muted);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    opacity: 0;
    animation: pulse 2s ease-in-out infinite;
  }
  .scroll-hint::after {
    content: '';
    width: 1px;
    height: 40px;
    background: linear-gradient(to bottom, var(--primary), transparent);
  }
  @keyframes pulse { 0%,100% { opacity: 0.4; } 50% { opacity: 1; } }

  /* Menu Section */
  .menu-section {
    position: relative;
    z-index: 1;
    padding: 100px 24px;
    max-width: 1000px;
    margin: 0 auto;
  }
  .section-tag {
    display: inline-block;
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--primary);
    border: 1px solid rgba(255,255,255,0.1);
    padding: 6px 16px;
    border-radius: 100px;
    margin-bottom: 20px;
  }
  .section-title {
    font-size: clamp(28px, 5vw, 48px);
    font-weight: 700;
    letter-spacing: -0.025em;
    margin-bottom: 48px;
  }

  /* Menu Grid */
  .menu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px;
  }
  .menu-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--r);
    padding: 28px;
    opacity: 0;
    transform: translateY(30px);
    transition: border-color 0.3s, transform 0.3s;
  }
  .menu-card:hover {
    border-color: var(--primary);
    transform: translateY(-4px);
  }
  .menu-card h3 {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  .menu-card p {
    font-size: 14px;
    color: var(--muted);
    line-height: 1.5;
    margin-bottom: 16px;
  }
  .menu-card-price {
    font-size: 18px;
    font-weight: 700;
    color: var(--primary);
  }

  /* About Section */
  .about-section {
    position: relative;
    z-index: 1;
    padding: 100px 24px;
    background: var(--surface);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }
  .about-content {
    max-width: 800px;
    margin: 0 auto;
    text-align: center;
  }
  .about-text {
    font-size: 18px;
    color: var(--muted);
    line-height: 1.8;
    margin-bottom: 32px;
  }

  /* Contact Section */
  .contact-section {
    position: relative;
    z-index: 1;
    padding: 100px 24px;
    max-width: 800px;
    margin: 0 auto;
  }
  .contact-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 32px;
    margin-top: 48px;
  }
  .contact-item {
    text-align: center;
    padding: 32px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--r);
    opacity: 0;
    transform: translateY(20px);
  }
  .contact-icon {
    font-size: 32px;
    margin-bottom: 16px;
  }
  .contact-label {
    font-size: 12px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 8px;
  }
  .contact-value {
    font-size: 16px;
    font-weight: 500;
  }
  .contact-value a {
    color: var(--text);
    text-decoration: none;
  }
  .contact-value a:hover {
    color: var(--primary);
  }

  /* Footer */
  footer {
    position: relative;
    z-index: 1;
    padding: 40px 24px;
    text-align: center;
    border-top: 1px solid var(--border);
    background: var(--bg);
  }
  .footer-brand {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 8px;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .footer-text {
    font-size: 13px;
    color: var(--muted);
  }

  /* Kinetic Marquee */
  .marquee-section {
    position: relative;
    z-index: 1;
    padding: 40px 0;
    overflow: hidden;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    background: var(--surface);
  }
  .marquee-row {
    display: flex;
    white-space: nowrap;
    animation: marquee 20s linear infinite;
  }
  .marquee-item {
    display: inline-flex;
    align-items: center;
    padding: 0 32px;
    font-size: clamp(24px, 5vw, 48px);
    font-weight: 800;
    letter-spacing: -0.02em;
    color: transparent;
    -webkit-text-stroke: 1px rgba(234,231,226,0.15);
  }
  .marquee-item .dot {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--primary);
    margin: 0 24px;
    opacity: 0.5;
  }
  @keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  @media (max-width: 768px) {
    .hero { padding: 60px 20px; }
    .menu-section, .contact-section { padding: 60px 20px; }
  }
</style>
</head>
<body>

<!-- Mesh Gradient Background -->
<div class="mesh-bg">
  <canvas id="meshCanvas"></canvas>
</div>

<!-- Hero Section -->
<section class="hero">
  <div class="hero-badge">
    <span class="hero-badge-dot"></span>
    ${restaurant.cuisine} Cuisine
  </div>
  <h1 class="hero-title"><span>${restaurant.name}</span></h1>
  <p class="hero-cuisine">Authentic ${restaurant.cuisine} in ${restaurant.city}</p>
  <div class="hero-info">
    <p class="hero-address">${restaurant.address}</p>
    <p class="hero-phone">Call to Order: <a href="tel:${restaurant.phone.replace(/\s/g, '')}">${restaurant.phone}</a></p>
  </div>
  <a href="tel:${restaurant.phone.replace(/\s/g, '')}" class="cta-btn">
    Order Now
    <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
  </a>
  <div class="scroll-hint">Explore Menu</div>
</section>

<!-- Marquee -->
<section class="marquee-section">
  <div class="marquee-row">
    <span class="marquee-item">${restaurant.name}<span class="dot"></span></span>
    <span class="marquee-item">${restaurant.cuisine}<span class="dot"></span></span>
    <span class="marquee-item">${restaurant.city}<span class="dot"></span></span>
    <span class="marquee-item">Fresh & Delicious<span class="dot"></span></span>
    <span class="marquee-item">${restaurant.name}<span class="dot"></span></span>
    <span class="marquee-item">${restaurant.cuisine}<span class="dot"></span></span>
    <span class="marquee-item">${restaurant.city}<span class="dot"></span></span>
    <span class="marquee-item">Fresh & Delicious<span class="dot"></span></span>
  </div>
</section>

<!-- Menu Section -->
<section class="menu-section">
  <div class="section-tag">Our Menu</div>
  <h2 class="section-title">Popular Dishes</h2>
  <div class="menu-grid">
    ${generateMenuItems(restaurant.cuisine)}
  </div>
</section>

<!-- About Section -->
<section class="about-section">
  <div class="about-content">
    <div class="section-tag">About Us</div>
    <h2 class="section-title">Welcome to ${restaurant.name}</h2>
    <p class="about-text">We are a family-run ${restaurant.cuisine.toLowerCase()} restaurant located in the heart of ${restaurant.city}. Our chefs bring authentic flavors from traditional recipes passed down through generations. We use only the freshest ingredients to create dishes that will transport your taste buds.</p>
    <p class="about-text">Whether you're dining in or ordering takeaway, we promise an unforgettable culinary experience. Visit us at ${restaurant.address} or call ${restaurant.phone} to place your order.</p>
  </div>
</section>

<!-- Contact Section -->
<section class="contact-section">
  <div style="text-align:center">
    <div class="section-tag">Get in Touch</div>
    <h2 class="section-title">Contact & Location</h2>
  </div>
  <div class="contact-grid">
    <div class="contact-item">
      <div class="contact-icon">📍</div>
      <div class="contact-label">Address</div>
      <div class="contact-value">${restaurant.address}</div>
    </div>
    <div class="contact-item">
      <div class="contact-icon">📞</div>
      <div class="contact-label">Phone</div>
      <div class="contact-value"><a href="tel:${restaurant.phone.replace(/\s/g, '')}">${restaurant.phone}</a></div>
    </div>
    <div class="contact-item">
      <div class="contact-icon">🕐</div>
      <div class="contact-label">Hours</div>
      <div class="contact-value">Mon-Sun: 11am - 11pm</div>
    </div>
  </div>
</section>

<!-- Footer -->
<footer>
  <div class="footer-brand">${restaurant.name}</div>
  <p class="footer-text">${restaurant.cuisine} Restaurant in ${restaurant.city}</p>
</footer>

<script>
(function() {
  gsap.registerPlugin(ScrollTrigger);

  // Mesh Gradient
  var canvas = document.getElementById('meshCanvas');
  var ctx = canvas.getContext('2d');
  var colors = [
    'rgba(${hexToRgb(colors.primary)}, 0.12)',
    'rgba(${hexToRgb(colors.secondary)}, 0.08)',
    'rgba(${hexToRgb(colors.accent)}, 0.1)',
    'rgba(100, 100, 120, 0.08)'
  ];
  var blobs = colors.map(function(c) {
    return { x: Math.random(), y: Math.random(), vx: (Math.random()-0.5)*0.3, vy: (Math.random()-0.5)*0.3, r: 0.3+Math.random()*0.2, color: c };
  });

  function resize() { canvas.width = window.innerWidth*2; canvas.height = window.innerHeight*2; }
  resize(); window.addEventListener('resize', resize);

  function draw() {
    var w = canvas.width, h = canvas.height;
    ctx.fillStyle = '#09090b'; ctx.fillRect(0,0,w,h);
    blobs.forEach(function(b) {
      b.x += b.vx/w; b.y += b.vy/h;
      if (b.x < -0.2 || b.x > 1.2) b.vx *= -1;
      if (b.y < -0.2 || b.y > 1.2) b.vy *= -1;
      var grd = ctx.createRadialGradient(b.x*w, b.y*h, 0, b.x*w, b.y*h, b.r*Math.max(w,h));
      grd.addColorStop(0, b.color); grd.addColorStop(1, 'transparent');
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = grd; ctx.fillRect(0,0,w,h);
      ctx.globalCompositeOperation = 'source-over';
    });
    requestAnimationFrame(draw);
  }
  draw();

  // Hero Animations
  gsap.to('.hero-badge', { opacity: 1, y: 0, duration: 0.8, delay: 0.2 });
  gsap.to('.hero-title', { opacity: 1, y: 0, duration: 1, delay: 0.4 });
  gsap.to('.hero-cuisine', { opacity: 1, duration: 0.8, delay: 0.6 });
  gsap.to('.hero-info', { opacity: 1, duration: 0.8, delay: 0.8 });
  gsap.to('.cta-btn', { opacity: 1, duration: 0.8, delay: 1 });
  gsap.to('.scroll-hint', { opacity: 1, duration: 0.8, delay: 1.2 });

  // Menu Cards
  gsap.utils.toArray('.menu-card').forEach(function(card, i) {
    gsap.to(card, {
      opacity: 1, y: 0, duration: 0.6, delay: i * 0.1,
      scrollTrigger: { trigger: card, start: 'top 85%' }
    });
  });

  // Contact Items
  gsap.utils.toArray('.contact-item').forEach(function(item, i) {
    gsap.to(item, {
      opacity: 1, y: 0, duration: 0.6, delay: i * 0.15,
      scrollTrigger: { trigger: item, start: 'top 85%' }
    });
  });
})();
</script>

</body>
</html>`;
}

// Generate menu items based on cuisine
function generateMenuItems(cuisine) {
  const menus = {
    "Chinese": [
      { name: "Sweet & Sour Chicken", desc: "Crispy chicken in tangy sweet and sour sauce", price: "8.50" },
      { name: "Kung Pao Prawns", desc: "Spicy prawns with peanuts and vegetables", price: "10.50" },
      { name: "Beef Chow Mein", desc: "Stir-fried noodles with tender beef strips", price: "9.00" },
      { name: "Crispy Duck Pancakes", desc: "Aromatic duck with hoisin sauce and pancakes", price: "14.50" },
      { name: "Vegetable Spring Rolls", desc: "Crispy rolls with mixed vegetables", price: "4.50" },
      { name: "Special Fried Rice", desc: "Egg fried rice with chicken, prawns and vegetables", price: "7.50" }
    ],
    "Indian": [
      { name: "Chicken Tikka Masala", desc: "Tandoori chicken in creamy tomato sauce", price: "9.95" },
      { name: "Lamb Rogan Josh", desc: "Slow-cooked lamb in aromatic spices", price: "11.50" },
      { name: "Vegetable Biryani", desc: "Fragrant basmati rice with spiced vegetables", price: "8.50" },
      { name: "Garlic Naan", desc: "Freshly baked bread with garlic butter", price: "2.95" },
      { name: "Onion Bhaji", desc: "Crispy onion fritters with mint chutney", price: "3.95" },
      { name: "Prawn Madras", desc: "King prawns in hot and tangy sauce", price: "12.50" }
    ],
    "Pakistani": [
      { name: "Lamb Karahi", desc: "Tender lamb cooked in traditional karahi", price: "12.50" },
      { name: "Chicken Biryani", desc: "Layered rice with spiced chicken", price: "10.50" },
      { name: "Seekh Kebab", desc: "Minced lamb kebabs from the grill", price: "8.50" },
      { name: "Daal Makhani", desc: "Creamy black lentils with butter", price: "6.95" },
      { name: "Chapli Kebab", desc: "Spiced lamb patties Peshawar style", price: "9.50" },
      { name: "Haleem", desc: "Slow-cooked wheat and meat stew", price: "8.95" }
    ],
    "Italian": [
      { name: "Margherita Pizza", desc: "Classic tomato, mozzarella and basil", price: "9.50" },
      { name: "Pepperoni Pizza", desc: "Spicy pepperoni with melted cheese", price: "11.50" },
      { name: "Spaghetti Carbonara", desc: "Creamy pasta with bacon and parmesan", price: "10.50" },
      { name: "Garlic Bread", desc: "Freshly baked with garlic butter", price: "3.95" },
      { name: "Calzone", desc: "Folded pizza with ham and mushrooms", price: "12.50" },
      { name: "Tiramisu", desc: "Classic Italian coffee dessert", price: "5.50" }
    ],
    "British": [
      { name: "Fish & Chips", desc: "Beer-battered cod with thick cut chips", price: "9.95" },
      { name: "Chip Butty", desc: "Classic chip sandwich with butter", price: "4.50" },
      { name: "Mushy Peas", desc: "Traditional mushy peas side", price: "1.50" },
      { name: "Scampi & Chips", desc: "Breaded scampi with tartar sauce", price: "8.95" },
      { name: "Sausage & Chips", desc: "Cumberland sausages with chips", price: "7.50" },
      { name: "Battered Sausage", desc: "Deep fried battered sausage", price: "3.50" }
    ],
    "Mediterranean": [
      { name: "Lamb Doner Kebab", desc: "Sliced lamb with salad in pitta", price: "8.50" },
      { name: "Chicken Shish", desc: "Marinated chicken skewers", price: "9.50" },
      { name: "Mixed Grill Platter", desc: "Selection of grilled meats", price: "14.95" },
      { name: "Falafel Wrap", desc: "Crispy falafel with hummus", price: "6.95" },
      { name: "Halloumi Salad", desc: "Grilled halloumi with fresh salad", price: "7.50" },
      { name: "Baklava", desc: "Sweet pastry with nuts and honey", price: "3.50" }
    ],
    "American": [
      { name: "Fried Chicken Box", desc: "Crispy fried chicken pieces", price: "7.95" },
      { name: "Hot Wings", desc: "Spicy buffalo chicken wings", price: "6.50" },
      { name: "Chicken Burger", desc: "Crispy chicken fillet burger", price: "5.95" },
      { name: "Chicken Wrap", desc: "Grilled chicken with lettuce", price: "5.50" },
      { name: "Loaded Fries", desc: "Fries with cheese and jalapenos", price: "4.95" },
      { name: "Family Bucket", desc: "12 pieces of chicken with sides", price: "18.95" }
    ],
    "Thai": [
      { name: "Pad Thai", desc: "Stir-fried rice noodles with prawns", price: "10.50" },
      { name: "Green Curry", desc: "Creamy coconut curry with chicken", price: "9.95" },
      { name: "Tom Yum Soup", desc: "Spicy and sour prawn soup", price: "6.50" },
      { name: "Thai Spring Rolls", desc: "Crispy rolls with sweet chili", price: "5.50" },
      { name: "Massaman Curry", desc: "Rich peanut curry with beef", price: "11.50" },
      { name: "Mango Sticky Rice", desc: "Sweet coconut rice with mango", price: "5.95" }
    ],
    "Turkish": [
      { name: "Adana Kebab", desc: "Spiced minced lamb on skewer", price: "10.50" },
      { name: "Iskender Kebab", desc: "Doner on bread with tomato sauce", price: "12.50" },
      { name: "Lahmacun", desc: "Turkish flatbread with spiced meat", price: "4.95" },
      { name: "Pide", desc: "Turkish pizza boat with cheese", price: "8.95" },
      { name: "Mercimek Soup", desc: "Red lentil soup", price: "4.50" },
      { name: "Kunefe", desc: "Sweet cheese pastry dessert", price: "6.50" }
    ]
  };

  const items = menus[cuisine] || menus["Mediterranean"];
  return items.map(item => `
    <div class="menu-card">
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      <span class="menu-card-price">£${item.price}</span>
    </div>
  `).join('');
}

// Helper to convert hex to RGB
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result) {
    return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
  }
  return '212, 169, 98'; // fallback
}

// Create directories and generate files
const restaurantsDir = path.join(__dirname, 'restaurants');
if (!fs.existsSync(restaurantsDir)) {
  fs.mkdirSync(restaurantsDir, { recursive: true });
}

// Generate all restaurant websites
restaurants.forEach((restaurant, index) => {
  const dir = path.join(restaurantsDir, restaurant.slug);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const html = generateRestaurantHTML(restaurant, index);
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log(`Generated: ${restaurant.slug}/index.html`);
});

// Export restaurant data for deployment script
fs.writeFileSync(
  path.join(__dirname, 'restaurant-data.json'),
  JSON.stringify(restaurants, null, 2)
);
console.log('\nGenerated restaurant-data.json');
console.log(`\nTotal: ${restaurants.length} restaurant websites created`);
