const names = {p:"Pawn",n:"Knight",b:"Bishop",r:"Rook",q:"Queen",k:"King"};
const cols = {w:"White",b:"Black"};
const blank = name => ({id: "s" + Date.now() + Math.floor(Math.random() * 1000), name, pieces: {}, board: "", light: "#eeeed2", dark: "#769656", useColors: true});
let skins = [blank("My skin")], state = skins[0];

const save = () => chrome.storage.local.set({skins, activeId: state.id, skin: state});

function resize(file, size, type) {
  return new Promise(res => {
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, size / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      res(c.toDataURL(type, 0.9));
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  });
}

function render() {
  document.getElementById("pw").replaceChildren();
  document.getElementById("pb").replaceChildren();
  for (const c in cols) for (const p in names) {
    const key = c + p, d = document.createElement("div");
    d.className = "slot";
    d.append(names[p]);
    const im = document.createElement("img");
    if (state.pieces[key]) im.src = state.pieces[key];
    const lab = document.createElement("label");
    lab.className = "btn";
    lab.append("Upload");
    const inp = document.createElement("input");
    inp.type = "file"; inp.accept = "image/*";
    inp.onchange = async e => {
      if (!e.target.files[0]) return;
      state.pieces[key] = await resize(e.target.files[0], 256, "image/png");
      save(); render();
    };
    lab.append(inp);
    d.append(im, lab);
    if (state.pieces[key]) {
      const x = document.createElement("span");
      x.className = "x"; x.title = "Remove"; x.textContent = "\u00d7";
      x.onclick = () => { delete state.pieces[key]; save(); render(); };
      d.append(x);
    }
    document.getElementById("p" + c).appendChild(d);
  }
  skinSel.replaceChildren();
  skins.forEach(s => { const o = new Option(s.name, s.id); o.selected = s.id === state.id; skinSel.add(o); });
  skinName.value = state.name;
  document.getElementById("boardPrev").src = state.board;
  light.value = state.light; dark.value = state.dark; useColors.checked = state.useColors;
}

boardFile.onchange = async e => {
  if (!e.target.files[0]) return;
  state.board = await resize(e.target.files[0], 1024, "image/jpeg");
  state.useColors = false; save(); render();
};
boardClear.onclick = () => { state.board = ""; state.useColors = true; save(); render(); };
light.oninput = () => { state.light = light.value; save(); };
dark.oninput = () => { state.dark = dark.value; save(); };
useColors.onchange = () => { state.useColors = useColors.checked; save(); };
reset.onclick = () => { if (confirm("Clear this skin?")) { Object.assign(state, blank(state.name), {id: state.id}); save(); render(); } };
skinSel.onchange = () => { state = skins.find(s => s.id === skinSel.value); save(); render(); };
skinName.onchange = () => { state.name = skinName.value.trim() || "Untitled"; save(); render(); };
newSkin.onclick = () => { state = blank("New skin"); skins.push(state); save(); render(); };
dupSkin.onclick = () => { const c = JSON.parse(JSON.stringify(state)); c.id = blank("").id; c.name = state.name + " copy"; skins.push(c); state = c; save(); render(); };
delSkin.onclick = () => {
  if (skins.length < 2) return alert("You need at least one skin");
  if (!confirm("Delete this skin?")) return;
  skins = skins.filter(s => s !== state); state = skins[0]; save(); render();
};

exportBtn.onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(state)], {type: "application/json"}));
  a.download = state.name.replace(/[^\w-]+/g, "_") + ".json";
  a.click();
};
importFile.onchange = async e => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    const img = v => typeof v === "string" && /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(v);
    const hex = v => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);
    const pieces = {};
    for (const k in d.pieces || {}) if (/^[wb][pnbrqk]$/.test(k) && img(d.pieces[k])) pieces[k] = d.pieces[k];
    state = {
      id: blank("").id,
      name: (typeof d.name === "string" && d.name.trim().slice(0, 40)) || f.name.replace(/\.json$/i, ""),
      pieces,
      board: img(d.board) ? d.board : "",
      light: hex(d.light) ? d.light : "#eeeed2",
      dark: hex(d.dark) ? d.dark : "#769656",
      useColors: !!d.useColors || !img(d.board)
    };
    skins.push(state); save(); render();
  } catch { alert("Not a valid skin file"); }
  e.target.value = "";
};

chrome.storage.local.get(["skins", "activeId", "skin"], r => {
  if (r.skins && r.skins.length) { skins = r.skins; state = skins.find(s => s.id === r.activeId) || skins[0]; }
  else if (r.skin) { Object.assign(state, r.skin, {id: state.id, name: "My skin"}); save(); }
  render();
});
