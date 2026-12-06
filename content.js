const names = {p:"pawn",n:"knight",b:"bishop",r:"rook",q:"queen",k:"king"};
const colors = {w:"white",b:"black"};
const style = document.createElement("style");
document.documentElement.appendChild(style);

function boardUrl(s) {
  if (!s.useColors && s.board) return `url("${s.board}")`;
  let r = "";
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++)
    if ((x + y) % 2) r += `<rect x='${x}' y='${y}' width='1' height='1' fill='${s.dark}'/>`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'><rect width='8' height='8' fill='${s.light}'/>${r}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function apply(s) {
  if (!s) return;
  const b = boardUrl(s);
  let css = `img.game-preview-lazy-board{content:${b}!important}
cg-board::before,.is2d cg-board::before,cg-container::before{background-image:${b}!important;background-size:100% 100%!important;filter:none!important}
cg-board,.cg-wrap cg-board,.main-board cg-board,body .is2d cg-board{background-image:${b}!important;background-size:100% 100%!important}
wc-chess-board .board,.board{background-image:${b}!important;background-size:100% 100%!important}\n`;
  for (const c in colors) for (const p in names) {
    const img = s.pieces && s.pieces[c + p];
    if (!img) continue;
    css += `img.game-preview-lazy-piece[src*="/${c}${p}."]{content:url("${img}")!important}
`;
    css += `cg-board piece.${names[p]}.${colors[c]},.is2d .${names[p]}.${colors[c]},.is2d piece.${names[p]}.${colors[c]}{background-image:url("${img}")!important;background-size:cover!important}
.piece.${c}${p}{background-image:url("${img}")!important}\n`;
  }
  style.textContent = css;
}

chrome.storage.local.get("skin", r => apply(r.skin));
chrome.storage.onChanged.addListener(c => c.skin && apply(c.skin.newValue));
