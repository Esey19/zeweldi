// Shared bits for the live quiz: Firebase (same project and logins as the Zeweldi app), questions, helpers.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const fb = initializeApp({
  apiKey: "AIzaSyCrXUgZVhmeRCSzPABldCRPHAAEjUGxKIM",
  authDomain: "zeweldi-tigringa-learning.firebaseapp.com",
  projectId: "zeweldi-tigringa-learning",
  storageBucket: "zeweldi-tigringa-learning.firebasestorage.app",
  messagingSenderId: "308524335047",
  appId: "1:308524335047:web:af9b1e8788f9d61a4f63e2"
});
export const auth = getAuth(fb), db = getFirestore(fb);
export const TEACHER_UID = "4d21O1X2ovUbE2NLfzFw7bD81KA3";
export const emailFor = nick => nick.toLowerCase() + "@students.zeweldi.app";
export const authMsg = e => ({'auth/invalid-credential':'Nickname or PIN doesn\'t match','auth/wrong-password':'Nickname or PIN doesn\'t match','auth/user-not-found':'Nickname or PIN doesn\'t match','auth/invalid-email':'Check the nickname','auth/too-many-requests':'Too many tries. Wait a minute and try again.','auth/network-request-failed':'No internet connection'})[e.code] || 'Something went wrong. Try again.';

export const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const eth = s => /[\u1200-\u137F]/.test(s);
export const COL = ['#D63C3C','#2D6CDF','#D99A16','#2E9A4A'];
export const SHP = ['<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 37 34H3z" fill="#fff"/></svg>','<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 38 20 20 38 2 20z" fill="#fff"/></svg>','<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#fff"/></svg>','<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="4" width="32" height="32" fill="#fff"/></svg>'];
export const SHAPE_NAME = ['triangle','diamond','circle','square'];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// The class set: the same 31 questions as the Kahoot file. [question, [4 answers], seconds, correct 1-4]
export const CLASS_SET = [["What sound does ታ make?",["cha","tu","ta","chi"],20,3],["What sound does ኪ make?",["k","khu","ki","nie"],20,3],["Which one is she?",["ሼ","ሰ","ሹ","ሸ"],20,4],["Which letter says “la”?",["ላ","ሚ","መ","ሆ"],20,1],["What sound does ቻ make?",["cha","ti","ta","n"],20,1],["Which letter says “qhu”?",["ቑ","ቡ","ባ","በ"],20,1],["Which letter says “e”?",["አ","ና","ኼ","ኽ"],20,1],["What sound does ረ make?",["sa","mo","re","se"],20,3],["Which letter says “sie”?",["ቁ","ቄ","ሴ","ሪ"],20,3],["Which one is khe?",["ኸ","ከ","ኼ","ኽ"],20,1],["Which letter says “sh”?",["ቃ","ቕ","ሮ","ሽ"],20,4],["What sound does ሂ make?",["li","hi","ha","me"],20,2],["Which one is qhe?",["ቀ","ቸ","ተ","ቐ"],20,4],["Which letter says “nie”?",["ከ","ቻ","ኔ","ኪ"],20,3],["Which letter says “khi”?",["ኹ","ኮ","ኺ","ኩ"],20,3],["What sound does ቦ make?",["qh","chu","bie","bo"],20,4],["Which one is che?",["ተ","ቸ","ቺ","ቼ"],20,2],["What sound does ቂ make?",["re","qie","qi","s"],20,3],["Which one is the throaty ḥa?",["ሃ","ሀ","ሓ","ሐ"],20,3],["Which letter says “mu”?",["ሳ","ሔ","ሙ","ሌ"],20,3],["Which one is just “a”?",["ኣ","ኤ","አ","ሃ"],20,1],["What sound does ሐ make?",["ḥie","me","ḥe","le"],20,3],["What does ሰላም mean?",["hello, peace","car","students","people"],30,1],["How do you read ቤት?",["bet","kelbi","babur","sebat"],30,1],["What does ሰባት mean?",["people","I, me","star","students"],30,1],["How do you read ተመሃሮ?",["temeharo","sebat","bet","ane"],30,1],["What does ባቡር mean?",["people","car","I, me","train"],30,4],["How do you read ኣነ?",["sebat","kokhob","bet","ane"],30,4],["What does ከልቢ mean?",["dog","students","people","hello, peace"],30,1],["How do you read መኪና?",["kelbi","mekina","temeharo","kokhob"],30,2],["What does ኮኾብ mean?",["students","dog","I, me","star"],30,4]];

const VOW = ['e','u','i','a','ie','','o'];
const FAMS = [[0x1200,'h'],[0x1208,'l'],[0x1210,'ḥ'],[0x1218,'m'],[0x1228,'r'],[0x1230,'s'],[0x1238,'sh'],[0x1240,'q'],[0x1250,'qh'],[0x1260,'b'],[0x1270,'t'],[0x1278,'ch'],[0x1290,'n'],[0x12A0,''],[0x12A8,'k'],[0x12B8,'kh']];
const CARDS = []; FAMS.forEach(([b, c], fi) => { for (let k = 0; k < 7; k++) CARDS.push({ g: String.fromCodePoint(b + k), r: (c === '' && k === 5) ? 'i' : c + VOW[k], fi }); });
const WORDS = [["ሰላም","hello, peace","selam"],["ቤት","house","bet"],["ሰባት","people","sebat"],["ተመሃሮ","students","temeharo"],["ባቡር","train","babur"],["ኣነ","I, me","ane"],["ከልቢ","dog","kelbi"],["መኪና","car","mekina"],["ኮኾብ","star","kokhob"]];

// A new random round from the same 16 letters and class words
export function freshRound() {
  const out = []; const fams = shuf([...FAMS.keys()]);
  const near = c => CARDS.filter(x => Math.abs(x.fi - c.fi) <= 2 && x.r !== c.r);
  const pick3 = (c, key) => { const seen = new Set([c[key]]), o = []; for (const x of shuf(near(c))) { if (!seen.has(x[key])) { seen.add(x[key]); o.push(x); } if (o.length === 3) break; } return o; };
  fams.forEach((fi, i) => {
    const c = shuf(CARDS.filter(x => x.fi === fi))[0];
    if (i % 2) { const o = shuf([c, ...pick3(c, 'g')]); out.push([`Which letter says “${c.r}”?`, o.map(x => x.g), 20, o.indexOf(c) + 1]); }
    else { const o = shuf([c, ...pick3(c, 'r')]); out.push([`What sound does ${c.g} make?`, o.map(x => x.r), 20, o.indexOf(c) + 1]); }
  });
  shuf(WORDS).slice(0, 6).forEach((w, i) => {
    const others = shuf(WORDS.filter(x => x !== w)).slice(0, 3); const k = i % 2 ? 2 : 1; const o = shuf([w, ...others]);
    out.push([k === 1 ? `What does ${w[0]} mean?` : `How do you read ${w[0]}?`, o.map(x => x[k]), 30, o.indexOf(w) + 1]);
  });
  return out;
}

// Shows a question with its Tigrinya part set large
export const bigQ = q => { const m = q.match(/^(.*?)([\u1200-\u137F]+)(.*)$/); return m ? `${esc(m[1])}<span class="big ti">${esc(m[2])}</span>${esc(m[3])}` : esc(q); };

export const points = (ms, secs) => Math.round(500 + 500 * Math.max(0, 1 - ms / (secs * 1000)));

/* ---------- Writing practice ---------- */
// Lessons 1–3: ሀ ለ ሐ መ · ረ ሰ ሸ ቀ · ቐ በ ተ ቸ. Sounds use the class spellings (le, lie, l, lo).
const W_FAMS = [[0x1200,'h'],[0x1208,'l'],[0x1210,'ḥ'],[0x1218,'m'],[0x1228,'r'],[0x1230,'s'],[0x1238,'sh'],[0x1240,'q'],[0x1250,'qh'],[0x1260,'b'],[0x1270,'t'],[0x1278,'ch']];
// Words spelled only with Lessons 1–3 letters. No meanings on purpose: students work them out.
export const W_WORDS = [['ሰላም','selam'],['ቤት','bet'],['ባቡር','babur'],['ሰብ','seb'],['ሻሂ','shahi'],['ሓሙስ','ḥamus'],['ሰሉስ','selus'],['ቤተሰብ','beteseb'],['መሬት','meret'],['ባሕሪ','baḥri'],['ሰለስተ','seleste'],['ቆሎ','qolo'],['ሰባት','sebat'],['ተመሃሮ','temeharo']];
// A writing round: [prompt, answer, seconds, 'w'] — 12 letters (one per family, mixed forms), then 8 words
export function writeRound(kind = 'both') {
  const out = [];
  if (kind !== 'words') shuf(W_FAMS).forEach(([b, c]) => { const k = Math.random() * 7 | 0; out.push([c + VOW[k], String.fromCodePoint(b + k), 40, 'w']); });
  if (kind !== 'letters') shuf(W_WORDS).slice(0, kind === 'words' ? 12 : 8).forEach(([w, r]) => out.push([r, w, 60, 'w']));
  return out;
}
// A drawing pad (same feel as the app's). w×h in canvas pixels.
export function makePad(box, w = 280, h = 280) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; box.appendChild(c);
  const x = c.getContext('2d'); let drawing = false, drawn = false, last = null;
  const clear = () => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); drawn = false; }; clear();
  x.lineWidth = 10; x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#111827';
  const pt = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * w / r.width, (e.clientY - r.top) * h / r.height]; };
  c.addEventListener('pointerdown', e => { drawing = true; last = pt(e); c.setPointerCapture(e.pointerId); x.beginPath(); x.arc(last[0], last[1], 5, 0, 7); x.fillStyle = '#111827'; x.fill(); drawn = true; });
  c.addEventListener('pointermove', e => { if (!drawing) return; const p = pt(e); x.beginPath(); x.moveTo(last[0], last[1]); x.lineTo(p[0], p[1]); x.stroke(); last = p; drawn = true; });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => c.addEventListener(t, () => { drawing = false; }));
  return { clear, empty: () => !drawn, data: () => c.toDataURL('image/jpeg', 0.7) };
}
