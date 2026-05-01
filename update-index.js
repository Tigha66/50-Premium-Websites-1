const fs = require('fs');

// Complete restaurant data with new URLs
const restaurants = [
  // Manchester (10)
  { name: "Shanghai Restaurant", address: "8 Faulkner Street, M1 4EE", city: "Manchester", cuisine: "Chinese", phone: "0161 236 2888", url: "https://sturdy-aura-x2hx.here.now/" },
  { name: "The Curry Hut", address: "142 Wilmslow Road, M14 5AH", city: "Manchester", cuisine: "Indian", phone: "0161 224 7799", url: "https://aware-wreath-wj4c.here.now/" },
  { name: "Golden Dragon Takeaway", address: "78 Oxford Road, M1 5NH", city: "Manchester", cuisine: "Chinese", phone: "0161 273 6655", url: "https://wintry-aura-v8n4.here.now/" },
  { name: "Pizza Palace", address: "234 Deansgate, M3 4BQ", city: "Manchester", cuisine: "Italian", phone: "0161 832 1122", url: "https://swift-lemon-3mne.here.now/" },
  { name: "Tandoori Grill", address: "56 Curry Mile, M14 6NA", city: "Manchester", cuisine: "Indian", phone: "0161 225 9988", url: "https://indigo-quasar-249r.here.now/" },
  { name: "Fish & Chips Express", address: "89 Market Street, M1 1PW", city: "Manchester", cuisine: "British", phone: "0161 237 4433", url: "https://marine-quiche-wrfs.here.now/" },
  { name: "Kebab Kingdom", address: "167 Portland Street, M1 6DJ", city: "Manchester", cuisine: "Mediterranean", phone: "0161 228 5566", url: "https://proud-sorbet-jmng.here.now/" },
  { name: "Chicken Inn", address: "45 Piccadilly, M1 2AP", city: "Manchester", cuisine: "American", phone: "0161 234 7788", url: "https://queued-incense-hx5p.here.now/" },
  { name: "Thai Orchid", address: "123 King Street, M2 4WU", city: "Manchester", cuisine: "Thai", phone: "0161 839 2211", url: "https://rapid-virtue-5y66.here.now/" },
  { name: "Bengal Spice", address: "201 Stockport Road, M13 0PG", city: "Manchester", cuisine: "Indian", phone: "0161 271 3344", url: "https://hallowed-ether-358z.here.now/" },

  // Birmingham (10)
  { name: "Lahore Karahi", address: "348 Stratford Road, B11 4AE", city: "Birmingham", cuisine: "Pakistani", phone: "0121 772 5566", url: "https://zingy-nirvana-b88k.here.now/" },
  { name: "Golden Wok", address: "67 High Street, B4 7SL", city: "Birmingham", cuisine: "Chinese", phone: "0121 236 8899", url: "https://unfold-bodhi-5m2c.here.now/" },
  { name: "Pizza House", address: "189 Broad Street, B15 1AY", city: "Birmingham", cuisine: "Italian", phone: "0121 643 2233", url: "https://graceful-geyser-mr23.here.now/" },
  { name: "The Chip Shop", address: "45 Bull Ring, B5 4BU", city: "Birmingham", cuisine: "British", phone: "0121 632 1100", url: "https://stormy-paddle-jggq.here.now/" },
  { name: "Spice Village", address: "278 Ladypool Road, B12 8JU", city: "Birmingham", cuisine: "Indian", phone: "0121 449 7788", url: "https://olive-birch-wzsx.here.now/" },
  { name: "Istanbul Kebab", address: "92 Corporation Street, B4 6TB", city: "Birmingham", cuisine: "Turkish", phone: "0121 233 4455", url: "https://sleek-violet-6h94.here.now/" },
  { name: "Dragon Palace", address: "156 Hagley Road, B16 9NZ", city: "Birmingham", cuisine: "Chinese", phone: "0121 454 6677", url: "https://minty-quarry-sk7w.here.now/" },
  { name: "Morley's Chicken", address: "234 Soho Road, B21 9LR", city: "Birmingham", cuisine: "American", phone: "0121 554 8899", url: "https://ground-realm-skdx.here.now/" },
  { name: "Taste of India", address: "78 Moseley Road, B12 0DP", city: "Birmingham", cuisine: "Indian", phone: "0121 449 1122", url: "https://quiet-portal-yct3.here.now/" },
  { name: "Seaside Fish Bar", address: "45 Digbeth, B5 6DY", city: "Birmingham", cuisine: "British", phone: "0121 622 3344", url: "https://blazing-silence-thqn.here.now/" },

  // London (10)
  { name: "Lucky Star Chinese", address: "145 Whitechapel Road, E1 1DT", city: "London", cuisine: "Chinese", phone: "020 7247 5566", url: "https://calm-brook-vtaw.here.now/" },
  { name: "Brick Lane Curry House", address: "78 Brick Lane, E1 6RL", city: "London", cuisine: "Indian", phone: "020 7377 8899", url: "https://marble-ivory-yrb9.here.now/" },
  { name: "Soho Pizza", address: "34 Old Compton Street, W1D 4TF", city: "London", cuisine: "Italian", phone: "020 7437 2233", url: "https://urban-guitar-qqwv.here.now/" },
  { name: "Camden Fish & Chips", address: "89 Camden High Street, NW1 7JE", city: "London", cuisine: "British", phone: "020 7485 1100", url: "https://crystal-riddle-z88q.here.now/" },
  { name: "Tandoori Nights", address: "234 Edgware Road, W2 1DH", city: "London", cuisine: "Indian", phone: "020 7723 7788", url: "https://robust-ribbon-jafb.here.now/" },
  { name: "Kebab Express", address: "56 King's Cross Road, WC1X 9LW", city: "London", cuisine: "Mediterranean", phone: "020 7833 4455", url: "https://rising-petal-yb97.here.now/" },
  { name: "Golden Dragon", address: "167 Gerrard Street, W1D 7JE", city: "London", cuisine: "Chinese", phone: "020 7437 6677", url: "https://still-portal-pd7e.here.now/" },
  { name: "Chicken Cottage", address: "278 Brixton Road, SW9 6DE", city: "London", cuisine: "American", phone: "020 7738 8899", url: "https://earthy-basin-rryb.here.now/" },
  { name: "Bangkok Street Food", address: "45 Old Street, EC1V 9HX", city: "London", cuisine: "Thai", phone: "020 7253 1122", url: "https://yearly-anvil-txde.here.now/" },
  { name: "Mediterranean Grill", address: "123 Green Lanes, N16 9DR", city: "London", cuisine: "Mediterranean", phone: "020 8800 3344", url: "https://silent-waffle-7p2g.here.now/" },

  // Leeds (10)
  { name: "Pakistani Karahi", address: "67 Potternewton Lane, LS7 3LW", city: "Leeds", cuisine: "Pakistani", phone: "0113 266 5566", url: "https://trusty-harbor-nfr7.here.now/" },
  { name: "Golden Palace", address: "234 Meanwood Road, LS6 4HS", city: "Leeds", cuisine: "Indian", phone: "0113 275 8899", url: "https://still-bridge-h3yj.here.now/" },
  { name: "Pizza Delight", address: "89 Briggate, LS1 6BR", city: "Leeds", cuisine: "Italian", phone: "0113 245 2233", url: "https://emerald-voyage-ymms.here.now/" },
  { name: "The Fish Bar", address: "45 Headingley Lane, LS6 2AS", city: "Leeds", cuisine: "British", phone: "0113 274 1100", url: "https://sonic-jungle-dc55.here.now/" },
  { name: "Curry Garden", address: "178 Harehills Lane, LS8 5BD", city: "Leeds", cuisine: "Indian", phone: "0113 249 7788", url: "https://nutmeg-tower-nprj.here.now/" },
  { name: "Shish Kebab House", address: "56 Kirkgate, LS2 7DJ", city: "Leeds", cuisine: "Mediterranean", phone: "0113 243 4455", url: "https://soulful-clover-qdtb.here.now/" },
  { name: "China Garden", address: "123 Otley Road, LS16 5LX", city: "Leeds", cuisine: "Chinese", phone: "0113 267 6677", url: "https://steady-meadow-5ncj.here.now/" },
  { name: "Spicy Chicken", address: "234 Roundhay Road, LS8 4HS", city: "Leeds", cuisine: "American", phone: "0113 266 8899", url: "https://subtle-quiche-gfsc.here.now/" },
  { name: "Thai Basil", address: "78 The Calls, LS2 7EY", city: "Leeds", cuisine: "Thai", phone: "0113 244 1122", url: "https://rapid-warden-j7fm.here.now/" },
  { name: "Bengal Tandoori", address: "167 Beeston Road, LS11 5ND", city: "Leeds", cuisine: "Indian", phone: "0113 270 3344", url: "https://placid-zephyr-g574.here.now/" },

  // Glasgow (10)
  { name: "Shish Mahal", address: "56 Sauchiehall Street, G2 3DE", city: "Glasgow", cuisine: "Indian", phone: "0141 332 5566", url: "https://fierce-pocket-8f7h.here.now/" },
  { name: "Wok & Go", address: "234 Byres Road, G12 8TD", city: "Glasgow", cuisine: "Chinese", phone: "0141 339 8899", url: "https://karma-bonnet-bzbq.here.now/" },
  { name: "Pizza Factory", address: "89 Argyle Street, G2 8BQ", city: "Glasgow", cuisine: "Italian", phone: "0141 248 2233", url: "https://olive-lagoon-avjw.here.now/" },
  { name: "The Chippy", address: "45 Great Western Road, G4 9AB", city: "Glasgow", cuisine: "British", phone: "0141 331 1100", url: "https://whimsy-kayak-ajp6.here.now/" },
  { name: "Taj Mahal", address: "178 Pollokshaws Road, G41 2HG", city: "Glasgow", cuisine: "Indian", phone: "0141 423 7788", url: "https://vivid-poplar-j26q.here.now/" },
  { name: "Kebab King", address: "56 Trongate, G1 5ES", city: "Glasgow", cuisine: "Mediterranean", phone: "0141 552 4455", url: "https://bronze-juniper-kcxk.here.now/" },
  { name: "Lucky Dragon", address: "123 Hope Street, G2 6LL", city: "Glasgow", cuisine: "Chinese", phone: "0141 221 6677", url: "https://fierce-sequin-9g9t.here.now/" },
  { name: "Chicken Shack", address: "234 Dumbarton Road, G11 6VE", city: "Glasgow", cuisine: "American", phone: "0141 334 8899", url: "https://spicy-sketch-we7e.here.now/" },
  { name: "Thai Garden", address: "78 Ashton Lane, G12 8SJ", city: "Glasgow", cuisine: "Thai", phone: "0141 334 1122", url: "https://meadow-valley-djd8.here.now/" },
  { name: "Curry House", address: "167 Rutherglen Road, G5 0HY", city: "Glasgow", cuisine: "Indian", phone: "0141 429 3344", url: "https://russet-canyon-sjbj.here.now/" }
];

// Generate restaurant cards HTML
function generateCards() {
  let html = '';
  let currentCity = '';

  for (const r of restaurants) {
    if (r.city !== currentCity) {
      html += `\n    <!-- ${r.city} -->\n`;
      currentCity = r.city;
    }

    html += `    <a href="${r.url}" target="_blank" class="restaurant-card" data-city="${r.city}">
      <div class="card-header">
        <span class="city-badge">${r.city}</span>
        <span class="cuisine-type">${r.cuisine}</span>
      </div>
      <h3 class="restaurant-name">${r.name}</h3>
      <p class="restaurant-address">${r.address}</p>
      <div class="card-footer">
        <span class="restaurant-phone">${r.phone}</span>
        <span class="view-site">View Site</span>
      </div>
    </a>\n`;
  }

  return html;
}

// Read the template
let html = fs.readFileSync('/home/daytona/project/index.html', 'utf8');

// Find and replace the restaurant grid content
const gridStart = html.indexOf('<div class="restaurant-grid" id="restaurantGrid">');
const gridEnd = html.indexOf('</div>\n</section>\n\n<!-- Counter Section');

if (gridStart === -1 || gridEnd === -1) {
  console.error('Could not find grid markers');
  process.exit(1);
}

const newGridContent = `<div class="restaurant-grid" id="restaurantGrid">${generateCards()}  `;

html = html.substring(0, gridStart) + newGridContent + html.substring(gridEnd);

fs.writeFileSync('/home/daytona/project/index.html', html);
console.log('Index updated with new here.now URLs!');
console.log(`Total restaurants: ${restaurants.length}`);
