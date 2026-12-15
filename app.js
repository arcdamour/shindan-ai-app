{
const D = window.DEMO_DATA;
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const KEY = 'manabiDemo.v1';
const ON = ['#fff', '#1b1b1b', '#1b1b1b', '#1b1b1b', '#1b1b1b', '#fff', '#fff', '#fff'];
const COLOR_NAMES = ['青', 'オレンジ', 'ミント', '黄', 'ピンク', '緑', '紫', '赤'];
const pad = n => String(n).padStart(2, '0');
const localDate = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fmtD = s => { const [y, m, d] = String(s).split('-'); return `${y}年${+m}月${+d}日`; };
const fmtDT = ts => { const d = new Date(ts); return `${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const nowStr = () => { const d = new Date(); return `${localDate(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const pct = (a, b) => b ? Math.round(a / b * 1000) / 10 : 0;
const col = i => `var(--t${i})`;
const shortName = n => String(n).replace(/型$/, '').slice(0, 6);

const CHECKS = [
  ['answer', '診断に最後まで回答する', '#diagnosis'],
  ['back', '前の設問に戻って答えを変える', '#diagnosis'],
  ['resume', '途中でやめて、続きから再開する', '#diagnosis'],
  ['image', '結果画像のサイズを切り替える', '#diagnosis'],
  ['share', 'SNSシェアの表示を確認する', '#diagnosis'],
  ['shared', 'シェアされた側の画面を見る', '#diagnosis'],
  ['line', 'タイプ別のLINE登録を体験する', '#diagnosis'],
  ['login', '管理画面にログインする', '#admin'],
  ['mine', '自分の回答を一覧で見つける', '#admin-responses'],
  ['csv', '回答をCSVで出力する', '#admin-responses'],
  ['publish', '設問を編集して新しい版で公開する', '#admin-questions'],
  ['rule', '同点のときの判定ルールを変える', '#admin-rules'],
  ['ai_in', '知識AIに教材の内容を質問する', '#ai'],
  ['ai_out', '教材にない質問で「分からない」を確認する', '#ai'],
  ['ai_log', '答えられなかった質問の記録を見る', '#admin-ai']
];
const CONDS = [
  ['公開の一時停止・公開期間外の表示', '#admin-settings'],
  ['回答の保存に失敗したときの再送信', '#admin-settings'],
  ['ニックネーム・メールアドレスの取得あり／なし', '#admin-settings'],
  ['同じ端末での再受診を制限する', '#admin-settings'],
  ['同点のときの判定（優先順位・最後の回答・複合タイプ）', '#admin-rules'],
  ['回答の途中で設問が更新された場合', '#admin-questions'],
  ['閲覧のみの権限でのログイン', '#admin'],
  ['知識AIの質問回数の上限・慎重に扱うテーマ', '#admin-ai']
];
const TIES = [
  ['order', '優先順位で決める', 'あらかじめ決めた順番で、上にあるタイプを結果にします。'],
  ['last', '後半の回答を重視する', '最後の方の設問で点が入ったタイプを優先します。'],
  ['double', '複合タイプとして表示する', '同点の2タイプをあわせ持つ結果として表示します。']
];
const SIZES = [['ogp', '横長（X・FB）'], ['square', '正方形'], ['story', '縦長（ストーリーズ）']];
const LINE_TOOLS = {
  official: ['LINE公式アカウントのみ', '友だち追加URLで登録数を計測します。タイプ別に配信を分ける場合は、LINEログインで回答とLINEのユーザーを紐づけます。'],
  lstep: ['Lステップ', 'タイプごとの流入経路URLから友だち追加されると、タイプのタグが自動で付きます。タグを条件に、タイプ別のステップ配信ができます。'],
  lme: ['エルメ', 'タイプごとの流入経路URLから友だち追加されると、タイプのタグが自動で付きます。タグを条件に、タイプ別の配信ができます。'],
  api: ['Messaging API（独自開発）', 'LINEログインで回答IDとLINEのユーザーを紐づけ、タイプの情報をもとに自社のシステムから配信します。']
};
const ICON = {
  x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>',
  line: '<svg viewBox="0 0 24 24" fill="#06c755"><path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.6s6-3.6 8.2-6.1C21.6 14.1 22 12.6 22 11c0-4.4-4.5-8-10-8z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="#1877f2"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="#d62976" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#d62976"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
};
const SHARES = [['x', 'X'], ['line', 'LINE'], ['fb', 'Facebook'], ['ig', 'Instagram'], ['copy', 'リンク']];
const NG = ['死ね', '殺', 'バカ', 'ばか', 'fuck'];

/* ---------- state ---------- */
function defaults() {
  const vs = clone(D.VERSIONS), td = new Date();
  const back = n => { const d = new Date(td); d.setDate(td.getDate() - n); return localDate(d); };
  vs[0].date = back(32); vs[1].date = back(12);
  return {
    versions: vs, draft: null, own: [], deleted: [], progress: null, last: null, checks: {}, chat: [], aiCount: 0,
    aiLog: clone(D.AI_LOG_SEED), aiDocs: D.DOCS.map(d => ({ ...d, status: 'ok' })), role: null,
    settings: {
      status: 'open', from: back(14), to: '2027-03-31',
      pauseMsg: 'ただいま診断の内容を更新しています。再開まで少々お待ちください。',
      pii: 'nick', repeat: 'allow', retention: '12', netErr: false,
      tie: 'order', prio: vs[1].cfg.types.map(t => t.id), showSub: true,
      img: { tpl: 'card', size: 'ogp', nick: true, scores: true },
      line: { tool: 'lstep', account: '@marumaru-gakuin', tags: {}, msgs: {} },
      ai: { refuse: '申し訳ありません。そのご質問については、現在の教材に記載がありません。正確な情報は事務局までお問い合わせください。', limit: 20, cite: true, sensitive: '薬、病院、病気、うつ、症状、診断書、頭痛、治療、不眠' }
    }
  };
}
let S = defaults();
try {
  const o = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (o && o.versions) {
    const d = defaults(), os = o.settings || {};
    S = { ...d, ...o, settings: { ...d.settings, ...os, img: { ...d.settings.img, ...os.img }, line: { ...d.settings.line, ...os.line }, ai: { ...d.settings.ai, ...os.ai } } };
  }
} catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };

const V = {
  screen: 'start', preview: false, pp: null, plast: null, size: null, nick: '', mail: '', retried: false,
  ad: { period: '30', ver: 'all' }, rf: { q: '', type: '', st: '', ver: '', src: '', mine: false }, page: 1,
  qtab: 'q', hl: null, fails: 0, imgTok: 0, imgUrl: '', csv: '', undo: null, pvType: null, pvNick: 'ゆう'
};

const latest = () => S.versions[S.versions.length - 1];
const cfgOf = v => (S.versions.find(x => x.v === v) || latest()).cfg;
const tOf = (cfg, id) => cfg.types.find(t => t.id === id) || { id, name: '（削除されたタイプ）', catch: '', desc: '', strengths: [], advice: '', gift: '', color: 7, tag: '', msg: '' };
const RO = () => S.role === 'viewer';
const dis = () => RO() ? 'disabled' : '';

/* ---------- judge ---------- */
function judge(cfg, ans, tie = S.settings.tie, prio = S.settings.prio) {
  const ids = cfg.types.map(t => t.id), sc = {};
  ids.forEach(i => sc[i] = 0);
  ans.forEach((ci, qi) => { const ch = cfg.questions[qi]?.choices[ci]; if (!ch) return; for (const k in ch.s) if (k in sc) sc[k] += Number(ch.s[k]) || 0; });
  const rank = id => { const i = prio.indexOf(id); return i < 0 ? 99 + ids.indexOf(id) : i; };
  const max = Math.max(...ids.map(i => sc[i]));
  const tied = ids.filter(i => sc[i] === max).sort((a, b) => rank(a) - rank(b));
  let main = tied[0];
  if (tied.length > 1 && tie === 'last') {
    for (let qi = ans.length - 1; qi >= 0; qi--) {
      const ch = cfg.questions[qi]?.choices[ans[qi]];
      const hit = ch && tied.find(i => (Number(ch.s[i]) || 0) > 0);
      if (hit) { main = hit; break; }
    }
  }
  const combo = tied.length > 1 && tie === 'double';
  const sub = combo ? tied.find(i => i !== main) : ids.filter(i => i !== main).sort((a, b) => sc[b] - sc[a] || rank(a) - rank(b))[0];
  return { main, sub, sc, tied, combo };
}

/* ---------- 見本の回答データ ---------- */
const NICK = ['ゆう', 'はる', 'みさき', 'たく', 'あおい', 'けん', 'りこ', 'そら', 'なな', 'しょう', 'まい', 'りょう'];
const SRC = [['X', .3], ['Instagram', .2], ['LINE', .15], ['検索', .2], ['直接', .15]];
const SHR = ['X', 'LINE', 'Instagram', 'Facebook', 'リンク'];
const LR = { plan: .42, spark: .27, team: .38, act: .31, deep: .29, goal: .45 };
function rng(a) { return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const wpick = (r, arr) => { let x = r(); for (const [k, w] of arr) { if ((x -= w) < 0) return k; } return arr[arr.length - 1][0]; };
let SEED = null;
function seed() {
  if (SEED) return SEED;
  const r = rng(20261215), out = [], now = new Date(), t0 = new Date(now);
  t0.setHours(0, 0, 0, 0);
  let n = 10001;
  for (let d = 29; d >= 0; d--) {
    const day = new Date(t0); day.setDate(t0.getDate() - d);
    const we = day.getDay() === 0 || day.getDay() === 6;
    let cnt = Math.round(12 + 4 * Math.sin(d / 2.7) + (we ? 6 : 0) + r() * 6);
    if (d === 9) cnt = Math.round(cnt * 3.4);
    const v = d > 12 ? 1 : 2, cfg = D.VERSIONS[v - 1].cfg;
    const drop = v === 1 ? [.05, .04, .06, .16, .05, .04, .03] : [.05, .04, .06, .06, .05, .04, .03];
    for (let i = 0; i < cnt; i++) {
      const h = r() < .55 ? 19 + Math.floor(r() * 4) : 7 + Math.floor(r() * 13);
      const ts = new Date(day); ts.setHours(h, Math.floor(r() * 60));
      const ans = []; let done = true;
      for (let q = 0; q < 7; q++) { if (r() < drop[q]) { done = false; break; } ans.push(Math.floor(r() * 4)); }
      const src = d === 9 && r() < .6 ? 'X' : wpick(r, SRC);
      const rec = { id: 'R-' + (n++), ts: ts.getTime(), v, ans, done, src, nick: r() < .4 ? NICK[Math.floor(r() * NICK.length)] : '', share: '', line: false };
      if (done) {
        const j = judge(cfg, ans, 'order', cfg.types.map(t => t.id));
        rec.type = j.main; rec.sub = j.sub;
        if (r() < .24) rec.share = SHR[Math.floor(r() * SHR.length)];
        rec.line = r() < LR[j.main];
      }
      if (ts <= now) out.push(rec);
    }
  }
  return SEED = out;
}
const allRecs = () => seed().concat(S.own).filter(r => !S.deleted.includes(r.id));
const ownRec = id => S.own.find(r => r.id === id);

/* ---------- ui helpers ---------- */
const view = $('#view'), modalEl = $('#modal'), mbox = $('#mbox'), drawer = $('#drawer'), toastEl = $('#toast');
let toastT = 0;
function toast(msg, action) {
  toastEl.innerHTML = esc(msg) + (action ? ` <button class="btn sm sub" style="margin-left:8px" data-act="${action.act}">${esc(action.label)}</button>` : '');
  toastEl.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.hidden = true, action ? 5000 : 2600);
}
function modal(html, wide) {
  mbox.className = 'mbox' + (wide ? ' wide' : '');
  mbox.innerHTML = `<button class="mclose" data-act="closeModal" aria-label="閉じる">×</button>` + html;
  modalEl.hidden = false;
}
const closeModal = () => { modalEl.hidden = true; mbox.innerHTML = ''; };
const closeDrawer = () => { drawer.hidden = true; drawer.innerHTML = ''; };
function check(k) {
  if (S.checks[k]) return;
  S.checks[k] = Date.now(); save();
  const c = CHECKS.find(x => x[0] === k);
  toast('体験チェック：' + (c ? c[1] : ''));
  updateCount();
  if ($('#side')) paintSide();
}
function updateCount() { $('#chkCount').textContent = `${CHECKS.filter(c => S.checks[c[0]]).length}/${CHECKS.length}`; }
const roBanner = () => RO() ? '<div class="notice w">閲覧のみの権限でログインしています。設定の変更はできません。</div>' : '';
function cssColor(v) { const i = document.createElement('i'); i.style.color = `var(${v})`; document.body.appendChild(i); const c = getComputedStyle(i).color; i.remove(); return c; }
async function copyText(t, msg) {
  try { await navigator.clipboard.writeText(t); toast(msg || 'コピーしました'); }
  catch (e) { toast('この環境ではコピーできませんでした。表示中の文字を選択してコピーしてください。'); }
}

/* ---------- result image ---------- */
const fontsReady = document.fonts ? Promise.all([
  document.fonts.load('900 40px "Zen Kaku Gothic New"'), document.fonts.load('700 20px "Noto Sans JP"'), document.fonts.load('500 20px "Noto Sans JP"')
]).catch(() => { }) : Promise.resolve();
function rr(x, X, Y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r);
  x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath();
}
function wrap(x, text, X, Y, maxW, lh, maxLines) {
  let line = '', n = 0;
  for (const ch of String(text)) {
    if (x.measureText(line + ch).width > maxW && line) {
      n++;
      if (n >= maxLines) { x.fillText(line.slice(0, -1) + '…', X, Y); return Y + lh; }
      x.fillText(line, X, Y); Y += lh; line = ch;
    } else line += ch;
  }
  if (line) { x.fillText(line, X, Y); Y += lh; }
  return Y;
}
async function drawImg(cfg, r, o) {
  await fontsReady;
  const [W, H] = { ogp: [1200, 630], square: [1080, 1080], story: [1080, 1920] }[o.size] || [1200, 630];
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), t = tOf(cfg, r.main), base = cssColor(`--t${t.color}`), on = ON[t.color] || '#fff';
  const HF = '"Zen Kaku Gothic New","Noto Sans JP",sans-serif', BF = '"Noto Sans JP",sans-serif', u = Math.min(W, H);
  x.fillStyle = base; x.fillRect(0, 0, W, H);
  x.globalAlpha = .16; x.fillStyle = on;
  x.beginPath(); x.arc(W * .93, H * .1, u * .24, 0, 7); x.fill();
  x.beginPath(); x.arc(W * .04, H * .96, u * .18, 0, 7); x.fill();
  x.globalAlpha = 1;
  const card = o.tpl === 'card', m = Math.round(u * .055);
  let ink = on;
  if (card) { x.fillStyle = '#fff'; rr(x, m, m, W - 2 * m, H - 2 * m, 36); x.fill(); ink = '#13201c'; }
  const p = card ? m * 2 : m * 1.4, side = o.size === 'ogp' && o.scores && r.sc;
  const fullW = W - p * 2, textW = side ? fullW * .58 : fullW;
  let y = o.size === 'story' ? H * .2 : (card ? m + p * .8 : p);
  x.textBaseline = 'top'; x.fillStyle = ink;
  const lbl = (o.nick && r.nick ? r.nick + 'さんの' : 'あなたの') + '学び方タイプは';
  const fs = Math.round(u * .048);
  x.font = `700 ${fs}px ${BF}`; x.globalAlpha = .72; x.fillText(lbl, p, y); x.globalAlpha = 1; y += fs * 1.7;
  let big = Math.round(u * (o.size === 'ogp' ? .14 : .12));
  x.font = `900 ${big}px ${HF}`;
  while (x.measureText(t.name).width > textW && big > 30) { big -= 3; x.font = `900 ${big}px ${HF}`; }
  x.fillText(t.name, p, y); y += big * 1.12;
  x.fillStyle = card ? base : ink; rr(x, p, y, Math.min(textW, x.measureText(t.name).width), Math.max(6, big * .09), 6); x.fill();
  y += big * .4;
  const cf = Math.round(u * .044);
  x.font = `500 ${cf}px ${BF}`; x.fillStyle = ink;
  y = wrap(x, t.catch, p, y, textW, cf * 1.55, 3);
  const ff = Math.round(u * .034), fy = H - (card ? m + p * .55 : p * .8) - ff;
  if (o.scores && r.sc) {
    const types = cfg.types, mx = Math.max(1, ...types.map(k => r.sc[k.id] || 0));
    let bx, bw, by, bh;
    if (side) { bx = p + fullW * .64; bw = fullW * .36; by = card ? m + p * .8 : p; bh = fy - by - ff; }
    else { bx = p; bw = fullW; by = y + cf * .8; bh = Math.min(fy - by - ff * 1.5, types.length * u * .075); }
    const rh = bh / types.length, lf = Math.max(14, Math.min(rh * .42, u * .034));
    x.font = `700 ${lf}px ${BF}`;
    const lw = Math.max(...types.map(k => x.measureText(shortName(k.name)).width)) + lf * .8;
    types.forEach((k, i) => {
      const yy = by + i * rh, v = r.sc[k.id] || 0, tw = bw - lw - lf * 2.2;
      x.fillStyle = ink; x.globalAlpha = .8; x.textBaseline = 'middle'; x.fillText(shortName(k.name), bx, yy + rh / 2); x.globalAlpha = 1;
      x.fillStyle = card ? '#eef2f0' : 'rgba(255,255,255,.28)'; rr(x, bx + lw, yy + rh * .28, tw, rh * .44, rh * .22); x.fill();
      x.fillStyle = card ? cssColor(`--t${k.color}`) : ink; rr(x, bx + lw, yy + rh * .28, Math.max(rh * .44, tw * v / mx), rh * .44, rh * .22); x.fill();
      x.fillStyle = ink; x.textAlign = 'right'; x.fillText(String(v), bx + bw, yy + rh / 2); x.textAlign = 'left';
    });
    x.textBaseline = 'top';
  }
  x.font = `700 ${ff}px ${BF}`; x.fillStyle = ink; x.globalAlpha = .8;
  x.fillText('まなびタイプ診断', p, fy); x.textAlign = 'right'; x.fillText('shindan.example.jp', W - p, fy); x.textAlign = 'left'; x.globalAlpha = 1;
  return c.toDataURL('image/png');
}
function renderImg() {
  const img = $('#resImg'); if (!img) return;
  let cfg, r, o;
  if (V.screen === 'shared') { cfg = latest().cfg; r = { main: V.sharedId }; o = { ...S.settings.img, size: 'ogp', nick: false, scores: false }; }
  else { r = V.preview ? V.plast : S.last; if (!r) return; cfg = V.preview ? S.draft : cfgOf(r.v); o = { ...S.settings.img, size: V.size || S.settings.img.size }; }
  const tok = ++V.imgTok;
  drawImg(cfg, r, o).then(u => { if (tok === V.imgTok && img.isConnected) { img.src = u; V.imgUrl = u; } });
}

/* ---------- diagnosis (user) ---------- */
const illus = () => `<svg viewBox="0 0 320 220" width="100%" height="100%" aria-hidden="true">
<circle cx="262" cy="56" r="26" fill="#fff" opacity=".85"/><circle cx="262" cy="56" r="14" fill="var(--t3)"/>
<ellipse cx="160" cy="198" rx="132" ry="9" fill="#7a2440" opacity=".12"/>
${[[46, 84, 0, 26], [76, 104, 1, 28], [108, 70, 2, 26], [138, 116, 3, 34], [176, 92, 4, 26], [206, 98, 5, 28]].map(([X, h, c, w]) =>
  `<rect x="${X}" y="${188 - h}" width="${w}" height="${h}" rx="4" fill="var(--t${c})"/><rect x="${X}" y="${188 - h}" width="7" height="${h}" rx="3" fill="#000" opacity=".1"/><rect x="${X + 10}" y="${188 - h + 14}" width="${w - 15}" height="5" rx="2" fill="#fff" opacity=".75"/><rect x="${X + 10}" y="${188 - h + 24}" width="${w - 19}" height="4" rx="2" fill="#fff" opacity=".5"/>`).join('')}
<g transform="rotate(-16 250 188)"><rect x="236" y="104" width="26" height="84" rx="4" fill="var(--t6)"/><rect x="246" y="118" width="11" height="5" rx="2" fill="#fff" opacity=".75"/></g>
<rect x="32" y="188" width="256" height="10" rx="3" fill="#7a2440" opacity=".85"/></svg>`;

const activeCfg = () => V.preview ? S.draft : latest().cfg;
const curP = () => V.preview ? V.pp : S.progress;
function isOpen() {
  const s = S.settings;
  if (s.status === 'open') return true;
  if (s.status === 'pause') return false;
  const t = localDate();
  return (!s.from || t >= s.from) && (!s.to || t <= s.to);
}
function renderDiag(shared) {
  view.innerHTML = `<section class="stage"><div class="phone"><div class="screen" id="screen"></div></div><div class="side" id="side"></div></section>`;
  if (shared) { V.screen = 'shared'; V.sharedId = shared; }
  else if (V.screen === 'shared' || (!V.preview && !isOpen())) V.screen = 'start';
  paint(); paintSide();
}
function paintSide() {
  const el = $('#side'); if (!el) return;
  const n = CHECKS.filter(c => S.checks[c[0]]).length;
  el.innerHTML = `<span class="tag">ご提案用 体験版</span>
<h1>診断から管理・AIまで、ひと続きで試せます</h1>
<p>左の画面で診断に答えると、その回答がすぐに管理画面の一覧と集計に反映されます。設問の編集やLINE登録の流れ、教材をもとに答える知識AIも、このページの中で確認できます。</p>
<div class="meter"><i style="width:${n / CHECKS.length * 100}%"></i></div>
<p style="margin-top:6px;font-weight:700">体験チェック ${n} / ${CHECKS.length}</p>
<ul class="checklist">${CHECKS.map(([k, l, h]) => `<li class="${S.checks[k] ? 'ok' : ''}"><b>${S.checks[k] ? '✓' : ''}</b><span>${h === '#diagnosis' ? esc(l) : `<a href="${h}">${esc(l)}</a>`}</span></li>`).join('')}</ul>
<h2 style="font-size:19px;margin:28px 0 6px;color:#fff">管理画面で切り替えて試せる条件</h2>
<ul class="checklist">${CONDS.map(([l, h]) => `<li><b>・</b><span><a href="${h}">${esc(l)}</a></span></li>`).join('')}</ul>
<div class="row links"><a class="btn sub" href="#admin">管理画面を開く</a><a class="btn sub" href="#ai">知識AIを試す</a></div>`;
}
function paint() {
  const el = $('#screen'); if (!el) return;
  const fn = { start: scrStart, q: scrQ, info: scrInfo, calc: scrCalc, error: scrError, result: scrResult, shared: scrShared }[V.screen] || scrStart;
  el.innerHTML = (V.preview ? `<div class="notice g" style="margin:14px 16px 0">プレビュー表示中です（下書きの内容・回答は保存されません）<div style="margin-top:8px"><button class="btn sm sub" data-act="endPreview">管理画面に戻る</button></div></div>` : '') + fn();
  el.scrollTop = 0;
  if (window.innerWidth <= 860) window.scrollTo(0, 0);
  if (V.screen === 'result' || V.screen === 'shared') renderImg();
}
function scrStart() {
  const cfg = activeCfg(), s = S.settings;
  if (!V.preview && !isOpen()) {
    return `<div class="appbar"><span>○○学院</span><span></span></div><div class="app"><div class="hero-ill">${illus()}</div>
<span class="pill w">${s.status === 'pause' ? '一時停止中' : '公開期間外'}</span>
<h2>ただいま診断を受け付けていません</h2>
<p class="lead">${esc(s.status === 'pause' ? s.pauseMsg : `この診断の公開期間は ${fmtD(s.from)} から ${fmtD(s.to)} までです。`)}</p>
<p class="hint">この表示は、管理画面の「公開設定」で切り替えられます。</p></div>`;
  }
  const p = S.progress;
  const resume = p && !V.preview ? `<div class="notice g"><b>前回の続きがあります</b><br>設問${Math.min(p.ans.length + 1, cfgOf(p.v).questions.length)}から再開できます。<div class="row" style="margin-top:8px"><button class="btn sm" data-act="resume">続きから再開</button><button class="btn sm sub" data-act="discardProgress">最初からやり直す</button></div></div>` : '';
  const done = S.last && !V.preview && s.repeat === 'show';
  const lastName = S.last && !V.preview ? esc(tOf(cfgOf(S.last.v), S.last.main).name) : '';
  const prev = done ? `<div class="notice g">この端末では、すでに診断を受けています。<br>前回の結果：<b>${lastName}</b><div style="margin-top:8px"><button class="btn sm" data-act="toResult">前回の結果を見る</button></div></div>`
    : lastName ? `<p class="hint">前回の結果：${lastName}　<button class="backlink" style="padding:0;min-height:32px;color:var(--brand-ink)" data-act="toResult">結果を見る</button></p>` : '';
  return `<div class="appbar"><span>○○学院</span><span>所要時間 約1分</span></div>
<div class="app"><div class="hero-ill">${illus()}</div>
<h2>あなたの「学び方タイプ」診断</h2>
<p class="lead">${cfg.questions.length}つの質問に答えるだけで、${cfg.types.length}タイプの中から、あなたに合った学び方がわかります。</p>
<div class="facts"><span class="pill g">全${cfg.questions.length}問</span><span class="pill g">約1分</span><span class="pill">登録不要</span></div>
${resume}${prev}
${done || (p && !V.preview) ? '' : '<button class="btn wide" data-act="start">診断をはじめる</button>'}
<p class="hint" style="margin-top:14px">回答内容は、個人を特定しない形でサービス改善の統計に利用します。<a href="#" data-act="privacy">プライバシーポリシー</a></p></div>`;
}
function scrQ() {
  const cfg = V.preview ? S.draft : cfgOf(curP().v), p = curP(), q = cfg.questions[p.q], n = cfg.questions.length;
  return `<div class="app"><div class="prog"><div class="bar"><i style="width:${p.q / n * 100}%"></i></div><span>${p.q + 1} / ${n}</span></div>
<p class="hint" style="margin:0">設問${p.q + 1}</p>
<div class="qtext" id="qtext" tabindex="-1">${esc(q.text)}</div>
<div class="choices">${q.choices.map((c, i) => `<button class="choice ${p.ans[p.q] === i ? 'sel' : ''}" data-act="pick" data-i="${i}" aria-pressed="${p.ans[p.q] === i}"><kbd>${i + 1}</kbd><span>${esc(c.t)}</span></button>`).join('')}</div>
<div class="row" style="justify-content:space-between;margin-top:14px">${p.q > 0 ? '<button class="backlink" data-act="qback">← 前の設問へ</button>' : '<span></span>'}<button class="backlink" data-act="quit">中断する</button></div>
<p class="hint">キーボードの数字（1〜${q.choices.length}）でも選べます。</p></div>`;
}
function scrInfo() {
  const pii = S.settings.pii, n = activeCfg().questions.length;
  return `<div class="app"><div class="prog"><div class="bar"><i style="width:100%"></i></div><span>回答完了</span></div>
<h2>結果を表示する前に</h2>
<p class="lead">結果画像に、お名前（ニックネーム）を入れられます。入力しなくても結果は表示されます。</p>
<form id="infoForm" novalidate>
<label class="f" for="nick">ニックネーム（任意・10文字まで）</label>
<input id="nick" type="text" maxlength="10" value="${esc(V.nick)}" autocomplete="nickname">
${pii === 'email' ? `<label class="f" for="mail">メールアドレス（任意）</label><input id="mail" type="email" value="${esc(V.mail)}" autocomplete="email">
<label class="row" style="margin-top:12px;font-size:14px;flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" id="agree" style="width:20px;height:20px;flex:none;margin-top:2px"> <span>プライバシーポリシーに同意して、タイプ別の詳しい解説をメールで受け取る</span></label>` : ''}
<p class="notice w" id="infoErr" hidden></p>
<button class="btn wide" style="margin-top:18px">結果を見る</button>
<button type="button" class="backlink" data-act="backFromInfo">← 設問${n}に戻る</button></form></div>`;
}
const scrCalc = () => `<div class="calc"><div><div class="spin" role="progressbar" aria-label="集計中"></div><h2 style="font-size:20px">結果を集計しています</h2><p class="hint">回答を保存しています…</p></div></div>`;
const scrError = () => `<div class="app" style="padding-top:60px"><span class="pill w">保存できませんでした</span>
<h2>通信が不安定なため、結果を保存できませんでした</h2>
<p class="lead">回答はこの端末に一時保存されています。電波の良い場所で、もう一度お試しください。</p>
<button class="btn wide" data-act="retry">もう一度送信する</button>
<p class="hint" style="margin-top:14px">この状態は、管理画面の「公開設定」にある確認用の項目で再現しています。</p></div>`;
function scrResult() {
  const r = V.preview ? V.plast : S.last;
  if (!r) { V.screen = 'start'; return scrStart(); }
  const cfg = V.preview ? S.draft : cfgOf(r.v), t = tOf(cfg, r.main), st = tOf(cfg, r.sub), ci = t.color, on = ON[ci] || '#fff';
  const mx = Math.max(1, ...Object.values(r.sc)), size = V.size || S.settings.img.size;
  const tieTxt = TIES.find(x => x[0] === S.settings.tie)[1];
  return `<div class="res-head" style="background:${col(ci)};color:${on}"><p>${r.nick ? esc(r.nick) + 'さんの' : 'あなたの'}学び方タイプは</p><h2 style="color:${on}">${esc(t.name)}</h2><div class="c">${esc(t.catch)}</div></div>
<div class="res-body">
${r.combo ? `<div class="notice g">点数が同じだったため、「${esc(t.name)}」と「${esc(st.name)}」をあわせ持つ複合タイプと判定しました。</div>` : ''}
${r.tied.length > 1 && !r.combo ? `<p class="hint">点数が同じタイプがあったため、「${esc(tieTxt)}」のルールで判定しました。</p>` : ''}
<div class="imgbox"><img id="resImg" alt="${esc(t.name)}の結果画像"></div>
<div class="seg" role="group" aria-label="画像のサイズ">${SIZES.map(([k, l]) => `<button type="button" aria-pressed="${size === k}" data-act="size" data-k="${k}">${l}</button>`).join('')}</div>
<button class="btn sub wide" data-act="saveImg">画像を保存する</button>
<p class="hint">スマートフォンでは、画像を長押しして保存することもできます。</p>
<h3>あなたの特徴</h3><p>${esc(t.desc)}</p>
<h3>強み</h3><div class="chips">${(t.strengths || []).map(s => `<span class="pill g">${esc(s)}</span>`).join('')}</div>
<h3>学びを伸ばすヒント</h3><p>${esc(t.advice)}</p>
${S.settings.showSub && !r.combo && st ? `<h3>もう一つの傾向</h3><p>2番目に高かったのは「${esc(st.name)}」。${esc(st.catch)}という一面もあります。</p>` : ''}
<h3>タイプ別のスコア</h3>${cfg.types.map(k => `<div class="sbar"><span>${esc(k.name)}</span><div class="tr"><i style="width:${(r.sc[k.id] || 0) / mx * 100}%;background:${col(k.color)}"></i></div><em>${r.sc[k.id] || 0}</em></div>`).join('')}
<div class="linebox"><h3>${esc(t.name)}のあなたへの特典</h3><p style="margin:0 0 12px">LINEで友だち追加すると、「${esc(t.gift)}」をお届けします。</p><button class="btn line wide" data-act="line">LINEで特典を受け取る</button></div>
<h3>結果をシェアする</h3><div class="share" style="grid-template-columns:repeat(5,minmax(0,1fr))">${SHARES.map(([k, l]) => `<button type="button" data-act="share" data-k="${k}">${ICON[k]}${l}</button>`).join('')}</div>
<div class="row" style="margin-top:20px">${S.settings.repeat === 'allow' || V.preview ? '<button class="btn ghost" data-act="retake">もう一度診断する</button>' : ''}${V.preview ? '' : `<a class="btn ghost" href="#result-${esc(r.main)}">シェアされた側の画面</a>`}</div>
</div>`;
}
function scrShared() {
  const cfg = latest().cfg, t = cfg.types.find(x => x.id === V.sharedId);
  check('shared');
  if (!t) return `<div class="app" style="padding-top:60px"><span class="pill w">ページが見つかりません</span><h2>この結果ページは表示できません</h2><p class="lead">タイプの内容が変更されたか、URLが正しくない可能性があります。</p><button class="btn wide" data-act="startFromShare">診断をはじめる</button></div>`;
  return `<div class="appbar"><span>○○学院</span><span>シェアされた結果</span></div>
<div class="app"><p class="hint" style="margin:0 0 8px">友だちがシェアした診断結果です</p>
<div class="imgbox"><img id="resImg" alt="${esc(t.name)}の結果画像"></div>
<h2 style="margin-top:18px">「${esc(t.name)}」でした</h2><p class="lead">${esc(t.catch)}</p>
<p>あなたはどのタイプ？ ${cfg.questions.length}つの質問で、自分に合った学び方がわかります。</p>
<button class="btn wide" data-act="startFromShare">あなたも診断する（約1分）</button>
<p class="hint" style="margin-top:12px">このページから始めた診断は、管理画面で流入元「シェア経由」として記録されます。</p></div>`;
}
function startDiag() {
  const cfg = activeCfg();
  if (V.preview) { V.pp = { q: 0, ans: [], v: 'preview' }; }
  else {
    const rec = { id: 'R-' + (20001 + S.own.length), ts: Date.now(), v: latest().v, ans: [], done: false, src: V.fromShare ? 'シェア経由' : '直接', nick: '', share: '', line: false, own: true };
    S.own.push(rec);
    S.progress = { q: 0, ans: [], v: rec.v, rid: rec.id };
    V.fromShare = false; save();
  }
  V.nick = ''; V.mail = ''; V.size = null;
  V.screen = cfg.questions.length ? 'q' : 'start'; paint();
}
function afterAnswers() { V.screen = S.settings.pii === 'none' ? 'calc' : 'info'; paint(); if (V.screen === 'calc') setTimeout(doSave, 900); }
function doSave() {
  if (V.screen !== 'calc') return;
  if (!V.preview && S.settings.netErr && !V.retried) { V.screen = 'error'; paint(); return; }
  V.retried = false;
  const p = curP(), cfg = V.preview ? S.draft : cfgOf(p.v), j = judge(cfg, p.ans);
  if (V.preview) { V.plast = { ...j, nick: V.nick, v: 'preview' }; }
  else {
    const rec = ownRec(p.rid);
    if (rec) Object.assign(rec, { ans: p.ans.slice(), done: true, type: j.main, sub: j.sub, nick: V.nick, mail: V.mail });
    S.last = { ...j, rid: p.rid, v: p.v, nick: V.nick };
    S.progress = null; save();
    check('answer');
  }
  V.screen = 'result'; paint();
}
function shareModal(k) {
  const r = V.preview ? V.plast : S.last, cfg = V.preview ? S.draft : cfgOf(r.v), t = tOf(cfg, r.main);
  const url = `https://shindan.example.jp/r/${r.main}`, text = `私の学び方タイプは「${t.name}」でした。${t.catch} #まなびタイプ診断`;
  const label = SHARES.find(s => s[0] === k)[1];
  if (!V.preview) { const rec = ownRec(r.rid); if (rec) { rec.share = label; save(); } }
  check('share');
  if (k === 'copy') { copyText(url, 'リンクをコピーしました'); return; }
  const links = {
    x: `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    line: `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}`,
    fb: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
  };
  const ig = k === 'ig';
  modal(`<h3>${esc(label)}でのシェア</h3>
<p class="hint">${ig ? 'Instagramはリンク付きの投稿ができないため、ストーリーズ用の縦長画像を保存して共有する流れにします。' : '投稿されたときの見え方です。リンクを貼ると、自動で作られた結果画像が表示されます。'}</p>
<div class="post"><div class="who"><i></i>あなたのアカウント</div>${ig ? '' : `<div>${esc(text)}</div>`}
<div class="ogp" ${ig ? 'style="max-width:260px;margin-inline:auto"' : ''}><img id="shImg" alt="シェアされる画像">${ig ? '' : `<div>shindan.example.jp<br><b style="color:var(--ink)">${esc(t.name)}｜まなびタイプ診断</b></div>`}</div></div>
<div class="row" style="margin-top:14px">${ig ? '<button class="btn" data-act="saveSh">画像を保存する</button>' : `<a class="btn" href="${links[k]}" target="_blank" rel="noopener">${esc(label)}の投稿画面を開く</a>`}<button class="btn sub" data-act="closeModal">閉じる</button></div>
<p class="hint" style="margin-top:12px">シェアボタンが押された回数は、管理画面の「シェア率」に記録されます。体験版のため、リンク先は仮のURLです。</p>`);
  drawImg(cfg, r, { ...S.settings.img, size: ig ? 'story' : 'ogp' }).then(u => { const im = $('#shImg'); if (im) { im.src = u; V.shUrl = u; } });
}
function lineModal(typeId, test) {
  const cfg = test ? latest().cfg : (V.preview ? S.draft : cfgOf(S.last.v)), t = tOf(cfg, typeId), L = S.settings.line;
  const tag = L.tags[t.id] || t.tag, msg = L.msgs[t.id] || t.msg, tool = LINE_TOOLS[L.tool] || LINE_TOOLS.lstep;
  modal(`<h3>${test ? 'LINE連携のテスト表示' : 'LINEで特典を受け取る'}</h3>
<div class="grid2" style="gap:20px">
<div><dl class="kv"><dt>連携方式</dt><dd>${esc(tool[0])}</dd><dt>友だち追加URL</dt><dd>https://example.jp/line/${esc(t.id)}</dd><dt>付与するタグ</dt><dd><span class="pill g">${esc(tag)}</span></dd><dt>流入経路</dt><dd>診断結果ページ</dd></dl>
<p class="hint">${esc(tool[1])}</p></div>
<div class="lchat" id="lchat"><div class="lh">${esc(L.account)}　○○学院</div>
<div style="padding:30px 16px;text-align:center;color:#fff"><p style="margin:0 0 12px;font-weight:700">友だち追加すると、ここにメッセージが届きます</p><button class="btn line" data-act="lineAdd" data-t="${esc(t.id)}" data-test="${test ? 1 : ''}">友だち追加する（体験）</button></div></div>
</div>`, true);
}
function lineAdd(el) {
  const test = !!el.dataset.test, cfg = test ? latest().cfg : (V.preview ? S.draft : cfgOf(S.last.v)), t = tOf(cfg, el.dataset.t), L = S.settings.line;
  const msg = L.msgs[t.id] || t.msg;
  $('#lchat').innerHTML = `<div class="lh">${esc(L.account)}　○○学院</div>
<div class="lmsg"><i>学</i><div>友だち追加ありがとうございます。○○学院です。</div></div>
<div class="lmsg"><i>学</i><div>${esc(msg)}</div></div>
<div class="lmsg"><i>学</i><div class="card"><b>${esc(t.gift)}</b><span>${esc(t.name)}向けの特典です</span><u>受け取る</u></div></div>`;
  if (!test && !V.preview && S.last) { const rec = ownRec(S.last.rid); if (rec) { rec.line = true; save(); } check('line'); }
  toast(`タグ「${L.tags[t.id] || t.tag}」を付与しました`);
}

/* ---------- admin ---------- */
const NAV = [['admin', 'dash', 'ダッシュボード'], ['admin-responses', 'responses', '回答一覧'], ['admin-questions', 'questions', '設問・タイプ'], ['admin-rules', 'rules', '判定ルール'], ['admin-image', 'image', '結果画像'], ['admin-line', 'line', 'LINE連携'], ['admin-ai', 'ai', '知識AI'], ['admin-settings', 'settings', '公開設定']];
function renderAdmin(h) {
  if (!S.role) return renderLogin();
  const page = h === 'admin' ? 'dash' : h.slice(6);
  view.innerHTML = `<div class="admin"><nav class="anav" aria-label="管理メニュー"><div class="who">${S.role === 'admin' ? '管理者' : '閲覧のみ'}としてログイン中<br>admin@example.jp<br><button class="backlink" data-act="logout" style="padding:4px 0;min-height:32px">ログアウト</button></div>
${NAV.map(([hh, k, l]) => `<a href="#${hh}" ${k === page ? 'aria-current="page"' : ''}><span>${l}</span>${k === 'questions' && S.draft && dirty() ? '<span class="pill p">下書き</span>' : ''}</a>`).join('')}</nav><div class="amain" id="amain"></div></div>`;
  V.onSet = null;
  (PAGES[page] || PAGES.dash)();
}
function renderLogin() {
  view.innerHTML = `<div class="login"><h1>管理画面</h1><p class="lead" style="color:var(--mute)">体験用のメールアドレスとパスワードを入力済みです。そのまま「ログイン」を押してください。</p>
<form id="loginForm" novalidate>
<label class="f" for="lid">メールアドレス</label><input id="lid" type="email" value="admin@example.jp" autocomplete="username">
<label class="f" for="lpw">パスワード</label><input id="lpw" type="password" value="demo1234" autocomplete="current-password">
<label class="f" for="lrole">権限（体験版では切り替えられます）</label><select id="lrole"><option value="admin">管理者（すべて編集できる）</option><option value="viewer">閲覧のみ（スタッフ向け）</option></select>
<p class="notice w" id="lerr" hidden></p>
<button class="btn wide" style="margin-top:18px">ログイン</button>
<p class="hint" style="margin-top:12px">パスワードを5回続けて間違えると、一時的にロックされます。本番では2段階認証も追加できます。</p></form></div>`;
}
const amain = () => $('#amain');
const dirty = () => S.draft && JSON.stringify(S.draft) !== JSON.stringify(latest().cfg);

/* dashboard */
function dayStart(ts) { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
function pDash() {
  const A = V.ad, now = Date.now();
  const from = A.period === 'all' ? 0 : dayStart(now - (Number(A.period) - 1) * 864e5);
  const R = allRecs().filter(r => r.ts >= from && (A.ver === 'all' || String(r.v) === A.ver));
  const done = R.filter(r => r.done), sh = done.filter(r => r.share), ln = done.filter(r => r.line);
  const cfg = A.ver === 'all' ? latest().cfg : cfgOf(Number(A.ver));
  const first = R.length ? dayStart(Math.min(...R.map(r => r.ts))) : dayStart(now);
  const startDay = A.period === 'all' ? first : from, days = [];
  for (let t = startDay; t <= now; t = dayStart(t + 36 * 36e5)) days.push({ t, key: localDate(new Date(t)), s: 0, d: 0, l: 0, src: {} });
  const idx = Object.fromEntries(days.map((d, i) => [d.key, i]));
  R.forEach(r => { const d = days[idx[localDate(new Date(r.ts))]]; if (!d) return; d.s++; d.src[r.src] = (d.src[r.src] || 0) + 1; if (r.done) d.d++; if (r.done && r.line) d.l++; });
  V.days = days;
  const steps = [['診断を開始', R.length]].concat(cfg.questions.map((q, i) => [`設問${i + 1}`, R.filter(r => r.ans.length >= i + 1).length, q.text]));
  let hot = -1, hotDrop = 0;
  steps.forEach((s, i) => { if (i) { const dr = steps[i - 1][1] - s[1]; if (dr > hotDrop) { hotDrop = dr; hot = i; } } });
  const types = cfg.types.map(t => ({ t, n: done.filter(r => r.type === t.id).length, l: done.filter(r => r.type === t.id && r.line).length }));
  const srcs = {}; R.forEach(r => srcs[r.src] = (srcs[r.src] || 0) + 1);
  const srcArr = Object.entries(srcs).sort((a, b) => b[1] - a[1]);
  const per = A.period === 'all' ? '全期間' : `直近${A.period}日`;
  const typeMax = Math.max(1, ...types.map(x => x.n));
  amain().innerHTML = `<h1>ダッシュボード</h1>
<p class="lead">${per}で${R.length.toLocaleString()}人が診断を始め、${done.length.toLocaleString()}人が結果まで進みました。結果を見た人の${pct(ln.length, done.length)}%がLINEに登録しています。</p>
<div class="filters"><select id="fPeriod" data-bind="ad" data-k="period" aria-label="期間"><option value="7">直近7日</option><option value="30">直近30日</option><option value="all">全期間</option></select>
<select id="fVer" data-bind="ad" data-k="ver" aria-label="設問の版"><option value="all">すべての版</option>${S.versions.map(v => `<option value="${v.v}">v${v.v}（${fmtD(v.date)}〜）</option>`).join('')}</select>
<span class="note-s">表示中の数値は見本データです。あなたの回答も反映されます。</span></div>
${R.length ? `<div class="kpis">
<div class="kpi"><span>診断の開始</span><b>${R.length.toLocaleString()}</b><small>人</small></div>
<div class="kpi"><span>完了率</span><b>${pct(done.length, R.length)}%</b><small>結果まで進んだ人 ${done.length.toLocaleString()}人</small></div>
<div class="kpi"><span>シェア率</span><b>${pct(sh.length, done.length)}%</b><small>シェアボタンを押した人 ${sh.length}人</small></div>
<div class="kpi"><span>LINE登録率</span><b>${pct(ln.length, done.length)}%</b><small>結果画面から登録 ${ln.length}人</small></div></div>
<h2>日別の完了数</h2><div class="chart panel" style="padding:12px 8px 4px"><svg id="trend" role="img" aria-label="日別の完了数の推移"></svg><div class="tip" id="tip" hidden></div></div>
<div class="grid2"><div><h2>設問ごとの離脱</h2>
${steps.map((s, i) => `<div class="hbar ${i === hot ? 'hot' : ''}" title="${esc(s[2] || '')}"><span class="lb">${esc(s[0])}</span><div class="tr"><i style="width:${R.length ? s[1] / R.length * 100 : 0}%"></i></div><b>${s[1]}${i ? `（−${pct(steps[i - 1][1] - s[1], steps[i - 1][1])}%）` : ''}</b></div>`).join('')}
${hot > 0 ? `<p class="notice w">離脱が最も多いのは「${esc(steps[hot][0])}：${esc(steps[hot][2])}」です。${A.ver === 'all' ? '版を v1 と v2 で切り替えると、文章を変える前と後を比べられます。' : ''}</p>` : ''}</div>
<div><h2>タイプの分布</h2>${types.map(x => `<div class="hbar"><span class="lb"><span class="dot" style="background:${col(x.t.color)}"></span>${esc(x.t.name)}</span><div class="tr"><i style="width:${x.n / typeMax * 100}%;background:${col(x.t.color)}"></i></div><b>${x.n}（${pct(x.n, done.length)}%）</b></div>`).join('')}</div>
<div><h2>タイプ別のLINE登録率</h2>${types.map(x => `<div class="hbar"><span class="lb">${esc(x.t.name)}</span><div class="tr"><i style="width:${pct(x.l, x.n)}%"></i></div><b>${pct(x.l, x.n)}%</b></div>`).join('')}
<p class="hint">登録率が低いタイプは、特典の内容や結果画面の文章を見直す候補になります。</p></div>
<div><h2>流入元</h2>${srcArr.map(([k, n]) => `<div class="hbar"><span class="lb">${esc(k)}</span><div class="tr"><i style="width:${n / srcArr[0][1] * 100}%"></i></div><b>${n}（${pct(n, R.length)}%）</b></div>`).join('')}</div></div>`
    : '<div class="panel"><b>この条件の回答はまだありません。</b><p class="hint">期間や版を切り替えてください。新しい版を公開した直後は、回答が集まるまで空になります。</p></div>'}`;
  $('#fPeriod').value = A.period; $('#fVer').value = A.ver;
  if (R.length) { drawTrend(); trendRO.observe($('#trend')); }
}
const trendRO = new ResizeObserver(() => drawTrend());
function drawTrend() {
  const svg = $('#trend'); if (!svg || !V.days) return;
  const W = svg.clientWidth || 600, H = 240, pl = 34, pr = 14, pt = 34, pb = 26, days = V.days;
  const max = Math.max(4, ...days.map(d => d.d)), top = Math.ceil(max / 10) * 10;
  const X = i => pl + (days.length < 2 ? (W - pl - pr) / 2 : i * (W - pl - pr) / (days.length - 1)), Y = v => pt + (H - pt - pb) * (1 - v / top);
  const md = s => { const [, m, d] = s.split('-'); return `${+m}/${+d}`; };
  const pts = days.map((d, i) => `${X(i)},${Y(d.d)}`).join(' ');
  let peak = 0; days.forEach((d, i) => { if (d.d > days[peak].d) peak = i; });
  const pd = days[peak], topSrc = Object.entries(pd.src).sort((a, b) => b[1] - a[1])[0];
  const px = Math.min(Math.max(X(peak), pl + 90), W - pr - 90);
  const vmarks = S.versions.slice(1).map(v => ({ v, i: days.findIndex(d => d.key === v.date) })).filter(o => o.i >= 0);
  const lbl = [0, Math.floor((days.length - 1) / 2), days.length - 1].filter((v, i, a) => a.indexOf(v) === i);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = `${[0, top / 2, top].map(v => `<line x1="${pl}" x2="${W - pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="13" fill="var(--mute)">${v}</text>`).join('')}
${vmarks.map(o => `<line x1="${X(o.i)}" x2="${X(o.i)}" y1="${pt - 6}" y2="${H - pb}" stroke="var(--mute)" stroke-dasharray="4 4"/><text x="${X(o.i) + 5}" y="${H - pb - 6}" font-size="13" fill="var(--mute)">v${o.v.v} 公開</text>`).join('')}
<polygon points="${X(0)},${Y(0)} ${pts} ${X(days.length - 1)},${Y(0)}" fill="var(--brand)" opacity=".12"/>
<polyline points="${pts}" fill="none" stroke="var(--brand)" stroke-width="2" stroke-linejoin="round"/>
${pd.d ? `<circle cx="${X(peak)}" cy="${Y(pd.d)}" r="5" fill="var(--brand)" stroke="var(--card)" stroke-width="2"/><text x="${px}" y="${Math.max(16, Y(pd.d) - 12)}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">最多 ${md(pd.key)}：${pd.d}件${topSrc ? `（${esc(topSrc[0])}経由 ${pct(topSrc[1], pd.s)}%）` : ''}</text>` : ''}
${lbl.map(i => `<text x="${X(i)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : i === days.length - 1 ? 'end' : 'middle'}" font-size="13" fill="var(--mute)">${md(days[i].key)}</text>`).join('')}
<line id="cross" x1="0" x2="0" y1="${pt}" y2="${H - pb}" stroke="var(--ink)" opacity="0"/>
<rect x="${pl}" y="0" width="${W - pl - pr}" height="${H}" fill="transparent" id="hit"/>`;
  const tip = $('#tip'), cross = $('#cross'), hit = $('#hit');
  const move = e => {
    const b = svg.getBoundingClientRect(), mx = (e.touches ? e.touches[0].clientX : e.clientX) - b.left;
    const i = Math.max(0, Math.min(days.length - 1, Math.round((mx - pl) / ((W - pl - pr) / Math.max(1, days.length - 1)))));
    const d = days[i];
    cross.setAttribute('x1', X(i)); cross.setAttribute('x2', X(i)); cross.setAttribute('opacity', '.35');
    tip.hidden = false; tip.style.left = Math.min(Math.max(X(i), 90), W - 90) + 'px'; tip.style.top = (Y(d.d) + 12) + 'px';
    tip.innerHTML = `<b>${md(d.key)}</b>　開始 ${d.s}　完了 ${d.d}　LINE登録 ${d.l}`;
  };
  hit.addEventListener('mousemove', move); hit.addEventListener('touchstart', move, { passive: true });
  hit.addEventListener('mouseleave', () => { tip.hidden = true; cross.setAttribute('opacity', '0'); });
}

/* responses */
function filteredRecs() {
  const F = V.rf;
  return allRecs().filter(r =>
    (!F.q || r.id.includes(F.q) || (r.nick || '').includes(F.q)) && (!F.type || r.type === F.type) &&
    (!F.st || (F.st === 'done' ? r.done : !r.done)) && (!F.ver || String(r.v) === F.ver) && (!F.src || r.src === F.src) && (!F.mine || r.own)
  ).sort((a, b) => b.ts - a.ts);
}
function pResp() {
  const cfg = latest().cfg, srcs = [...new Set(allRecs().map(r => r.src))];
  amain().innerHTML = `<h1>回答一覧</h1><p class="lead">回答した日時・タイプ・流入元・シェアやLINE登録の有無を確認できます。行を押すと、回答の内容が表示されます。</p>
<div class="filters">
<input type="text" id="rq" placeholder="IDまたはニックネームで検索" data-bind="rf" data-k="q" value="${esc(V.rf.q)}" aria-label="検索" style="max-width:240px">
<select id="rtype" data-bind="rf" data-k="type" aria-label="タイプ"><option value="">すべてのタイプ</option>${cfg.types.map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}</select>
<select id="rst" data-bind="rf" data-k="st" aria-label="状態"><option value="">すべての状態</option><option value="done">完了</option><option value="drop">途中で離脱</option></select>
<select id="rver" data-bind="rf" data-k="ver" aria-label="版"><option value="">すべての版</option>${S.versions.map(v => `<option value="${v.v}">v${v.v}</option>`).join('')}</select>
<select id="rsrc" data-bind="rf" data-k="src" aria-label="流入元"><option value="">すべての流入元</option>${srcs.map(s => `<option>${esc(s)}</option>`).join('')}</select>
<button class="btn sm ${V.rf.mine ? '' : 'sub'}" data-act="mineOnly" aria-pressed="${V.rf.mine}">あなたの回答だけ</button>
<button class="btn sm ghost" data-act="csv">CSVで出力</button></div>
<div id="rtable"></div>`;
  ['rtype', 'rst', 'rver', 'rsrc'].forEach((id, i) => $('#' + id).value = V.rf[['type', 'st', 'ver', 'src'][i]]);
  pRespTable();
}
function pRespTable() {
  const R = filteredRecs(), pages = Math.max(1, Math.ceil(R.length / 20));
  V.page = Math.min(V.page, pages);
  const rows = R.slice((V.page - 1) * 20, V.page * 20);
  $('#rtable').innerHTML = `<p class="hint">条件に合う回答：${R.length.toLocaleString()}件${S.own.length ? '　／　色付きの行は、この体験版であなたが回答したものです' : '　／　診断に答えると、ここに表示されます'}</p>
<div class="scroll"><table class="stack"><thead><tr><th>日時</th><th>回答ID</th><th>状態</th><th>タイプ</th><th>流入元</th><th>シェア</th><th>LINE</th></tr></thead><tbody>
${rows.map(r => { const t = r.type ? tOf(cfgOf(r.v), r.type) : null; return `<tr class="click ${r.own ? 'mine' : ''}" data-act="openRec" data-id="${esc(r.id)}" tabindex="0"><td>${fmtDT(r.ts)}</td><td>${esc(r.id)}${r.own ? ' <span class="pill g">あなた</span>' : ''}</td><td>${r.done ? '完了' : `<span class="pill w">設問${r.ans.length + 1}で離脱</span>`}</td><td>${t ? `<span class="dot" style="background:${col(t.color)}"></span>${esc(t.name)}` : '—'}</td><td>${esc(r.src)}</td><td>${esc(r.share || '—')}</td><td>${r.line ? '登録' : '—'}</td></tr>`; }).join('') || '<tr><td colspan="7">条件に合う回答はありません。</td></tr>'}
</tbody></table></div>
<div class="pager"><button class="btn sm sub" data-act="page" data-d="-1" ${V.page <= 1 ? 'disabled' : ''}>前へ</button><span>${V.page} / ${pages}ページ</span><button class="btn sm sub" data-act="page" data-d="1" ${V.page >= pages ? 'disabled' : ''}>次へ</button></div>`;
}
function openRec(id) {
  const r = allRecs().find(x => x.id === id); if (!r) return;
  const cfg = cfgOf(r.v), j = r.done ? judge(cfg, r.ans) : null, mx = j ? Math.max(1, ...Object.values(j.sc)) : 1;
  if (r.own) check('mine');
  const shown = cfg.questions.slice(0, r.done ? cfg.questions.length : r.ans.length + 1);
  drawer.innerHTML = `<button class="mclose" data-act="closeDrawer" aria-label="閉じる">×</button><h3 style="font-size:20px">回答の詳細</h3>
<div class="row" style="margin:8px 0"><span class="pill">${esc(r.id)}</span>${r.own ? '<span class="pill g">あなたの回答</span>' : ''}${r.done ? '<span class="pill g">完了</span>' : `<span class="pill w">設問${r.ans.length + 1}で離脱</span>`}</div>
<dl class="kv"><dt>回答日時</dt><dd>${fmtDT(r.ts)}</dd><dt>設問の版</dt><dd>v${r.v}</dd><dt>ニックネーム</dt><dd>${esc(r.nick || '未入力')}</dd>${r.mail ? `<dt>メール</dt><dd>${esc(r.mail)}</dd>` : ''}<dt>流入元</dt><dd>${esc(r.src)}</dd><dt>シェア</dt><dd>${esc(r.share || 'なし')}</dd><dt>LINE登録</dt><dd>${r.line ? 'あり' : 'なし'}</dd>${r.type ? `<dt>タイプ</dt><dd>${esc(tOf(cfg, r.type).name)}</dd>` : ''}</dl>
<h3 style="font-size:17px;margin-top:18px">回答内容</h3><ol style="padding-left:1.3em">${shown.map((q, i) => `<li style="margin-bottom:8px"><span class="hint">${esc(q.text)}</span><br><b>${i < r.ans.length ? esc(q.choices[r.ans[i]]?.t || '') : '（ここで離脱）'}</b></li>`).join('')}</ol>
${j ? `<h3 style="font-size:17px;margin-top:18px">タイプ別のスコア</h3>${cfg.types.map(k => `<div class="sbar"><span>${esc(k.name)}</span><div class="tr"><i style="width:${(j.sc[k.id] || 0) / mx * 100}%;background:${col(k.color)}"></i></div><em>${j.sc[k.id] || 0}</em></div>`).join('')}${j.tied.length > 1 ? `<p class="hint">同点：${j.tied.map(i => esc(tOf(cfg, i).name)).join('・')}</p>` : ''}` : ''}
<div id="delArea" style="margin-top:22px"><button class="btn warn sm" data-act="delRec" data-id="${esc(r.id)}" ${dis()}>この回答を削除</button><p class="hint">本人から削除の依頼があったときの操作です。削除すると、集計からも外れます。</p></div>`;
  drawer.hidden = false;
}
function csvOf(R) {
  const cell = v => { v = String(v ?? ''); return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
  const maxQ = Math.max(...S.versions.map(v => v.cfg.questions.length));
  const head = ['回答ID', '回答日時', '版', '状態', 'タイプ', 'サブタイプ', 'ニックネーム', '流入元', 'シェア', 'LINE登録'].concat(Array.from({ length: maxQ }, (_, i) => `設問${i + 1}`));
  const lines = R.map(r => { const c = cfgOf(r.v); return [r.id, new Date(r.ts).toLocaleString('ja-JP'), 'v' + r.v, r.done ? '完了' : '離脱', r.type ? tOf(c, r.type).name : '', r.sub ? tOf(c, r.sub).name : '', r.nick, r.src, r.share, r.line ? 'あり' : 'なし'].concat(Array.from({ length: maxQ }, (_, i) => i < r.ans.length ? (c.questions[i]?.choices[r.ans[i]]?.t || '') : '')).map(cell).join(','); });
  return [head.join(',')].concat(lines).join('\n');
}

/* questions */
function ensureDraft() { if (!S.draft) { S.draft = clone(latest().cfg); save(); } }
function issues(d) {
  const out = [];
  if (d.questions.length < 3) out.push(['e', '設問は3問以上必要です。']);
  d.questions.forEach((q, i) => {
    if (!q.text.trim()) out.push(['e', `設問${i + 1}の文章が入力されていません。`]);
    if (q.choices.length < 2) out.push(['e', `設問${i + 1}の選択肢は2つ以上必要です。`]);
    q.choices.forEach((c, k) => { if (!c.t.trim()) out.push(['e', `設問${i + 1}の選択肢${k + 1}が入力されていません。`]); });
  });
  d.types.forEach(t => {
    if (!t.name.trim()) out.push(['e', 'タイプ名が入力されていないタイプがあります。']);
    const reach = d.questions.reduce((s, q) => s + Math.max(0, ...q.choices.map(c => Number(c.s[t.id]) || 0)), 0);
    if (!reach) out.push(['w', `「${t.name || '名前のないタイプ'}」は、どの選択肢にも点数が入っていないため、結果に出ません。`]);
  });
  return out;
}
function paintIssues() {
  const el = $('#issues'); if (!el) return;
  const is = issues(S.draft);
  el.innerHTML = is.length ? is.map(([l, m]) => `<div class="notice ${l === 'e' ? 'w' : ''}" style="${l === 'w' ? 'background:var(--pink);color:var(--pink-ink)' : ''}">${l === 'e' ? 'エラー' : '確認'}：${esc(m)}</div>`).join('') : '<div class="notice g">入力内容に問題はありません。公開できる状態です。</div>';
  const dp = $('#dirtyPill'); if (dp) dp.innerHTML = dirty() ? '<span class="pill p">未公開の変更あり</span>' : '<span class="pill">変更なし</span>';
}
function pQs() {
  ensureDraft();
  const L = latest();
  amain().innerHTML = `<h1>設問・タイプ</h1>
<p class="lead">設問・選択肢・配点・タイプの文章を、この画面から変更できます。変更は下書きとして保存され、公開するまで利用者の画面には反映されません。</p>
${roBanner()}
<div class="panel row" style="justify-content:space-between"><div>公開中：<b>v${L.v}</b>（${fmtD(L.date)}）　<span id="dirtyPill"></span></div>
<div class="row"><button class="btn sub sm" data-act="preview">プレビューで確認</button><button class="btn sub sm" data-act="discardDraft" ${dis()}>変更を破棄</button><button class="btn sm" data-act="askPublish" ${dis()}>新しい版として公開</button></div></div>
<div id="issues"></div>
<div class="seg" style="max-width:360px;margin-top:18px" role="group" aria-label="編集する項目"><button type="button" data-act="qtab" data-k="q" aria-pressed="${V.qtab === 'q'}">設問（${S.draft.questions.length}）</button><button type="button" data-act="qtab" data-k="t" aria-pressed="${V.qtab === 't'}">タイプ（${S.draft.types.length}）</button></div>
<div id="qbody"></div>
<h2>版の履歴</h2><p class="hint">回答は、そのとき公開されていた版と一緒に保存されます。設問を変えても、過去の回答の集計は崩れません。</p>
<div class="scroll"><table class="stack"><thead><tr><th>版</th><th>公開日</th><th>変更内容</th><th>回答数</th><th></th></tr></thead><tbody>
${S.versions.slice().reverse().map(v => `<tr><td><b>v${v.v}</b>${v === L ? ' <span class="pill g">公開中</span>' : ''}</td><td>${fmtD(v.date)}</td><td>${esc(v.note)}</td><td>${allRecs().filter(r => r.v === v.v).length}</td><td><button class="btn sm sub" data-act="loadVer" data-v="${v.v}" ${dis()}>下書きに読み込む</button></td></tr>`).join('')}
</tbody></table></div>`;
  paintQBody(); paintIssues();
}
function paintQBody(openIdx) {
  const el = $('#qbody'), d = S.draft, ro = RO(), D_ = dis();
  const open = openIdx !== undefined ? [openIdx] : [...document.querySelectorAll('.qcard[open]')].map(e => +e.dataset.i);
  if (V.qtab === 'q') {
    el.innerHTML = d.questions.map((q, qi) => `<details class="qcard" data-i="${qi}" ${open.includes(qi) ? 'open' : ''}><summary><span id="qs${qi}">設問${qi + 1}：${esc(q.text) || '（未入力）'}</span>
<button class="btn sub sm" data-act="qMove" data-i="${qi}" data-d="-1" aria-label="上へ" ${qi === 0 || ro ? 'disabled' : ''}>↑</button><button class="btn sub sm" data-act="qMove" data-i="${qi}" data-d="1" aria-label="下へ" ${qi === d.questions.length - 1 || ro ? 'disabled' : ''}>↓</button><button class="btn sub sm" data-act="qDel" data-i="${qi}" ${D_}>削除</button></summary>
<div class="in"><label class="f" for="qt${qi}">設問文</label><textarea id="qt${qi}" data-bind="qtext" data-i="${qi}" ${D_} style="min-height:60px">${esc(q.text)}</textarea>
<label class="f">選択肢と配点</label><p class="hint" style="margin:0 0 6px">その選択肢を選んだときに、どのタイプに何点入るか（0〜3点）を設定します。</p>
<div class="scroll"><table class="mx"><thead><tr><th>選択肢</th>${d.types.map(t => `<th><span class="dot" style="background:${col(t.color)}"></span>${esc(shortName(t.name))}</th>`).join('')}<th></th></tr></thead><tbody>
${q.choices.map((c, ci) => `<tr><td><input type="text" id="c${qi}_${ci}" data-bind="ctext" data-i="${qi}" data-c="${ci}" value="${esc(c.t)}" aria-label="設問${qi + 1}の選択肢${ci + 1}" ${D_}></td>${d.types.map(t => `<td><input type="number" min="0" max="3" id="s${qi}_${ci}_${esc(t.id)}" data-bind="score" data-i="${qi}" data-c="${ci}" data-t="${esc(t.id)}" value="${Number(c.s[t.id]) || 0}" aria-label="${esc(t.name)}の点数" ${D_}></td>`).join('')}<td><button class="btn sub sm" data-act="cDel" data-i="${qi}" data-c="${ci}" ${q.choices.length <= 2 || ro ? 'disabled' : ''}>削除</button></td></tr>`).join('')}
</tbody></table></div><button class="btn ghost sm" style="margin-top:8px" data-act="cAdd" data-i="${qi}" ${q.choices.length >= 6 || ro ? 'disabled' : ''}>＋ 選択肢を追加</button></div></details>`).join('') +
      `<button class="btn ghost" data-act="qAdd" ${D_}>＋ 設問を追加</button>`;
  } else {
    const F = (ti, k, l, v, ta) => `<label class="f" for="t${ti}_${k}">${l}</label>${ta ? `<textarea id="t${ti}_${k}" data-bind="ttext" data-i="${ti}" data-k="${k}" ${D_}>${esc(v)}</textarea>` : `<input type="text" id="t${ti}_${k}" data-bind="ttext" data-i="${ti}" data-k="${k}" value="${esc(v)}" ${D_}>`}`;
    el.innerHTML = d.types.map((t, ti) => `<details class="qcard" data-i="${ti}" ${open.includes(ti) ? 'open' : ''}><summary><span class="dot" style="background:${col(t.color)}"></span><span id="ts${ti}">${esc(t.name) || '（未入力）'}</span><button class="btn sub sm" data-act="tDel" data-i="${ti}" ${d.types.length <= 2 || ro ? 'disabled' : ''}>削除</button></summary>
<div class="in">${F(ti, 'name', 'タイプ名', t.name)}${F(ti, 'catch', 'ひとこと', t.catch)}${F(ti, 'desc', '特徴の説明', t.desc, 1)}${F(ti, 'strengths', '強み（読点「、」で区切る）', (t.strengths || []).join('、'))}${F(ti, 'advice', '学びを伸ばすヒント', t.advice, 1)}${F(ti, 'gift', 'LINE特典の名前', t.gift)}
<label class="f" for="t${ti}_color">色</label><select id="t${ti}_color" data-bind="tcolor" data-i="${ti}" ${D_}>${COLOR_NAMES.map((n, i) => `<option value="${i}" ${t.color === i ? 'selected' : ''}>${n}</option>`).join('')}</select></div></details>`).join('') +
      `<button class="btn ghost" data-act="tAdd" ${d.types.length >= 8 || ro ? 'disabled' : ''}>＋ タイプを追加</button> <span class="hint">タイプは8つまで追加できます。</span>`;
  }
}
function diffList(a, b) {
  const out = [];
  if (a.questions.length !== b.questions.length) out.push(`設問の数：${a.questions.length}問 → ${b.questions.length}問`);
  b.questions.forEach((q, i) => {
    const o = a.questions.find(x => x.id === q.id);
    if (!o) out.push(`設問「${q.text}」を追加`);
    else {
      if (o.text !== q.text) out.push(`設問${i + 1}の文章を変更`);
      if (JSON.stringify(o.choices) !== JSON.stringify(q.choices)) out.push(`設問${i + 1}の選択肢・配点を変更`);
    }
  });
  a.questions.forEach(q => { if (!b.questions.find(x => x.id === q.id)) out.push(`設問「${q.text}」を削除`); });
  b.types.forEach(t => { const o = a.types.find(x => x.id === t.id); if (!o) out.push(`タイプ「${t.name}」を追加`); else if (JSON.stringify(o) !== JSON.stringify(t)) out.push(`タイプ「${t.name}」の内容を変更`); });
  a.types.forEach(t => { if (!b.types.find(x => x.id === t.id)) out.push(`タイプ「${t.name}」を削除`); });
  if (!out.length && JSON.stringify(a) !== JSON.stringify(b)) out.push('設問の順番を変更');
  return out;
}
function withUndo(fn, msg) { V.undo = clone(S.draft); fn(); save(); paintQBody(); paintIssues(); toast(msg, { label: '元に戻す', act: 'undo' }); }

/* rules */
let tieEx = null;
function tieExample() {
  const cfg = latest().cfg, r = rng(7);
  if (tieEx && tieEx.cfg === JSON.stringify(cfg)) return tieEx.ans;
  let ans = null;
  for (let k = 0; k < 800 && !ans; k++) {
    const a = cfg.questions.map(q => Math.floor(r() * q.choices.length));
    if (judge(cfg, a, 'order').tied.length === 2) ans = a;
  }
  tieEx = { cfg: JSON.stringify(cfg), ans };
  return ans;
}
function pRules() {
  const cfg = latest().cfg, s = S.settings, ex = tieExample();
  const j = ex && judge(cfg, ex);
  const ids = s.prio.filter(id => cfg.types.some(t => t.id === id)).concat(cfg.types.map(t => t.id).filter(id => !s.prio.includes(id)));
  amain().innerHTML = `<h1>判定ルール</h1><p class="lead">点数が同じタイプが複数あったときの決め方と、結果画面に表示する内容を設定します。変更はすぐに反映されます。</p>${roBanner()}
<div class="grid2"><div><div class="panel"><h2 style="margin-top:0">同点のときの判定</h2>
${TIES.map(([k, l, d]) => `<label class="row" style="align-items:flex-start;margin:12px 0;flex-wrap:nowrap"><input type="radio" name="tie" value="${k}" data-bind="set" data-k="tie" ${s.tie === k ? 'checked' : ''} ${dis()} style="width:20px;height:20px;margin-top:4px;flex:none"><span><b>${l}</b><br><span class="hint">${d}</span></span></label>`).join('')}</div>
<div class="panel"><h2 style="margin-top:0">結果画面の表示</h2><label class="row" style="flex-wrap:nowrap"><input type="checkbox" data-bind="set" data-k="showSub" ${s.showSub ? 'checked' : ''} ${dis()} style="width:20px;height:20px;flex:none"> 「もう一つの傾向（2番目に高いタイプ）」を表示する</label></div></div>
<div><div class="panel"><h2 style="margin-top:0">優先順位</h2><p class="hint">「優先順位で決める」のときに使います。上にあるタイプほど優先されます。</p>
${ids.map((id, i) => { const t = tOf(cfg, id); return `<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)"><span><b style="display:inline-block;width:1.6em">${i + 1}</b><span class="dot" style="background:${col(t.color)}"></span>${esc(t.name)}</span><span class="row" style="gap:4px"><button class="btn sub sm" data-act="prio" data-id="${esc(id)}" data-d="-1" aria-label="上へ" ${i === 0 || RO() ? 'disabled' : ''}>↑</button><button class="btn sub sm" data-act="prio" data-id="${esc(id)}" data-d="1" aria-label="下へ" ${i === ids.length - 1 || RO() ? 'disabled' : ''}>↓</button></span></div>`; }).join('')}</div>
${j ? `<div class="panel"><h2 style="margin-top:0">今の設定での判定例</h2><p class="hint">同点になる回答の例です。ルールを切り替えると、結果がどう変わるかを確認できます。</p>
<p>スコア：${j.tied.map(i => `${esc(tOf(cfg, i).name)} ${j.sc[i]}点`).join('、')}</p>
<p style="font-size:18px">判定結果：<b>${j.combo ? `${esc(tOf(cfg, j.main).name)} × ${esc(tOf(cfg, j.sub).name)}（複合タイプ）` : esc(tOf(cfg, j.main).name)}</b></p></div>` : ''}</div></div>`;
  V.onSet = k => { if (k === 'tie' || k === 'showSub') { if (k === 'tie') check('rule'); pRules(); } };
}

/* image */
function pImage() {
  const cfg = latest().cfg, s = S.settings.img;
  if (!V.pvType || !cfg.types.some(t => t.id === V.pvType)) V.pvType = cfg.types[0].id;
  amain().innerHTML = `<h1>結果画像</h1><p class="lead">SNSでシェアされる画像を、タイプごとに自動で作ります。社内のデザイナーが作ったテンプレートに差し替えることもできます。</p>${roBanner()}
<div class="grid2"><div class="panel">
<label class="f">テンプレート</label><div class="seg" role="group" aria-label="テンプレート"><button type="button" data-act="setv" data-k="img.tpl" data-v="card" aria-pressed="${s.tpl === 'card'}" ${dis()}>カード型</button><button type="button" data-act="setv" data-k="img.tpl" data-v="bold" aria-pressed="${s.tpl === 'bold'}" ${dis()}>全面カラー型</button></div>
<label class="f" for="isize">標準のサイズ</label><select id="isize" data-bind="set" data-k="img.size" ${dis()}><option value="ogp">横長 1200×630（X・Facebook・LINE）</option><option value="square">正方形 1080×1080</option><option value="story">縦長 1080×1920（ストーリーズ）</option></select>
<label class="row" style="margin-top:14px;flex-wrap:nowrap"><input type="checkbox" data-bind="set" data-k="img.nick" ${s.nick ? 'checked' : ''} ${dis()} style="width:20px;height:20px;flex:none"> ニックネームを入れる</label>
<label class="row" style="margin-top:8px;flex-wrap:nowrap"><input type="checkbox" data-bind="set" data-k="img.scores" ${s.scores ? 'checked' : ''} ${dis()} style="width:20px;height:20px;flex:none"> タイプ別のスコアを入れる</label>
<label class="f" for="pvt">プレビューするタイプ</label><select id="pvt" data-bind="pv" data-k="pvType">${cfg.types.map(t => `<option value="${esc(t.id)}" ${t.id === V.pvType ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}</select>
<label class="f" for="pvn">プレビュー用のニックネーム</label><input type="text" id="pvn" maxlength="10" data-bind="pv" data-k="pvNick" value="${esc(V.pvNick)}">
<p class="hint" style="margin-top:14px">タイプごとの画像は公開時に作って保存しておくため、アクセスが集中しても表示が遅くなりません。ニックネーム入りの画像は、その場で作ります。</p></div>
<div><div class="imgbox"><img id="pvImg" alt="結果画像のプレビュー"></div></div></div>`;
  $('#isize').value = s.size;
  drawPv();
  V.onSet = k => { if (k.startsWith('img.')) drawPv(); };
}
function drawPv() {
  const cfg = latest().cfg, ids = cfg.types.map(t => t.id), sc = {};
  ids.forEach((id, i) => sc[id] = id === V.pvType ? 12 : [7, 5, 9, 4, 6, 3, 8, 2][i % 8]);
  const tok = ++V.imgTok;
  drawImg(cfg, { main: V.pvType, sc, nick: V.pvNick }, S.settings.img).then(u => { const im = $('#pvImg'); if (im && tok === V.imgTok) im.src = u; });
}

/* line */
function pLine() {
  const cfg = latest().cfg, L = S.settings.line;
  amain().innerHTML = `<h1>LINE連携</h1><p class="lead">結果画面から公式LINEへの登録導線と、タイプ別のタグ・最初に届くメッセージを設定します。</p>${roBanner()}
<div class="panel"><div class="grid2" style="gap:16px"><div><label class="f" for="ltool" style="margin-top:0">連携方式</label><select id="ltool" data-bind="set" data-k="line.tool" ${dis()}>${Object.entries(LINE_TOOLS).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('')}</select><p class="hint" id="lhow">${esc((LINE_TOOLS[L.tool] || LINE_TOOLS.lstep)[1])}</p></div>
<div><label class="f" for="lacc" style="margin-top:0">LINE公式アカウントID</label><input type="text" id="lacc" data-bind="set" data-k="line.account" value="${esc(L.account)}" ${dis()}></div></div></div>
<h2>タイプ別の設定</h2>
<div class="scroll"><table class="stack"><thead><tr><th>タイプ</th><th>付与するタグ</th><th>友だち追加URL</th><th>最初に届くメッセージ</th><th></th></tr></thead><tbody>
${cfg.types.map(t => `<tr><td><span class="dot" style="background:${col(t.color)}"></span>${esc(t.name)}</td><td><input type="text" data-bind="ltag" data-t="${esc(t.id)}" value="${esc(L.tags[t.id] || t.tag)}" aria-label="${esc(t.name)}のタグ" ${dis()}></td><td style="font-size:13px;overflow-wrap:anywhere">https://example.jp/line/${esc(t.id)}</td><td><textarea data-bind="lmsg" data-t="${esc(t.id)}" aria-label="${esc(t.name)}のメッセージ" ${dis()}>${esc(L.msgs[t.id] || t.msg)}</textarea></td><td><button class="btn sm sub" data-act="lineTest" data-t="${esc(t.id)}">テスト表示</button></td></tr>`).join('')}
</tbody></table></div>
<p class="hint">タイプ別のLINE登録率は、ダッシュボードで確認できます。</p>`;
  $('#ltool').value = L.tool;
  V.onSet = k => { if (k === 'line.tool') $('#lhow').textContent = (LINE_TOOLS[S.settings.line.tool] || LINE_TOOLS.lstep)[1]; };
}

/* ai admin */
function pAI() {
  const A = S.settings.ai, ok = D.EVAL.filter(e => e[2]).length;
  check('ai_log');
  amain().innerHTML = `<h1>知識AI</h1><p class="lead">AIが参照する教材と、答え方のルールを管理します。答えられなかった質問は記録され、教材の追記や改善に使えます。</p>${roBanner()}
<h2>答えられなかった質問（${S.aiLog.length}件）</h2><p class="hint">教材に記載がなかった質問と、慎重に扱うテーマに当たった質問です。</p>
<div class="scroll"><table class="stack"><thead><tr><th>日時</th><th>質問</th><th>理由</th><th>対応</th></tr></thead><tbody>
${S.aiLog.map((l, i) => `<tr><td style="white-space:nowrap">${esc(l.at)}</td><td>${esc(l.q)}</td><td><span class="pill ${l.why === '慎重に扱うテーマ' ? 'w' : 'p'}">${esc(l.why)}</span></td><td><select data-bind="logSt" data-i="${i}" aria-label="対応状況" ${dis()} style="min-width:150px">${['未対応', '教材に追記する', '対応不要'].map(o => `<option ${(l.st || '未対応') === o ? 'selected' : ''}>${o}</option>`).join('')}</select></td></tr>`).join('')}
</tbody></table></div>
<h2>参照している教材</h2>
<div class="scroll"><table class="stack"><thead><tr><th>教材</th><th>ページ数</th><th>分割数</th><th>更新日</th><th>状態</th></tr></thead><tbody>
${S.aiDocs.map(d => `<tr><td>『${esc(d.title)}』</td><td>${esc(d.pages)}</td><td>${d.status === 'ok' ? (D.CHUNKS.filter(c => c.doc === d.id).length || d.chunks || '—') : '—'}</td><td>${esc(d.updated)}</td><td>${d.status === 'ok' ? '<span class="pill g">反映済み</span>' : '<span class="pill p">読み込み中</span>'}</td></tr>`).join('')}
</tbody></table></div>
<div class="row" style="margin-top:10px"><label class="btn ghost sm" for="docUp" ${RO() ? 'style="opacity:.45;pointer-events:none"' : ''}>＋ 教材を追加（PDF・Word・テキスト）</label><input type="file" id="docUp" hidden accept=".pdf,.doc,.docx,.txt,.md" ${dis()}><span class="hint">体験版では、一覧への追加までを再現しています。</span></div>
<h2>答え方のルール</h2>
<div class="panel"><label class="f" for="arefuse" style="margin-top:0">教材に記載がないときの返答</label><textarea id="arefuse" data-bind="set" data-k="ai.refuse" ${dis()}>${esc(A.refuse)}</textarea>
<div class="grid2" style="gap:16px"><div><label class="f" for="alimit">1人あたり1日の質問回数の上限</label><input type="number" id="alimit" min="1" max="200" data-bind="set" data-k="ai.limit" value="${A.limit}" ${dis()}><p class="hint">上限を「1」にすると、上限に達したときの表示を確認できます。</p></div>
<div><label class="f" for="asens">慎重に扱うテーマ（読点「、」で区切る）</label><input type="text" id="asens" data-bind="set" data-k="ai.sensitive" value="${esc(A.sensitive)}" ${dis()}><p class="hint">該当する質問には答えず、専門家への相談を案内します。</p></div></div>
<label class="row" style="margin-top:12px;flex-wrap:nowrap"><input type="checkbox" data-bind="set" data-k="ai.cite" ${A.cite ? 'checked' : ''} ${dis()} style="width:20px;height:20px;flex:none"> 回答に、根拠となった教材の箇所を表示する</label></div>
<h2>公開前の精度チェック</h2><p class="hint">想定される質問と、正しく参照すべき箇所を用意して、公開前に確認します。下の表は見本です。</p>
<p style="font-size:18px">正しく答えられた質問：<b>${ok} / ${D.EVAL.length}</b>　<span class="pill w">要改善 ${D.EVAL.length - ok}件</span></p>
<div class="scroll"><table class="stack"><thead><tr><th>想定質問</th><th>期待する参照先</th><th>結果</th></tr></thead><tbody>
${D.EVAL.map(e => `<tr><td>${esc(e[0])}</td><td>${esc(e[1])}</td><td>${e[2] ? '<span class="pill g">正しく回答</span>' : '<span class="pill w">参照先が違う</span>'}</td></tr>`).join('')}</tbody></table></div>`;
}

/* settings */
function pSettings() {
  const s = S.settings;
  amain().innerHTML = `<h1>公開設定</h1><p class="lead">診断の公開状態や、取得する情報を設定します。変更はすぐに利用者の画面へ反映されます。</p>${roBanner()}
<div class="grid2"><div class="panel"><h2 style="margin-top:0">公開状態</h2>
${[['open', '公開中'], ['pause', '一時停止（メッセージを表示）'], ['period', '期間を指定して公開']].map(([k, l]) => `<label class="row" style="margin:8px 0;flex-wrap:nowrap"><input type="radio" name="status" value="${k}" data-bind="set" data-k="status" ${s.status === k ? 'checked' : ''} ${dis()} style="width:20px;height:20px;flex:none"> ${l}</label>`).join('')}
${s.status === 'pause' ? `<label class="f" for="pmsg">一時停止中に表示するメッセージ</label><textarea id="pmsg" data-bind="set" data-k="pauseMsg" ${dis()}>${esc(s.pauseMsg)}</textarea>` : ''}
${s.status === 'period' ? `<div class="grid2" style="gap:10px"><div><label class="f" for="pfrom">開始日</label><input type="date" id="pfrom" data-bind="set" data-k="from" value="${esc(s.from)}" ${dis()}></div><div><label class="f" for="pto">終了日</label><input type="date" id="pto" data-bind="set" data-k="to" value="${esc(s.to)}" ${dis()}></div></div><p class="hint">今日は ${fmtD(localDate())} です。終了日を昨日にすると「公開期間外」の表示を確認できます。</p>` : ''}
</div>
<div class="panel"><h2 style="margin-top:0">取得する情報</h2><label class="f" for="pii" style="margin-top:0">結果の前に入力してもらう項目</label><select id="pii" data-bind="set" data-k="pii" ${dis()}><option value="none">なし（すぐに結果を表示）</option><option value="nick">ニックネーム（任意）</option><option value="email">ニックネームとメールアドレス（任意・同意あり）</option></select>
<label class="f" for="rep">同じ端末での再受診</label><select id="rep" data-bind="set" data-k="repeat" ${dis()}><option value="allow">何度でも受けられる</option><option value="show">受診済みなら前回の結果を表示する</option></select>
<label class="f" for="ret">回答データの保存期間</label><select id="ret" data-bind="set" data-k="retention" ${dis()}><option value="6">6か月</option><option value="12">12か月</option><option value="24">24か月</option></select><p class="hint">期間を過ぎた回答は、ニックネームなどを消して統計だけを残します。</p></div>
<div class="panel"><h2 style="margin-top:0">動作の確認（体験版のみ）</h2><label class="row" style="flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" data-bind="set" data-k="netErr" ${s.netErr ? 'checked' : ''} ${dis()} style="width:20px;height:20px;flex:none;margin-top:3px"> <span>回答を保存するときに、通信エラーを発生させる<br><span class="hint">保存に失敗したときの画面と、再送信の流れを確認できます。</span></span></label>
<a class="btn sub sm" style="margin-top:12px" href="#diagnosis">診断画面で確認する</a></div></div>`;
  $('#pii').value = s.pii; $('#rep').value = s.repeat; $('#ret').value = s.retention;
  V.onSet = k => { if (k === 'status') pSettings(); };
}
const PAGES = { dash: pDash, responses: pResp, questions: pQs, rules: pRules, image: pImage, line: pLine, ai: pAI, settings: pSettings };

/* ---------- knowledge AI ---------- */
const OUTW = ['受講料', '料金', '値段', '価格', '返金', '支払', '分割', '割引', 'キャンペーン', '開催', '日程', '印刷', '解約', '経費', '領収書'];
function answerQ(q) {
  const A = S.settings.ai, t = q.replace(/\s+/g, ''), tl = t.toLowerCase();
  const sens = A.sensitive.split(/[、,]/).map(s => s.trim()).filter(Boolean).filter(w => t.includes(w));
  const hits = D.CHUNKS.map(c => ({ c, n: c.kw.filter(k => tl.includes(k.toLowerCase())).length })).filter(x => x.n).sort((a, b) => b.n - a.n);
  const top = hits.slice(0, hits[1] && (hits[1].n >= 2 || hits[1].n === hits[0].n) ? 2 : 1).map(x => x.c);
  const outw = OUTW.filter(w => t.includes(w));
  const tip = S.last && top.some(c => c.doc !== 'D') ? `診断結果が「${tOf(cfgOf(S.last.v), S.last.main).name}」のあなたへ：${D.TYPE_TIPS[S.last.main] || ''}` : '';
  if (sens.length) return { kind: 'care', why: '慎重に扱うテーマ', cites: top.map(c => c.id), paras: ['体調や治療に関わるご質問には、教材の範囲を超えるためお答えできません。気になる症状がある場合は、医療機関などの専門家にご相談ください。'].concat(top.length ? ['学習の進め方については、教材に次の記載があります。'].concat(top.map(c => c.ans)) : []) };
  if (!top.length && t.length < 8 && !outw.length) return { kind: 'clarify', paras: ['ご質問の内容を、もう少し詳しく教えてください。たとえば、次のようなご質問にお答えできます。'], sugs: D.AI_SAMPLES.slice(0, 3) };
  if (!top.length) return { kind: 'no', why: '資料に記載なし', paras: [A.refuse] };
  if (outw.length) return { kind: 'partial', why: '一部が資料に記載なし', cites: top.map(c => c.id), paras: top.map(c => c.ans).concat([`なお、「${outw[0]}」については教材に記載がないため、お答えできません。事務局へお問い合わせください。`]) };
  return { kind: 'ok', cites: top.map(c => c.id), paras: top.map(c => c.ans).concat(tip ? [tip] : []) };
}
function renderAI() {
  const n = S.last ? tOf(cfgOf(S.last.v), S.last.main).name : '';
  view.innerHTML = `<div class="ai"><section class="chat"><h1>教材アシスタント</h1>
<p style="color:var(--mute);margin:6px 0 0">○○学院の教材4冊をもとに回答します。教材に書かれていないことは、推測で答えません。</p>
${S.last ? `<p style="margin:10px 0 0"><span class="pill g">診断結果「${esc(n)}」に合わせたヒントを表示します</span></p>` : '<p class="hint" style="margin:10px 0 0">診断を受けると、タイプに合わせたヒントも表示されます。</p>'}
<div class="msgs" id="msgs" aria-live="polite"></div>
<div class="compose"><div class="sugs">${D.AI_SAMPLES.map(s => `<button type="button" data-act="ask" data-q="${esc(s)}">${esc(s)}</button>`).join('')}</div>
<form id="aiForm"><textarea id="aiq" maxlength="300" placeholder="教材について質問する（Enterで送信）" aria-label="質問"></textarea><button class="btn" id="aiSend" disabled>送信</button></form>
<div class="row" style="justify-content:space-between;margin-top:6px"><span class="hint" id="aiCnt"></span><button class="backlink" data-act="aiClear" style="min-height:32px;padding:0">会話をリセット</button></div></div></section>
<aside class="src" id="src"></aside></div>`;
  paintMsgs(); paintSrc(); aiCount();
}
function aiCount() {
  const el = $('#aiCnt'); if (!el) return;
  const L = S.settings.ai.limit, len = ($('#aiq')?.value || '').length;
  el.textContent = `本日の残り ${Math.max(0, L - S.aiCount)} / ${L}回　・　${len} / 300文字`;
}
function paintMsgs() {
  const el = $('#msgs'); if (!el) return;
  const cite = S.settings.ai.cite;
  const greet = '<div class="m a"><p>こんにちは。教材アシスタントです。学習の進め方や復習の方法、受講のルールなど、教材に書かれている内容についてお答えします。</p></div>';
  el.innerHTML = greet + S.chat.map((m, i) => m.role === 'u' ? `<div class="m u">${esc(m.text)}</div>` :
    m.pending ? '<div class="m a"><p class="hint">教材を確認しています…</p></div>' :
      `<div class="m a ${['no', 'care', 'limit'].includes(m.kind) ? 'no' : ''}">${m.paras.map(p => `<p>${esc(p)}</p>`).join('')}
${cite && m.cites && m.cites.length ? `<div>${m.cites.map(id => { const c = D.CHUNKS.find(x => x.id === id), d = D.DOCS.find(x => x.id === c.doc); return `<button class="cite" data-act="cite" data-id="${id}">『${esc(d.title)}』p.${c.p}</button>`; }).join('')}</div>` : ''}
${m.sugs ? `<div class="sugs" style="flex-wrap:wrap;margin-top:8px">${m.sugs.map(s => `<button type="button" data-act="ask" data-q="${esc(s)}">${esc(s)}</button>`).join('')}</div>` : ''}
${m.kind !== 'limit' ? `<div class="tools"><button data-act="fb" data-i="${i}" data-v="up" aria-pressed="${m.fb === 'up'}">役に立った</button><button data-act="fb" data-i="${i}" data-v="down" aria-pressed="${m.fb === 'down'}">役に立たなかった</button><button data-act="copyAns" data-i="${i}">コピー</button></div>` : ''}</div>`).join('');
  const last = el.lastElementChild; if (last && S.chat.length) last.scrollIntoView({ block: 'nearest' });
}
function paintSrc() {
  const el = $('#src'); if (!el) return;
  let hl = V.hl;
  if (!hl) { for (let i = S.chat.length - 1; i >= 0; i--) { if (S.chat[i].cites && S.chat[i].cites.length) { hl = S.chat[i].cites[0]; break; } } }
  el.innerHTML = `<h2>参照している教材</h2><p style="margin:0 0 6px;font-size:14px">回答の根拠になった箇所が、ここに表示されます。</p>
${S.aiDocs.map(d => { const c = hl && D.CHUNKS.find(x => x.id === hl && x.doc === d.id); return `<div class="doc ${c ? 'hl' : ''}"><b>『${esc(d.title)}』</b><br><span style="font-size:13px">${esc(d.pages)}ページ・${d.status === 'ok' ? '反映済み' : '読み込み中'}</span>${c ? `<blockquote><b>${esc(c.sec)}（p.${c.p}）</b><br>${esc(c.text)}</blockquote>` : ''}</div>`; }).join('')}
<p style="font-size:13px;margin-top:14px">教材・回答はすべて、この体験版のために作成した見本です。</p>`;
}
function ask(q) {
  q = q.trim(); if (!q) return;
  if (S.aiCount >= S.settings.ai.limit) {
    S.chat.push({ role: 'u', text: q }, { role: 'a', kind: 'limit', paras: [`本日の質問回数の上限（${S.settings.ai.limit}回）に達しました。明日またご利用ください。`] });
    save(); paintMsgs(); return;
  }
  S.aiCount++;
  const m = { role: 'a', pending: true };
  S.chat.push({ role: 'u', text: q }, m);
  const ta = $('#aiq'); if (ta) { ta.value = ''; $('#aiSend').disabled = true; }
  paintMsgs(); aiCount();
  setTimeout(() => {
    const r = answerQ(q);
    Object.assign(m, r, { pending: false });
    if (r.why) S.aiLog.unshift({ at: nowStr(), q, why: r.why });
    if (r.kind === 'ok' || r.kind === 'partial') check('ai_in');
    if (r.kind === 'no' || r.kind === 'partial') check('ai_out');
    V.hl = null; save(); paintMsgs(); paintSrc();
  }, 650);
}

/* ---------- routing ---------- */
function route() {
  const h = location.hash.slice(1) || 'diagnosis';
  closeDrawer();
  document.querySelectorAll('.tabs a').forEach(a => a.toggleAttribute('aria-current', h.startsWith(a.dataset.tab) || (a.dataset.tab === 'diagnosis' && h.startsWith('result-'))));
  document.querySelectorAll('.tabs a[aria-current]').forEach(a => a.setAttribute('aria-current', 'page'));
  if (h.startsWith('admin')) renderAdmin(h);
  else if (h === 'ai') renderAI();
  else if (h.startsWith('result-')) renderDiag(h.slice(7));
  else renderDiag();
  updateCount();
  window.scrollTo(0, 0);
}

/* ---------- actions ---------- */
const ACT = {
  closeModal, closeDrawer,
  openChecklist: () => {
    const n = CHECKS.filter(c => S.checks[c[0]]).length;
    modal(`<h3>体験チェック ${n} / ${CHECKS.length}</h3><p class="hint">試した機能に自動で印が付きます。</p><ul style="list-style:none;padding:0;margin:0">${CHECKS.map(([k, l, h]) => `<li style="display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)"><span class="pill ${S.checks[k] ? 'g' : ''}" style="flex:none">${S.checks[k] ? '済み' : 'まだ'}</span><a href="${h}" data-act="goto" data-h="${h}">${esc(l)}</a></li>`).join('')}</ul>`);
  },
  goto: el => { closeModal(); const same = location.hash === el.dataset.h; location.hash = el.dataset.h; if (same) route(); },
  askReset: () => modal(`<h3>体験版を最初の状態に戻しますか？</h3><p>あなたの回答、設問の変更、設定、体験チェック、知識AIの会話がすべて最初の状態に戻ります。</p><div class="row"><button class="btn warn" data-act="doReset">初期化する</button><button class="btn sub" data-act="closeModal">やめる</button></div>`),
  doReset: () => { try { localStorage.removeItem(KEY); } catch (e) { } S = defaults(); Object.assign(V, { screen: 'start', preview: false, size: null, hl: null, page: 1 }); V.rf = { q: '', type: '', st: '', ver: '', src: '', mine: false }; closeModal(); route(); toast('最初の状態に戻しました'); },
  privacy: () => modal(`<h3>プライバシーポリシー（見本）</h3><p>この診断で取得した回答は、個人を特定しない形で集計し、診断内容やサービスの改善に利用します。ニックネームやメールアドレスを入力した場合は、結果画像の作成と、ご希望の方への情報のお届けにのみ利用します。</p><p>回答データは一定期間が過ぎると、統計情報だけを残して削除します。削除のご依頼は、事務局までご連絡ください。</p>`),
  start: () => startDiag(),
  startFromShare: () => { V.fromShare = true; V.screen = 'start'; if (location.hash === '#diagnosis') renderDiag(); else location.hash = '#diagnosis'; },
  pick: el => {
    const p = curP(), i = +el.dataset.i, cfg = V.preview ? S.draft : cfgOf(p.v);
    if (p.wentBack && p.ans[p.q] !== undefined && p.ans[p.q] !== i) check('back');
    p.ans[p.q] = i;
    if (!V.preview) { const rec = ownRec(p.rid); if (rec) { let k = 0; while (p.ans[k] !== undefined) k++; rec.ans = p.ans.slice(0, k); } save(); }
    document.querySelectorAll('.choice').forEach((b, k) => { b.classList.toggle('sel', k === i); b.setAttribute('aria-pressed', k === i); });
    setTimeout(() => {
      if (V.screen !== 'q') return;
      if (p.q < cfg.questions.length - 1) { p.q++; if (!V.preview) save(); paint(); }
      else afterAnswers();
    }, 220);
  },
  qback: () => { const p = curP(); p.q--; p.wentBack = true; if (!V.preview) save(); paint(); },
  quit: () => { V.screen = 'start'; paint(); if (!V.preview) toast('途中までの回答を保存しました。続きから再開できます。'); else V.pp = null; },
  resume: () => {
    const p = S.progress;
    if (p.v !== latest().v) { S.progress = null; save(); paint(); toast('設問が更新されたため、お手数ですが最初から回答をお願いします。'); return; }
    p.q = Math.min(p.ans.length, cfgOf(p.v).questions.length - 1);
    V.screen = 'q'; check('resume'); paint();
  },
  discardProgress: () => { S.progress = null; save(); paint(); },
  backFromInfo: () => { V.screen = 'q'; curP().wentBack = true; paint(); },
  retry: () => { V.retried = true; V.screen = 'calc'; paint(); setTimeout(doSave, 900); },
  toResult: () => { V.screen = 'result'; paint(); },
  retake: () => { V.screen = 'start'; V.size = null; if (V.preview) V.pp = null; paint(); },
  size: el => { V.size = el.dataset.k; check('image'); document.querySelectorAll('[data-act=size]').forEach(b => b.setAttribute('aria-pressed', b === el)); renderImg(); },
  saveImg: () => { saveURL(V.imgUrl, 'manabi-type.png'); },
  saveSh: () => { saveURL(V.shUrl, 'manabi-type-story.png'); },
  share: el => shareModal(el.dataset.k),
  line: () => lineModal((V.preview ? V.plast : S.last).main, false),
  lineAdd: el => lineAdd(el),
  lineTest: el => lineModal(el.dataset.t, true),
  endPreview: () => { V.preview = false; V.pp = null; V.plast = null; V.screen = 'start'; location.hash = '#admin-questions'; },
  /* admin */
  logout: () => { S.role = null; save(); route(); },
  openRec: el => openRec(el.dataset.id),
  page: el => { V.page += +el.dataset.d; pRespTable(); },
  mineOnly: () => { V.rf.mine = !V.rf.mine; V.page = 1; pResp(); },
  csv: () => {
    const R = filteredRecs(); V.csv = csvOf(R); check('csv');
    const prev = V.csv.split('\n').slice(0, 31).join('\n');
    modal(`<h3>CSVで出力</h3><p>絞り込み条件に合う <b>${R.length.toLocaleString()}件</b> を出力します。Excelで開いても文字化けしない形式（BOM付きUTF-8）です。</p><textarea readonly rows="9" style="font-size:13px;white-space:pre" aria-label="CSVのプレビュー">${esc(prev)}</textarea><p class="hint">プレビューは先頭30件です。</p><div class="row"><button class="btn" data-act="dlCsv">CSVファイルを保存</button><button class="btn sub" data-act="copyCsv">全件をコピー</button></div>`, true);
  },
  dlCsv: () => { try { const u = URL.createObjectURL(new Blob(['﻿' + V.csv], { type: 'text/csv' })); saveURL(u, `responses-${localDate()}.csv`); } catch (e) { toast('この環境では保存できませんでした。「全件をコピー」をお使いください。'); } },
  copyCsv: () => copyText(V.csv, 'CSVをコピーしました'),
  delRec: el => { $('#delArea').innerHTML = `<p><b>この回答を削除しますか？</b>元に戻せません。</p><div class="row"><button class="btn warn sm" data-act="delYes" data-id="${esc(el.dataset.id)}">削除する</button><button class="btn sub sm" data-act="closeDrawer">やめる</button></div>`; },
  delYes: el => { S.deleted.push(el.dataset.id); save(); closeDrawer(); pRespTable(); toast('回答を削除しました'); },
  qtab: el => { V.qtab = el.dataset.k; document.querySelectorAll('[data-act=qtab]').forEach(b => b.setAttribute('aria-pressed', b === el)); paintQBody(-1); },
  qMove: el => { const i = +el.dataset.i, j = i + +el.dataset.d, q = S.draft.questions; [q[i], q[j]] = [q[j], q[i]]; save(); paintQBody(j); paintIssues(); },
  qDel: el => { if (S.draft.questions.length <= 3) return toast('設問は3問以上必要です'); withUndo(() => S.draft.questions.splice(+el.dataset.i, 1), '設問を削除しました'); },
  qAdd: () => { S.draft.questions.push({ id: 'q' + Date.now(), text: '', choices: [{ t: '', s: {} }, { t: '', s: {} }] }); save(); paintQBody(S.draft.questions.length - 1); paintIssues(); $(`#qt${S.draft.questions.length - 1}`)?.focus(); },
  cAdd: el => { const i = +el.dataset.i; S.draft.questions[i].choices.push({ t: '', s: {} }); save(); paintQBody(i); paintIssues(); },
  cDel: el => { const i = +el.dataset.i; withUndo(() => S.draft.questions[i].choices.splice(+el.dataset.c, 1), '選択肢を削除しました'); },
  tAdd: () => {
    const used = S.draft.types.map(t => t.color), c = [0, 1, 2, 3, 4, 5, 6, 7].find(i => !used.includes(i)) ?? 7;
    S.draft.types.push({ id: 'type' + Date.now(), name: '新しいタイプ', catch: '', desc: '', strengths: [], advice: '', gift: '', color: c, tag: '診断_新しいタイプ', msg: '' });
    save(); paintQBody(S.draft.types.length - 1); paintIssues();
  },
  tDel: el => { const t = S.draft.types[+el.dataset.i]; withUndo(() => { S.draft.types.splice(+el.dataset.i, 1); S.draft.questions.forEach(q => q.choices.forEach(c => delete c.s[t.id])); }, `タイプ「${t.name}」を削除しました`); },
  undo: () => { if (!V.undo) return; S.draft = V.undo; V.undo = null; save(); toastEl.hidden = true; if ($('#qbody')) { paintQBody(); paintIssues(); } },
  discardDraft: () => { if (!dirty()) return toast('未公開の変更はありません'); withUndo(() => S.draft = clone(latest().cfg), '下書きを公開中の内容に戻しました'); },
  loadVer: el => withUndo(() => S.draft = clone(cfgOf(+el.dataset.v)), `v${el.dataset.v}の内容を下書きに読み込みました`),
  preview: () => {
    if (issues(S.draft).some(x => x[0] === 'e')) return toast('エラーを直してからプレビューしてください');
    V.preview = true; V.pp = null; V.plast = null; V.screen = 'start'; location.hash = '#diagnosis';
  },
  askPublish: () => {
    if (issues(S.draft).some(x => x[0] === 'e')) return toast('エラーを直してから公開してください');
    if (!dirty()) return toast('公開中の内容から変更がありません');
    const L = latest(), dl = diffList(L.cfg, S.draft);
    modal(`<h3>v${L.v + 1}として公開します</h3><p>次の変更が、利用者の画面に反映されます。</p><ul>${dl.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
<label class="f" for="pubNote">変更の内容（履歴に残ります）</label><input type="text" id="pubNote" value="${esc(dl[0] || '')}">
<p class="notice">公開後に始まった回答は、新しい版で記録されます。回答の途中だった人は、次に開いたときに最初から回答します。</p>
<p class="notice w" id="pubErr" hidden></p><div class="row"><button class="btn" data-act="doPublish">公開する</button><button class="btn sub" data-act="closeModal">やめる</button></div>`);
  },
  doPublish: () => {
    const note = $('#pubNote').value.trim();
    if (!note) { const e = $('#pubErr'); e.hidden = false; e.textContent = '変更の内容を入力してください。'; return; }
    const v = latest().v + 1;
    S.versions.push({ v, date: localDate(), note, cfg: clone(S.draft) });
    save(); closeModal(); check('publish'); toast(`v${v}として公開しました`); renderAdmin('admin-questions');
  },
  prio: el => {
    const cfg = latest().cfg, s = S.settings;
    const ids = s.prio.filter(id => cfg.types.some(t => t.id === id)).concat(cfg.types.map(t => t.id).filter(id => !s.prio.includes(id)));
    const i = ids.indexOf(el.dataset.id), j = i + +el.dataset.d;
    [ids[i], ids[j]] = [ids[j], ids[i]]; s.prio = ids; save(); pRules();
  },
  setv: el => { setPath(el.dataset.k, el.dataset.v); save(); renderAdmin(location.hash.slice(1)); },
  /* ai */
  ask: el => ask(el.dataset.q),
  aiClear: () => { S.chat = []; V.hl = null; save(); paintMsgs(); paintSrc(); },
  cite: el => { V.hl = el.dataset.id; paintSrc(); if (window.innerWidth <= 900) $('#src').scrollIntoView({ behavior: 'smooth' }); },
  fb: el => { const m = S.chat[+el.dataset.i]; m.fb = m.fb === el.dataset.v ? null : el.dataset.v; save(); paintMsgs(); if (m.fb) toast('ご意見を記録しました。回答の改善に使います。'); },
  copyAns: el => copyText(S.chat[+el.dataset.i].paras.join('\n'), '回答をコピーしました')
};
function saveURL(u, name) {
  if (!u) return;
  try { const a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { }
  toast('保存しました。保存されない場合は、画像を長押し（右クリック）して保存してください。');
}
function setPath(k, v) { const ks = k.split('.'); let o = S.settings; while (ks.length > 1) o = o[ks.shift()]; o[ks[0]] = v; }

let saveToastT = 0;
const BIND = {
  set: el => {
    if (el.type === 'radio' && !el.checked) return;
    let v = el.type === 'checkbox' ? el.checked : el.type === 'number' ? Math.max(1, Math.min(200, +el.value || 1)) : el.value;
    setPath(el.dataset.k, v); save();
    if (el.tagName !== 'TEXTAREA' && el.type !== 'text') { clearTimeout(saveToastT); saveToastT = setTimeout(() => toast('設定を保存しました'), 250); }
    V.onSet && V.onSet(el.dataset.k);
  },
  ad: el => { V.ad[el.dataset.k] = el.value; pDash(); },
  rf: el => { V.rf[el.dataset.k] = el.value; V.page = 1; pRespTable(); },
  pv: el => { V[el.dataset.k] = el.value; drawPv(); },
  qtext: el => { S.draft.questions[+el.dataset.i].text = el.value; save(); const s = $('#qs' + el.dataset.i); if (s) s.textContent = `設問${+el.dataset.i + 1}：${el.value || '（未入力）'}`; paintIssues(); },
  ctext: el => { S.draft.questions[+el.dataset.i].choices[+el.dataset.c].t = el.value; save(); paintIssues(); },
  score: el => { const v = Math.max(0, Math.min(3, Math.round(+el.value || 0))); const s = S.draft.questions[+el.dataset.i].choices[+el.dataset.c].s; if (v) s[el.dataset.t] = v; else delete s[el.dataset.t]; save(); paintIssues(); },
  ttext: el => { const t = S.draft.types[+el.dataset.i], k = el.dataset.k; t[k] = k === 'strengths' ? el.value.split(/[、,]/).map(s => s.trim()).filter(Boolean) : el.value; save(); if (k === 'name') { const s = $('#ts' + el.dataset.i); if (s) s.textContent = el.value || '（未入力）'; } paintIssues(); },
  tcolor: el => { S.draft.types[+el.dataset.i].color = +el.value; save(); paintQBody(+el.dataset.i); paintIssues(); },
  ltag: el => { S.settings.line.tags[el.dataset.t] = el.value; save(); },
  lmsg: el => { S.settings.line.msgs[el.dataset.t] = el.value; save(); },
  logSt: el => { S.aiLog[+el.dataset.i].st = el.value; save(); toast('対応状況を更新しました'); }
};

document.addEventListener('click', e => {
  if (e.target === modalEl) return closeModal();
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  e.preventDefault();
  ACT[el.dataset.act] && ACT[el.dataset.act](el, e);
});
document.addEventListener('input', e => { const el = e.target.closest('[data-bind]'); if (el && BIND[el.dataset.bind]) BIND[el.dataset.bind](el); if (e.target.id === 'aiq') { $('#aiSend').disabled = !e.target.value.trim(); aiCount(); } });
document.addEventListener('change', e => {
  if (e.target.id !== 'docUp' || !e.target.files.length) return;
  const f = e.target.files[0], d = { id: 'U' + Date.now(), title: f.name.replace(/\.[^.]+$/, ''), pages: '—', updated: localDate(), status: 'parse', chunks: Math.max(3, Math.round(f.size / 4000)) };
  S.aiDocs.push(d); save(); pAI(); toast('教材を読み込んでいます');
  setTimeout(() => { d.status = 'ok'; save(); if ($('#amain') && location.hash === '#admin-ai') pAI(); toast(`『${d.title}』を反映しました`); }, 2500);
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === 'infoForm') {
    const nick = $('#nick').value.trim(), mail = $('#mail') ? $('#mail').value.trim() : '', err = $('#infoErr');
    const bad = m => { err.hidden = false; err.textContent = m; };
    if (NG.some(w => nick.toLowerCase().includes(w))) return bad('ニックネームに使えない言葉が含まれています。');
    if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return bad('メールアドレスの形式が正しくありません。');
    if (mail && !$('#agree').checked) return bad('メールで受け取る場合は、プライバシーポリシーへの同意が必要です。');
    V.nick = nick; V.mail = mail; V.screen = 'calc'; paint(); setTimeout(doSave, 900);
  } else if (f.id === 'loginForm') {
    const err = $('#lerr');
    if (V.fails >= 5) { err.hidden = false; err.textContent = 'ログインに続けて失敗したため、一時的にロックしています。しばらくしてからお試しください。'; return; }
    if ($('#lpw').value !== 'demo1234' || !$('#lid').value.trim()) { V.fails++; err.hidden = false; err.textContent = `メールアドレスまたはパスワードが正しくありません（${V.fails}/5回）。`; return; }
    V.fails = 0; S.role = $('#lrole').value; save(); check('login'); route();
  } else if (f.id === 'aiForm') ask($('#aiq').value);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!modalEl.hidden) closeModal(); else if (!drawer.hidden) closeDrawer(); return; }
  if (e.target.id === 'aiq' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(e.target.value); return; }
  if (e.key === 'Enter' && e.target.matches('tr.click')) { openRec(e.target.dataset.id); return; }
  if (V.screen === 'q' && $('#screen') && !e.target.matches('input,textarea,select') && /^[1-6]$/.test(e.key) && modalEl.hidden) {
    const b = document.querySelectorAll('.choice')[+e.key - 1]; if (b) ACT.pick(b);
  }
});
window.addEventListener('hashchange', route);
route();
}
