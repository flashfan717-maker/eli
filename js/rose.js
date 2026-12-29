// A rose window drawn in the glass of the day's liturgical colour.
const GLASS = {
  g: ["#2e9a5b", "#8fd06a", "#f2cf5b", "#1c6fae", "#e8f2c9", "#c23a34"],
  v: ["#7b46b3", "#b58ae0", "#3b5fc4", "#d7568c", "#efe2fb", "#f0c04e"],
  r: ["#d92f35", "#f58a3c", "#ffd05a", "#7d1f6b", "#ffe9c9", "#2f62b5"],
  w: ["#fff4d2", "#c4303b", "#2f62b5", "#fffaf0", "#f08b3e", "#3f8f5d"],
  p: ["#f7cdd9", "#c44a75", "#fff1e6", "#8a4fa8", "#f5c469", "#de6f93"],
};
const CENTRE = {
  advent: "M0-26 5-8 24-14 11 0 24 14 5 8 0 26-5 8-24 14-11 0-24-14-5-8Z",
  christmas: "M0-34 6-9 24-24 9-6 30 0 9 6 24 24 6 9 0 40-6 9-24 24-9 6-30 0-9-6-24-24-6-9Z",
  easter: "M-5-32H5V-10H26V0H5V32H-5V0H-26V-10H-5Z",
  ordinary: "M-6-30H6V-6H30V6H6V30H-6V6H-30V-6H-6Z",
};
CENTRE.lent = CENTRE.triduum = CENTRE.easter;

export function rose(color = "g", season = "ordinary") {
  const G = GLASS[color], f = (n) => n.toFixed(1), lead = color === "w" || color === "p" ? "#33200a" : "#140c18";
  const at = (r, a) => [r * Math.sin(a), -r * Math.cos(a)], T = Math.PI * 2;
  let s = `<circle r="298" fill="${lead}"/>`;
  const ring = (n, fn) => { for (let i = 0; i < n; i++) s += fn(i, i / n * T); };
  const deg = (a) => f(a * 360 / T);
  // Outer roundels with quatrefoils between
  ring(24, (i, a) => { const [x, y] = at(268, a); return `<circle cx="${f(x)}" cy="${f(y)}" r="25" fill="${G[i % 2 ? 2 : 0]}"/><circle cx="${f(x)}" cy="${f(y)}" r="${i % 2 ? 9 : 13}" fill="${G[i % 2 ? 5 : 1]}" stroke="${lead}" stroke-width="3.5"/>`; });
  // Twelve lancets, each cut into three panes
  ring(12, (i, a) => {
    const k = i % 2, A = G[k ? 1 : 3], B = G[k ? 0 : 1], C = G[k ? 4 : 2];
    return `<g transform="rotate(${deg(a)})"><path d="M-22-104C-50-150-56-190-52-206A54 54 0 0 1 52-206C56-190 50-150 22-104Z" fill="${A}"/>
<path d="M0-108C-24-146-34-176-32-196A34 34 0 0 1 32-196C34-176 24-146 0-108Z" fill="${B}" stroke="${lead}" stroke-width="4.5"/>
<circle cy="-197" r="17" fill="${C}" stroke="${lead}" stroke-width="4"/><path d="M0-124V-180" stroke="${lead}" stroke-width="3"/></g>`;
  });
  ring(12, (i, a) => { const [x, y] = at(228, a + T / 24); return `<circle cx="${f(x)}" cy="${f(y)}" r="13" fill="${G[4]}" stroke="${lead}" stroke-width="4"/>`; });
  // Inner petals round the eye
  s += `<circle r="104" fill="${lead}"/>`;
  ring(12, (i, a) => `<path transform="rotate(${deg(a)})" d="M0-50C-19-68-17-94 0-98 17-94 19-68 0-50Z" fill="${G[i % 2 ? 5 : 2]}"/>`);
  s += `<circle r="50" fill="${G[color === "w" ? 2 : 3]}" stroke="${lead}" stroke-width="5"/><path d="${CENTRE[season] || CENTRE.ordinary}" fill="${G[4] === "#f08b3e" ? "#fff4d2" : G[4]}"/>`;
  // Light falling from the upper left
  return `<svg class="rose" viewBox="-300 -300 600 600" aria-hidden="true"><defs><radialGradient id="lt" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></radialGradient></defs>${s}<circle r="298" fill="url(#lt)"/></svg>`;
}
