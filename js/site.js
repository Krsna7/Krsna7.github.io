{
const $ = id => document.getElementById(id);
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lp = (a, b, k) => a + (b - a) * k;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const emph = s => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');

/* ---------- content (from the resume) ---------- */
const CASES = [
  { id: 'pipeline', area: 'Subpoena', t: 'From 2 weeks to 20 minutes', meta: 'Innover Digital · subpoena automation', d: 'An AI pipeline that *reads bank subpoena packages of thousands of pages*, classifies and extracts every document and reconciles the transactions. Turnaround fell from two weeks to twenty minutes and *costs fell by 65%*.', tags: ['Python', 'LLM-OCR', 'Azure'], num: ['20 min', 'was 2 weeks'] },
  { id: 'agents', area: 'Subpoena', t: 'A multi-agent system on Azure AI Foundry', meta: 'Innover Digital · subpoena automation', d: 'Hosted agents on Azure AI Foundry built with Microsoft Agent Framework, *each with one job*, coordinated by an orchestrator. Infrastructure is provisioned by Terraform with zero touch, and *releases ship through GitHub Actions*.', tags: ['Agent Framework', 'AI Foundry', 'Terraform', 'GitHub Actions'], num: ['4', 'agents · one orchestrator'] },
  { id: 'accuracy', area: 'Subpoena', t: '98.38% across 28 tiers', meta: 'Innover Digital · 1,191 test documents · 16 banks', d: '*Hybrid LLM-OCR with evidence fusion* classifies every page into 28 tiers, and extraction reaches about 95.4% across 8 tiers. Packages of thousands of pages run through *parallel multi-model inference*.', tags: ['evidence fusion', 'multi-model', 'evals'], num: ['98.38%', 'classification accuracy'] },
  { id: 'reconcile', area: 'Subpoena', t: '92% of transactions reconciled automatically', meta: 'Innover Digital · forensic accounting', d: 'Transactions are matched in *three passes, from exact to fuzzy*, and a recommendation engine proposes the rest for a person to confirm.', tags: ['matching engine', 'recommendations'], num: ['92%', 'auto-matched'] },
  { id: 'genie', area: 'Databricks', t: 'Ask your predictions in plain English', meta: 'Innover Digital · Databricks', d: 'An agentic LLM system with Genie agents that *answers natural-language questions over ML predictions* and business data, powered by Meta Llama 3.1 8B Instruct on Databricks Model Serving, with *customer churn risk exposed in the agent layer*.', tags: ['Databricks', 'Genie', 'Llama 3.1'], num: ['NL → SQL', 'churn risk per customer'] },
  { id: 'forecast', area: 'Databricks', t: 'Ticket-volume forecasting at 5.1% WAPE', meta: 'Innover Digital · Databricks', d: 'An end-to-end forecasting pipeline using Databricks AutoML and *MLflow for evaluation, promotion gates*, production deployment and forecast monitoring, orchestrated with Databricks Jobs and Workflows and *CI/CD for Medallion pipelines*.', tags: ['AutoML', 'MLflow', 'Workflows'], num: ['5.1%', 'WAPE'] },
  { id: 'dag', area: 'Workflows', t: 'A queue-driven DAG engine for agents', meta: 'Innover Digital · agentic workflow platform', d: 'A *visual workflow builder* for configuring agents, connecting tools and composing workflows, running on a *queue-driven DAG engine* with dependency-aware scheduling, parallel execution and agent coordination.', tags: ['DAG', 'queues', 'builder'], num: ['DAG', 'parallel, dependency-aware'] },
  { id: 'mcp', area: 'Workflows', t: 'Tools on demand with MCP', meta: 'Innover Digital · agentic workflow platform', d: '*MCP clients are initialised dynamically*, tools are discovered and integrated at run time, and generated code runs *sandboxed on Bedrock Inline Agents*.', tags: ['MCP', 'Bedrock', 'sandbox'], num: ['MCP', 'tools at run time'] },
  { id: 'lifecycle', area: 'Workflows', t: '139 workflows, gated by evals', meta: 'Innover Digital · finance · logistics · insurance', d: 'Agent lifecycle management with *DynamoDB-backed execution state* and *evaluation-gated releases* across 139 workflows in finance, logistics, insurance and other industries.', tags: ['DynamoDB', 'evals', 'lifecycle'], num: ['139', 'workflows in production'] },
];
const PROJECTS = [
  { t: 'Eurus', agent: 'eurus', tags: ['NestJS', 'FastAPI', 'pgvector', 'Neo4j', 'BM25', 'MCP'], d: 'An *enterprise AI platform* I’m building with my team. *Persona-based assistants* with isolated knowledge scopes and role-aware access answer from a company’s own data, using *dense embeddings, BM25 and cross-encoder reranking with Neo4j multi-hop graphs*, always with citations. *Governed agentic workflows* classify, route and act through MCP tools, with human approval for anything risky. Vendor-neutral models; deploys from cloud to air-gapped.', art: 'eurus', stat: ['1 platform', 'assistants + governed workflows'], link: null, linkLabel: 'Building now' },
  { t: 'Pam · AI voice agent', agent: 'pam', tags: ['LiveKit', 'SIP', 'Python', 'RBAC'], d: 'A *multi-tenant voice agent system* with inbound and outbound SIP, caller verification, IVR/DTMF, bookings, billing and payments, and *SIP REFER handoff* to a person with a summary. Hardened with step-up auth, idempotency, circuit breakers and prompt-injection defences.', art: 'voice', stat: ['SIP', 'inbound · outbound · handoff'], link: 'https://github.com/Krsna7/Pam_voice_assistant', linkLabel: 'GitHub' },
  { t: 'Satellite urban profiling', agent: 'sat', tags: ['UrbanCLIP', 'LLaMA-Adapter V2', 'PyTorch'], d: 'Research at *IIT Indore*: satellite images of Delhi, Mumbai and Pune captioned by LLaMA-Adapter V2 and aligned with their captions through *vision-language contrastive learning*, improving population-density R² by 4.1% over the baseline.', art: 'satellite', stat: ['+4.1%', 'R² on population density'], link: null, linkLabel: 'Research' },
];
const WORK = [
  ['2024 – now', 'Oct 2024 · 2 yrs', 'Innover Digital', 'AI Engineer (GTM)', 'cases'],
  ['2024', 'Jun – Sep · 4 mo', 'IIT Indore', 'Research Intern · vision-language', 'projects'],
];
const SKILLS = [
  ['AI & agents', 'Agent Framework / LangGraph / LiveKit / MCP / multi-agent / guardrails / LLM-as-judge'],
  ['Retrieval', 'hybrid RAG / graph RAG / text-to-SQL / Neo4j / rerankers'],
  ['Models & platforms', 'Azure AI Foundry / Azure OpenAI / OpenAI / Claude / Bedrock / Vertex AI'],
  ['ML & data', 'Databricks / PySpark / MLflow / AutoML / PyTorch / LoRA / OCR'],
  ['Cloud & backend', 'Azure / AWS / Terraform / Docker / GitHub Actions / FastAPI / NestJS / PostgreSQL', 'wide'],
  ['Education', 'B.Tech, Electrical Engineering / Delhi Technological University / 2020 – 2024 / GPA 8.08', 'wide'],
  ['Languages', 'Python / TypeScript / C++ / SQL / Bash'],
  ['Certified', 'Claude Certified Architect / Azure Data Scientist Associate'],
];

/* ---------- demos: monochrome versions of the system animations ---------- */
const MONO = { bg: '#1f1f1f', fg: '#f5f5f5', mut: '#a6a6a6', line: '#3d3d3d', soft: '#262626', acc: '#f5f5f5', faint: '#2e2e2e', L: ['#2a2a2a', '#3d3d3d', '#5c5c5c', '#8a8a8a', '#d9d9d9'], warn: '#c9c9c9', link: '#f5f5f5' };
const ART = {};
function kit(g, w, h, P) {
  const u = w / 80;
  const K = {
    u, w, h, P,
    box: (x, y, bw, bh, fill, stroke) => { g.fillStyle = fill; g.fillRect(x * u, y * u, bw * u, bh * u); if (stroke) { g.strokeStyle = stroke; g.lineWidth = Math.max(1, u / 5); g.strokeRect(x * u + 0.5, y * u + 0.5, bw * u - 1, bh * u - 1); } },
    sq: (x, y, s, fill) => { g.fillStyle = fill; g.fillRect(x * u + u * 0.1, y * u + u * 0.1, s * u - u * 0.2, s * u - u * 0.2); },
    text: (s, x, y, size = 1.6, color = P.fg, align = 'left', weight = 500, font = 'var') => { g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.font = `${weight} ${size * u}px ${font === 'pixel' ? 'Silkscreen, monospace' : font === 'sans' ? '"Fira Code", monospace' : '"Fira Code", monospace'}`; g.fillText(s, x * u, y * u); },
    line: (x1, y1, x2, y2, color, wd = 0.25, dash) => { g.strokeStyle = color; g.lineWidth = wd * u; g.setLineDash(dash ? dash.map(d => d * u) : []); g.beginPath(); g.moveTo(x1 * u, y1 * u); g.lineTo(x2 * u, y2 * u); g.stroke(); g.setLineDash([]); },
    dot: (x, y, s, color) => { g.fillStyle = color; g.fillRect((x - s / 2) * u, (y - s / 2) * u, s * u, s * u); },
    sprite: (rows, x, y, s, color) => { g.fillStyle = color; rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') g.fillRect((x + i * s) * u, (y + j * s) * u, s * u + 0.5, s * u + 0.5); })); },
  };
  return K;
}
const BOT = ['...##...', '..####..', '.#.##.#.', '.######.', '.#....#.', '.######.', '..#..#..', '..#..#..'];
const DOC = ['#####.', '#...##', '#.##.#', '#....#', '#.##.#', '#....#', '######'];
const along = (a, b, k) => [lp(a[0], b[0], k), lp(a[1], b[1], k)];
const ph = (t, T) => (t % T) / T;

// 1. The subpoena pipeline: documents → OCR → classify into tiers → extract → reconcile.
ART.pipeline = (g, K, t) => {
  const { P } = K, T = 8, p = ph(t, T);
  const stages = [['ocr', 22], ['classify', 38], ['extract', 54], ['reconcile', 70]];
  K.text('subpoena package · 3,400 pages', 4, 5, 1.5, P.mut);
  for (let i = 0; i < 6; i++) K.sprite(DOC, 4 + i * 0.5, 16 - i * 0.5, 1, i === 5 ? P.fg : P.mut);
  K.line(11, 21, 76, 21, P.line, 0.3);
  stages.forEach(([n, x], i) => {
    const on = p > 0.12 + i * 0.18;
    K.box(x - 6, 14, 12, 14, P.soft, on ? P.acc : P.line);
    K.text(n, x, 31, 1.4, on ? P.acc : P.mut, 'center');
  });
  // OCR beam
  const bx = 16 + Math.abs(Math.sin(t * 3)) * 11;
  K.box(bx, 15, 0.4, 12, P.acc);
  // classify: 28 tier cells
  for (let i = 0; i < 28; i++) K.sq(32.5 + (i % 7) * 1.6, 15.5 + Math.floor(i / 7) * 2.4, 1.4, p > 0.3 + i * 0.008 ? P.L[3 + (i % 2)] : P.L[0]);
  // extract: fields filling
  ['bank', 'acct', 'date', 'amount'].forEach((f, i) => { K.text(f, 49.5, 16.5 + i * 2.8, 1.1, P.mut); K.box(53.5, 15.8 + i * 2.8, p > 0.5 + i * 0.05 ? 5.5 : 0.6, 1.4, P.acc); });
  // reconcile check
  if (p > 0.72) K.sprite(['......##', '.....##.', '#...##..', '##.##...', '.###....', '..#.....'], 67, 18, 0.9, P.acc);
  // a document travelling
  const dx = lp(11, 72, cl((p - 0.05) / 0.7));
  K.sprite(DOC, dx, 18.5, 0.7, P.fg);
  // timer
  K.text('2 weeks', 30, 41, 2.4, P.mut, 'center', 600, 'sans');
  K.line(22, 41, 38, 41, P.warn, 0.35);
  K.text('→', 41, 41, 2.4, P.mut, 'center');
  K.text(p > 0.75 ? '20 min ✓' : `${Math.round(cl(p / 0.75) * 20)} min`, 52, 41, 2.4, P.acc, 'center', 600, 'sans');
};

// 2. Multi-agent system on Azure AI Foundry, with Terraform + GitHub Actions releases.
ART.agents = (g, K, t) => {
  const { P } = K, T = 6, p = ph(t, T);
  const c = [40, 20];
  const ag = [['OCR', 14, 9], ['classifier', 66, 9], ['extractor', 14, 31], ['reconciler', 66, 31]];
  K.text('Azure AI Foundry · hosted agents', 40, 4, 1.4, P.mut, 'center');
  ag.forEach(([n, x, y], i) => {
    const a = (i / 4), lit = p > a && p < a + 0.3;
    K.line(c[0], c[1], x, y, P.line, 0.25, [0.8, 0.8]);
    K.box(x - 7, y - 4, 14, 8, P.soft, lit ? P.acc : P.line);
    K.sprite(BOT, x - 6, y - 3, 0.7, lit ? P.acc : P.mut);
    K.text(n, x + 3, y, 1.3, P.fg, 'center');
    const k = (p - a) / 0.3;
    if (k > 0 && k < 1) { const [mx, my] = along(c, [x, y], k < 0.5 ? k * 2 : 2 - k * 2); K.dot(mx, my, 1.2, k < 0.5 ? P.L[4] : P.fg); }
  });
  K.box(c[0] - 6, c[1] - 5, 12, 10, P.soft, P.acc);
  K.sprite(BOT, c[0] - 3.2, c[1] - 4, 0.8, P.fg);
  K.text('orchestrator', c[0], c[1] + 3.6, 1.2, P.acc, 'center');
  // release strip
  const st = ['terraform plan', 'apply', 'build', 'deploy'];
  st.forEach((s, i) => { const on = ph(t + i * 0.2, 4) > i * 0.22; K.box(10 + i * 16, 42, 14, 4, on ? P.L[2] : P.faint); K.text(s, 17 + i * 16, 44, 1.2, on ? '#fff' : P.mut, 'center'); });
  K.text('GitHub Actions', 4, 40, 1.1, P.mut);
};

// 3. 28 tiers, 16 banks, accuracy counters.
ART.accuracy = (g, K, t) => {
  const { P } = K, T = 7, p = ph(t, T);
  K.text('28 classification tiers', 6, 5, 1.4, P.mut);
  for (let i = 0; i < 28; i++) {
    const x = 6 + (i % 7) * 5.2, y = 8 + Math.floor(i / 7) * 5.2, on = p > 0.05 + i * 0.016;
    K.box(x, y, 4.4, 4.4, on ? P.L[3 + (i % 2)] : P.L[0]);
    if (on) K.text(String(i + 1), x + 2.2, y + 2.2, 1.1, '#fff', 'center');
  }
  K.text('16 banks', 50, 5, 1.4, P.mut);
  for (let i = 0; i < 16; i++) { const on = p > 0.1 + i * 0.03; K.box(50 + (i % 4) * 6, 8 + Math.floor(i / 4) * 5.2, 5, 4.4, on ? P.soft : P.faint, on ? P.acc : P.line); K.text('B' + (i + 1), 52.5 + (i % 4) * 6, 10.2 + Math.floor(i / 4) * 5.2, 1, on ? P.fg : P.mut, 'center'); }
  const acc = (lp(80, 98.38, ss(0.1, 0.6, p))).toFixed(2);
  K.text(acc + '%', 6, 38, 4.4, P.fg, 'left', 600, 'sans');
  K.text('classification · 1,191 docs', 6, 43, 1.3, P.mut);
  K.text((lp(70, 95.4, ss(0.2, 0.7, p))).toFixed(1) + '%', 50, 38, 4.4, P.fg, 'left', 600, 'sans');
  K.text('extraction · 8 tiers', 50, 43, 1.3, P.mut);
};

// 4. Three-tier reconciliation: statement rows matched to ledger rows.
ART.reconcile = (g, K, t) => {
  const { P } = K, T = 8, p = ph(t, T);
  K.text('bank statement', 8, 5, 1.4, P.mut); K.text('ledger', 52, 5, 1.4, P.mut);
  const n = 12, pass = r => (r < 7 ? 0 : r < 10 ? 1 : r < 11 ? 2 : 3);
  const colors = [P.L[4], P.L[2], P.warn];
  for (let i = 0; i < n; i++) {
    const y = 8 + i * 2.8, j = (i * 5) % n, y2 = 8 + j * 2.8, tier = pass(i);
    K.box(8, y, 20, 2, P.soft, P.line); K.text(`₹${(i * 3719 % 90000 + 1200).toLocaleString('en-IN')}`, 9, y + 1, 1.1, P.fg);
    K.box(52, y, 20, 2, P.soft, P.line); K.text(`₹${(j * 3719 % 90000 + 1200).toLocaleString('en-IN')}`, 53, y + 1, 1.1, P.fg);
    if (tier < 3 && p > 0.1 + tier * 0.25 + (i % 7) * 0.02) K.line(28, y + 1, 52, y2 + 1, colors[tier], 0.25, tier === 2 ? [0.6, 0.6] : null);
  }
  const m = Math.round(lp(0, 92, ss(0.1, 0.8, p)));
  K.text(`${m}%`, 40, 44, 3.4, P.fg, 'center', 600, 'sans');
  [['exact', P.L[4]], ['fuzzy', P.L[2]], ['suggested', P.warn]].forEach(([s, c], i) => { K.box(58 + i * 0, 41.5 + i * 2.2, 1.4, 1.4, c); K.text(s, 60.5, 42.2 + i * 2.2, 1.1, P.mut); });
};

// 5. Genie: a question becomes SQL, then a churn chart.
ART.genie = (g, K, t) => {
  const { P } = K, T = 9, p = ph(t, T);
  const q = 'which customers are likely to churn next month?';
  K.box(6, 4, 68, 6, P.soft, P.line);
  K.text(q.slice(0, Math.floor(cl(p / 0.25) * q.length)), 8, 7, 1.4, P.fg);
  const sql = ['SELECT customer, churn_risk', 'FROM predictions.churn', 'WHERE month = next_month', 'ORDER BY churn_risk DESC LIMIT 8'];
  sql.forEach((s, i) => { const k = cl((p - 0.28 - i * 0.06) / 0.06); K.text(s.slice(0, Math.floor(k * s.length)), 8, 14 + i * 2.4, 1.3, i === 0 ? P.link : P.mut); });
  const vals = [0.92, 0.86, 0.81, 0.77, 0.7, 0.64, 0.6, 0.55];
  vals.forEach((v, i) => { const k = ss(0.55 + i * 0.03, 0.75 + i * 0.03, p); const bh = v * 16 * k; K.box(42 + i * 4, 40 - bh, 3, bh, i < 3 ? P.warn : P.L[3]); });
  K.line(40, 40.2, 75, 40.2, P.line, 0.2);
  K.text('churn risk by customer', 42, 43, 1.2, P.mut);
  K.text('Llama 3.1 8B · Databricks Model Serving', 8, 44, 1.2, P.mut);
};

// 6. Forecast: weekly actuals, forecast line and band, MLflow gate.
ART.forecast = (g, K, t) => {
  const { P } = K, T = 8, p = ph(t, T);
  const N = 28, base = i => 14 + Math.sin(i / 2.6) * 4 + (i % 7 === 5 ? 3 : 0) + i * 0.15;
  for (let i = 0; i < N; i++) {
    const x = 6 + i * 2.3, v = base(i);
    if (i < 18) { if (p > i * 0.02) K.box(x, 40 - v, 1.6, v, P.L[2]); }
    else if (p > 0.4) { K.box(x, 40 - v - 2.5, 1.6, 5, P.faint); }
  }
  g.strokeStyle = P.acc; g.lineWidth = K.u * 0.35; g.beginPath();
  for (let i = 17; i < N; i++) { const k = cl((p - 0.4) / 0.3) * (N - 17); if (i - 17 > k) break; const x = (6 + i * 2.3 + 0.8) * K.u, y = (40 - base(i)) * K.u; if (i === 17) g.moveTo(x, y); else g.lineTo(x, y); }
  g.stroke();
  K.line(6, 40.2, 72, 40.2, P.line, 0.2);
  K.text('weekly ticket volume', 6, 5, 1.4, P.mut);
  K.text('WAPE 5.1%', 74, 5, 2, P.fg, 'right', 600, 'sans');
  const gate = ['train', 'evaluate', 'promote', 'monitor'];
  gate.forEach((s, i) => { const on = p > 0.7 + i * 0.06; K.box(6 + i * 17, 43, 15, 4, on ? P.L[3] : P.faint); K.text(on && i === 2 ? 'promote ✓' : s, 13.5 + i * 17, 45, 1.2, on ? '#fff' : P.mut, 'center'); });
};

// 7. DAG engine: nodes run when their dependencies finish; branches run in parallel.
ART.dag = (g, K, t) => {
  const { P } = K, T = 8, p = ph(t, T);
  const N = { a: [10, 22, 'trigger'], b: [26, 12, 'fetch'], c: [26, 32, 'parse'], d: [42, 8, 'agent: plan'], e: [42, 22, 'agent: act'], f: [42, 36, 'tool: crm'], g: [58, 22, 'merge'], h: [72, 22, 'notify'] };
  const E = [['a', 'b'], ['a', 'c'], ['b', 'd'], ['b', 'e'], ['c', 'f'], ['d', 'g'], ['e', 'g'], ['f', 'g'], ['g', 'h']];
  const start = { a: 0, b: 0.12, c: 0.12, d: 0.26, e: 0.26, f: 0.26, g: 0.48, h: 0.62 }, dur = 0.12;
  E.forEach(([x, y]) => { const A = N[x], B = N[y]; K.line(A[0] + 5, A[1], B[0] - 5, B[1], p > start[y] ? P.acc : P.line, 0.25); });
  Object.entries(N).forEach(([k, [x, y, n]]) => {
    const s = start[k], st = p < s ? 0 : p < s + dur ? 1 : 2;
    K.box(x - 5, y - 2.4, 10, 4.8, st === 0 ? P.soft : st === 1 ? P.faint : P.soft, st === 0 ? P.line : st === 1 ? P.warn : P.acc);
    K.text(n, x, y, 1.1, st === 2 ? P.acc : P.fg, 'center');
    if (st === 1) K.dot(x + 4, y - 1.6, 0.8, Math.floor(t * 6) % 2 ? P.warn : P.soft);
  });
  K.text('queue', 4, 42, 1.2, P.mut);
  for (let i = 0; i < 8; i++) K.sq(10 + i * 2.2, 41, 1.8, i < 8 - Math.floor(p * 8) ? P.L[1] : P.L[0]);
  K.text('parallel · dependency-aware', 74, 44, 1.2, P.mut, 'right');
};

// 8. MCP: the agent discovers tool servers and calls them; code runs in a sandbox.
ART.mcp = (g, K, t) => {
  const { P } = K, T = 7, p = ph(t, T);
  const c = [26, 24];
  const srv = [['crm', 8, 8], ['postgres', 44, 8], ['slack', 8, 40], ['s3', 44, 40]];
  srv.forEach(([n, x, y], i) => {
    const up = p > 0.05 + i * 0.08;
    if (up) K.line(c[0], c[1], x + 5, y, P.acc, 0.25, [0.6, 0.6]);
    K.box(x, y - 3, 10, 6, P.soft, up ? P.acc : P.line);
    K.text(n, x + 5, y, 1.2, up ? P.fg : P.mut, 'center');
    const k = (p - 0.4 - i * 0.08) / 0.1; if (k > 0 && k < 1) { const [mx, my] = along(c, [x + 5, y], k); K.dot(mx, my, 1.1, P.L[4]); }
  });
  K.box(c[0] - 6, c[1] - 5, 12, 10, P.soft, P.acc); K.sprite(BOT, c[0] - 3.2, c[1] - 4, 0.8, P.fg); K.text('mcp client', c[0], c[1] + 3.6, 1.1, P.acc, 'center');
  K.box(58, 8, 18, 34, P.faint, P.line); K.text('sandbox', 67, 10.5, 1.2, P.mut, 'center');
  const code = ['rows = crm.lookup(id)', 'df = to_frame(rows)', 'risk = score(df)', 'slack.post(risk)', '✓ exit 0'];
  code.forEach((s, i) => { const k = cl((p - 0.55 - i * 0.07) / 0.07); K.text(s.slice(0, Math.floor(k * s.length)), 59.5, 15 + i * 3, 1.1, i === 4 ? P.acc : P.fg); });
  K.text('Bedrock Inline Agents', 67, 45, 1.1, P.mut, 'center');
};

// 9. Lifecycle: a calendar of 139 workflows, versions released through an eval gate.
ART.lifecycle = (g, K, t) => {
  const { P } = K, T = 9, p = ph(t, T);
  K.text('workflows in production', 6, 5, 1.4, P.mut);
  for (let i = 0; i < 140; i++) { const c = Math.floor(i / 7), r = i % 7, on = i < 139 && p > i * 0.004; K.sq(6 + c * 1.8, 8 + r * 1.8, 1.6, on ? P.L[1 + ((i * 7) % 4)] : P.L[0]); }
  K.text(String(Math.min(139, Math.floor(p / 0.556 * 139))), 6, 28, 4, P.fg, 'left', 600, 'sans');
  ['v1', 'v2', 'v3'].forEach((v, i) => { const on = p > 0.5 + i * 0.12; K.box(46 + i * 10, 9, 8, 5, P.soft, on ? P.acc : P.line); K.text(v, 50 + i * 10, 11.5, 1.3, on ? P.acc : P.mut, 'center'); if (i < 2) K.line(54 + i * 10, 11.5, 56 + i * 10, 11.5, P.line, 0.2); });
  K.box(46, 17, 28, 5, P.soft, p > 0.8 ? P.acc : P.line); K.text(p > 0.8 ? 'evals passed → release ✓' : 'eval gate…', 60, 19.5, 1.2, p > 0.8 ? P.acc : P.mut, 'center');
  K.text('DynamoDB · execution state', 46, 27, 1.1, P.mut);
  ['run_8f2  done', 'run_8f3  running', 'run_8f4  queued'].forEach((s, i) => { K.box(46, 29 + i * 3.2, 28, 2.6, P.faint); K.text(s, 47, 30.3 + i * 3.2, 1.1, i === 1 ? P.warn : P.fg); });
  K.text('finance · logistics · insurance', 6, 44, 1.2, P.mut);
};

// 10. Satellite tiles get captions; image–caption similarity lights the diagonal.
ART.satellite = (g, K, t) => {
  const { P } = K, T = 8, p = ph(t, T);
  const tex = (x, y, kind) => { for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const v = (i * 7 + j * 13 + kind * 5) % 9; const col = kind === 0 ? (v < 4 ? P.L[3] : P.L[2]) : kind === 1 ? (v < 5 ? P.mut : P.line) : (v < 3 ? P.link : P.L[1]); K.box(x + i * 1.2, y + j * 1.2, 1.2, 1.2, col); } };
  const caps = ['dense housing, narrow roads', 'parks and open land', 'river and bridges'];
  ['Delhi', 'Mumbai', 'Pune'].forEach((c, i) => { const y = 6 + i * 13; tex(6, y, [1, 0, 2][i]); K.text(c, 6, y + 9, 1.1, P.mut); const k = cl((p - 0.1 - i * 0.12) / 0.15); K.text(caps[i].slice(0, Math.floor(k * caps[i].length)), 15, y + 3.5, 1.2, P.fg); });
  K.text('image × caption similarity', 50, 5, 1.2, P.mut);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const diag = i === j, on = p > 0.5 + (i + j) * 0.02; K.box(50 + i * 4, 8 + j * 4, 3.6, 3.6, on ? (diag ? P.L[4] : P.L[(i + j) % 2]) : P.L[0]); }
  K.text('R² +4.1%', 74, 40, 2.6, P.fg, 'right', 600, 'sans');
  K.text('LLaMA-Adapter V2 · contrastive', 74, 44, 1.1, P.mut, 'right');
};

// 11. Eurus: personas → one governed core → cited answer / workflow with approval.
ART.eurus = (g, K, t) => {
  const { P } = K, T = 9, p = ph(t, T);
  ['support', 'IT desk', 'HR', 'analyst'].forEach((n, i) => { const y = 8 + i * 9, lit = (i === 1 && p < 0.25) || (i === 0 && p > 0.5 && p < 0.7); K.box(4, y, 12, 6, P.soft, lit ? P.acc : P.line); K.text(n, 10, y + 3, 1.2, P.fg, 'center'); K.line(16, y + 3, 28, 22, P.line, 0.2, [0.6, 0.6]); });
  K.box(28, 8, 22, 30, P.soft, P.acc); K.text('eurus core', 39, 11, 1.4, P.acc, 'center', 600);
  ['guardrails', 'hybrid RAG', 'model gateway'].forEach((n, i) => { const lit = Math.floor(ph(t, 3) * 3) === i; K.box(30, 15 + i * 7, 18, 5, lit ? P.faint : P.soft, lit ? P.acc : P.line); K.text(n, 39, 17.5 + i * 7, 1.1, P.fg, 'center'); });
  K.box(56, 6, 20, 12, P.soft, p < 0.5 ? P.acc : P.line); K.text('cited answer', 66, 9, 1.1, P.mut, 'center');
  const a = 'reset VPN in settings [1][2]'; K.text(a.slice(0, Math.floor(cl((p - 0.1) / 0.3) * a.length)), 57, 13.5, 1, P.fg);
  K.box(56, 24, 20, 18, P.soft, p >= 0.5 ? P.acc : P.line); K.text('workflow', 66, 27, 1.1, P.mut, 'center');
  ['classify', 'route', 'approve', 'ticket'].forEach((n, i) => { const on = p > 0.55 + i * 0.08; K.box(57.5, 29.5 + i * 3, 17, 2.4, on ? (i === 2 && p < 0.8 ? P.warn : P.L[3]) : P.faint); K.text(n, 66, 30.7 + i * 3, 1, on ? '#fff' : P.mut, 'center'); });
  for (let i = 0; i < 10; i++) K.sq(28 + i * 2.2, 42, 1.8, i < 6 + (p > 0.3) + (p > 0.6) ? P.L[2 + (i % 2)] : P.L[0]);
  K.text('audit log', 28, 46, 1, P.mut);
};

// 12. Voice: caller ↔ agent waveform, IVR digits, handoff with a summary.
ART.voice = (g, K, t) => {
  const { P } = K, T = 9, p = ph(t, T);
  K.box(4, 12, 10, 10, P.soft, P.line); K.sprite(['##......', '###.....', '###.....', '.##.....', '..##....', '...##.##', '....####', '.....###'], 5.6, 13.6, 0.85, P.fg); K.text('SIP', 9, 25, 1.1, P.mut, 'center');
  K.box(66, 12, 10, 10, P.soft, P.acc); K.sprite(BOT, 67.6, 13.6, 0.85, P.acc); K.text('agent', 71, 25, 1.1, P.mut, 'center');
  for (let i = 0; i < 22; i++) { const hgt = 1 + Math.abs(Math.sin(t * 5 + i * 0.7)) * 6 * (0.4 + 0.6 * Math.abs(Math.sin(i))); K.box(17 + i * 2.2, 17 - hgt / 2, 1.2, hgt, P.L[2 + (i % 3)]); }
  const lines = [['caller', 'I need to move my booking'], ['agent', 'verified ✓  press 1 to confirm'], ['ivr', 'DTMF 1'], ['agent', 'transferring with summary → human']];
  lines.forEach(([who, s], i) => { const k = cl((p - 0.1 - i * 0.18) / 0.15); if (k <= 0) return; K.text(who.padEnd(7), 6, 31 + i * 3.2, 1.2, P.mut); K.text(s.slice(0, Math.floor(k * s.length)), 15, 31 + i * 3.2, 1.2, who === 'agent' ? P.acc : P.fg); });
  K.text('RBAC · step-up auth · idempotency · PII-safe logs', 74, 46, 1, P.mut, 'right');
};

// 13. Persona RAG: three retrieval channels, rerank, cited answer.
ART.persona = (g, K, t) => {
  const { P } = K, T = 7, p = ph(t, T);
  K.box(4, 20, 12, 6, P.soft, P.acc); K.text('query', 10, 23, 1.2, P.fg, 'center');
  const ch = [['dense', 10], ['BM25', 23], ['graph', 36]];
  ch.forEach(([n, y], i) => { const on = p > 0.1 && p < 0.55; K.line(16, 23, 24, y + 3, P.line, 0.2); K.box(24, y, 14, 6, P.soft, on ? P.acc : P.line); K.text(n, 31, y + 3, 1.2, P.fg, 'center'); K.line(38, y + 3, 46, 23, P.line, 0.2); const k = (p - 0.1) / 0.2; if (k > 0 && k < 1) { const [mx, my] = along([16, 23], [24, y + 3], k); K.dot(mx, my, 1, P.L[4]); } });
  [[33, 38], [36.5, 40.5], [30.5, 41]].forEach(([x, y], i) => K.dot(x, y, 1, P.L[4]));
  K.box(46, 20, 12, 6, P.soft, p > 0.5 ? P.acc : P.line); K.text('rerank', 52, 23, 1.2, P.fg, 'center');
  K.line(58, 23, 62, 23, P.line, 0.2);
  K.box(62, 14, 14, 18, P.soft, p > 0.65 ? P.acc : P.line); K.text('answer', 69, 17, 1.2, P.mut, 'center');
  if (p > 0.7) { K.text('…per policy', 63.5, 22, 1, P.fg); K.text('[1] [2]', 63.5, 25, 1.1, P.link); }
  K.text('isolated knowledge scopes · role-aware access', 4, 45, 1.1, P.mut);
};



/* Every canvas on the page draws its demo while it is on screen. */
const live = new Map();
function attach(canvas, art) { live.set(canvas, { art, vis: false }); io.observe(canvas); }
const io = new IntersectionObserver(es => es.forEach(e => { const c = live.get(e.target); if (c) c.vis = e.isIntersecting; }), { rootMargin: '80px' });
// Draws a demo. The first time a demo scrolls into view it starts as a coarse grid of
// numbers (what a model sees) and sharpens into the picture.
const small = document.createElement('canvas');
function paint(canvas, art, time, raw) {
  const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
  const w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d));
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  const g = canvas.getContext('2d');
  const draw = (c, W, H) => {
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = MONO.bg; c.fillRect(0, 0, W, H);
    const gw = Math.min(W, H / 0.625), gh = gw * 0.625;
    c.save(); c.translate((W - gw) / 2, (H - gh) / 2);
    try { ART[art](c, kit(c, gw, gh, MONO), time); } catch (err) { console.error(err); }
    c.restore();
  };
  const L = live.get(canvas); if (L && L.seen == null) L.seen = time;
  const k = raw || REDUCED || !L ? 1 : cl((time - L.seen) / 1.1);
  if (k >= 1) { draw(g, w, h); return; }
  const cell = Math.max(6, Math.round(lp(w / 16, w / 90, k))), sw = Math.max(1, Math.ceil(w / cell)), sh = Math.max(1, Math.ceil(h / cell));
  small.width = sw; small.height = sh;
  const sg = small.getContext('2d'); draw(sg, sw, sh);
  g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(small, 0, 0, sw, sh, 0, 0, sw * cell, sh * cell); g.imageSmoothingEnabled = true;
  if (cell < 12) return;
  const id = sg.getImageData(0, 0, sw, sh); if (!id || !id.data) return;
  g.font = `500 ${cell * 0.55}px "Fira Code", monospace`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.globalAlpha = 1 - k;
  for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) { const v = id.data[(y * sw + x) * 4]; g.fillStyle = v > 120 ? '#121212' : '#bdbdbd'; g.fillText(String(Math.min(9, Math.round(v / 28))), (x + 0.5) * cell, (y + 0.5) * cell); }
  g.globalAlpha = 1;
}

/* ---------- build the page ---------- */
// About: skill boxes.
$('skills').innerHTML = SKILLS.map(([b, s, w], i) => `<div class="skill rv${w ? ' wide' : ''}" style="transition-delay:${i * 50}ms"><b>${esc(b)}</b><div>${esc(s)}</div></div>`).join('');

// Work timeline.
$('tl').innerHTML = WORK.map(([y, sm, co, role, to]) => `<a href="#${to}"><span class="yr">${esc(y)}<small>${esc(sm)}</small></span><span class="co">${esc(co)}</span><span class="role">${esc(role)}</span><span class="ic">↗</span></a>`).join('');

// Projects: text on one side, a collage of live demo tiles on the other.
$('projlist').insertAdjacentHTML('beforeend', PROJECTS.map((p, i) => `<article class="proj${i % 2 ? ' flip' : ''}">
  <div class="info rv"><div class="agent" data-agent="${p.agent}"><canvas aria-hidden="true"></canvas><div class="bubble"></div><span class="tag"></span></div><h3>${esc(p.t)}</h3><div class="tags">${p.tags.map(x => `<span>${esc(x)}</span>`).join('')}</div><p>${emph(p.d)}</p>
    <div class="go">${p.link ? `<a class="pill" href="${p.link}" target="_blank" rel="noopener">${esc(p.linkLabel)}</a><a class="arw" href="${p.link}" target="_blank" rel="noopener" aria-label="${esc(p.t)} on GitHub">↗</a>` : `<span class="pill ghost">${esc(p.linkLabel)}</span>`}</div></div>
  <div class="collage rv"><div class="ptile lg"><span class="tag">live demo</span><canvas data-art="${p.art}"></canvas></div><div class="ptile tall"><div class="stat"><b>${esc(p.stat[0])}</b><span>${esc(p.stat[1])}</span></div></div><div class="ptile wide"><span class="tag">stack</span><div class="stat"><span style="font-family:var(--mono);color:var(--fg)">${p.tags.join(' / ')}</span></div></div><div class="ptile sm"><canvas data-art="${p.art}" data-zoom="1"></canvas></div></div>
</article>`).join(''));

// Case studies grid, with filters.
const AREAS = ['All', ...new Set(CASES.map(c => c.area))];
$('filters').innerHTML = AREAS.map((a, i) => `<button type="button" aria-pressed="${i === 0}" data-area="${a}">${a}</button>`).join('');
const grid = $('agrid');
grid.innerHTML = CASES.map(c => `<article class="acard rv" data-area="${c.area}"><div class="pic"><canvas data-art="${c.id}"></canvas></div><div class="txt"><span class="meta">${esc(c.meta)}</span><h3>${esc(c.t)}</h3><p>${emph(c.d.split('. ')[0] + '.')}</p><div class="go"><button class="pill" type="button" data-open="${c.id}">Read more</button><button class="arw sm" type="button" data-open="${c.id}" aria-label="Read more about ${esc(c.t)}">→</button></div></div></article>`).join('');
$('filters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; [...$('filters').children].forEach(x => x.setAttribute('aria-pressed', String(x === b))); [...grid.children].forEach(c => { c.style.display = b.dataset.area === 'All' || c.dataset.area === b.dataset.area ? '' : 'none'; }); });

// Pinned scenes: the screen holds still and the visitor's scroll is the clock.
const PINS = {
  pipeline: { art: 'pipeline', T: 8, label: 'Run it yourself', t: 'Scroll to run the subpoena pipeline', steps: [[0, 'A package of 3,400 pages arrives'], [0.12, 'OCR reads every page'], [0.3, 'Each page lands in one of 28 tiers'], [0.5, 'Fields are extracted'], [0.7, 'Transactions are reconciled'], [0.76, 'Two weeks became twenty minutes ✓']] },
  eurus: { art: 'eurus', T: 9, label: 'Operate Eurus', t: 'Scroll to send two requests through Eurus', steps: [[0, 'The IT desk asks a question'], [0.1, 'Guardrails, retrieval, model gateway'], [0.3, 'A cited answer goes back'], [0.5, 'A refund request starts a workflow'], [0.7, 'A human approves the risky step'], [0.82, 'Ticket created, audit log updated ✓']] },
};
const pinHTML = (id, P) => `<div class="pin" data-pin="${id}"><div class="stick"><div><p class="label">${esc(P.label)}</p><h3>${esc(P.t)}</h3><ol>${P.steps.map(([, s]) => `<li>${esc(s)}</li>`).join('')}</ol><div class="prog"><i></i></div><p class="mut" style="font:400 12px var(--mono);margin:10px 0 0">your scroll is the clock ↓</p></div><div class="screen"><canvas></canvas></div></div></div>`;
$('pinPipe').innerHTML = pinHTML('pipeline', PINS.pipeline);
{ const fp = $('projlist').querySelector('.proj'); if (fp) fp.insertAdjacentHTML('afterend', pinHTML('eurus', PINS.eurus)); }

// Detail view.
const modal = $('modal'); let lastFocus = null, modalArt = null;
function openCase(id) {
  const c = CASES.find(x => x.id === id) || CASES[0];
  $('mmeta').textContent = c.meta; $('mtitle').textContent = c.t; $('mtext').innerHTML = emph(c.d);
  $('mtags').innerHTML = c.tags.map(x => `<span>${esc(x)}</span>`).join('');
  $('mnum').innerHTML = `<b>${esc(c.num[0])}</b><span class="mut">${esc(c.num[1])}</span>`;
  modalArt = c.id; lastFocus = document.activeElement; modal.classList.add('on'); document.body.style.overflow = 'hidden'; $('mclose').focus();
}
function closeCase() { modal.classList.remove('on'); document.body.style.overflow = ''; modalArt = null; if (lastFocus) lastFocus.focus(); }
document.addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (o) openCase(o.dataset.open); if (e.target === modal || e.target.closest('#mclose')) closeCase(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('on')) closeCase(); });

// Attach every demo canvas.
document.querySelectorAll('canvas[data-art]').forEach(c => attach(c, c.dataset.art));

// Pixel portrait placeholder in the photo frame: the guide robot, until a real photo goes in.
{ const c = $('photo'), g = c.getContext('2d'); g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, 40, 50);
  for (let y = 0; y < 50; y += 2) for (let x = 0; x < 40; x += 2) { g.fillStyle = (x * 7 + y * 3) % 13 < 2 ? '#262626' : '#1f1f1f'; g.fillRect(x, y, 1, 1); }
  const R = ['....######....', '...########...', '..##########..', '..#..####..#..', '..#..####..#..', '..##########..', '...###..###...', '....######....', '......##......', '..##########..', '.############.', '##############', '##############', '##############'];
  R.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === '#') { g.fillStyle = j > 8 ? '#5c5c5c' : '#d9d9d9'; g.fillRect(13 + i, 18 + j, 1, 1); } })); }

// Header border once you scroll; nav highlights the section in view.
const hdr = $('hdr'); addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 8), { passive: true });
const navLinks = [...document.querySelectorAll('nav.main a')];
const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
['about', 'work', 'projects', 'cases', 'contacts'].forEach(id => sio.observe($(id)));

// Reveal on scroll.
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.rv').forEach(el => rio.observe(el));

/* ---------- live layer ---------- */
let livePeek = () => null;
const FINE = matchMedia('(pointer: fine)').matches && !REDUCED;
// Headings resolve out of digits when they come into view.
function resolve(el) {
  if (REDUCED || el._done) return; el._done = 1;
  const txt = el.textContent, n = txt.length, t0 = performance.now(), dur = 500 + n * 45;
  const run = now => {
    const k = cl((now - t0) / dur), solid = Math.floor(k * (n + 1));
    el.textContent = [...txt].map((c, i) => (i < solid || c === ' ' ? c : String(Math.floor(Math.random() * 10)))).join('');
    if (k < 1) requestAnimationFrame(run); else el.textContent = txt;
  };
  requestAnimationFrame(run);
}
const zio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { resolve(e.target); zio.unobserve(e.target); } }), { threshold: 0.4 });
document.querySelectorAll('.big, .h2, .proj h3, .pin h3').forEach(el => zio.observe(el));
// Footer name: one span per letter, so each can lift.
document.querySelectorAll('.fname span').forEach(s => { s.innerHTML = [...s.textContent].map(c => `<span class="ch">${c.trim() ? esc(c) : '&nbsp;'}</span>`).join(''); });

// Typed status line: what I'm doing, on a loop.
{
  const el = $('typed'), words = ['agents that do real work', 'evals that gate every release', 'hybrid + graph RAG', 'voice agents on SIP', 'Eurus, an enterprise AI platform'];
  let wi = 0, ci = 0, dir = 1, hold = 0;
  const tick = () => {
    const w = words[wi];
    if (REDUCED) { el.innerHTML = `<span class="k">› building </span>${esc(words[0])}`; return; }
    if (hold > 0) { hold--; } else { ci += dir; if (ci > w.length) { dir = -1; hold = 22; ci = w.length; } else if (ci < 0) { dir = 1; ci = 0; wi = (wi + 1) % words.length; } }
    el.innerHTML = `<span class="k">› building </span>${esc(w.slice(0, ci))}<span class="caret"></span>`;
    setTimeout(tick, dir > 0 ? 55 : 28);
  };
  tick();
}

// Live clock: Hyderabad time.
{
  const el = $('clock');
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const tick = () => { el.textContent = `Hyderabad ${fmt.format(new Date())} IST`; };
  tick(); setInterval(tick, 1000);
}

// Count-up numbers when they scroll into view.
{
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, raw = el.dataset.count, target = parseFloat(raw), dec = (raw.split('.')[1] || '').length, suf = el.dataset.suffix || '';
    if (REDUCED) { el.textContent = raw + suf; return; }
    const t0 = performance.now(), dur = 1400;
    const run = now => { const k = cl((now - t0) / dur), v = target * (1 - Math.pow(1 - k, 3)); el.textContent = v.toFixed(dec) + suf; if (k < 1) requestAnimationFrame(run); };
    requestAnimationFrame(run);
  }), { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));
}

// Rings drift with scroll; orbiting dots get their radius.
const rings = [...document.querySelectorAll('.ring')];
rings.forEach((r, i) => { if (i % 2 === 0) { const rad = r.offsetWidth / 2; r.insertAdjacentHTML('beforeend', `<span class="orb" style="--r:${rad}px;--d:${14 + i * 3}s"></span>`); } r.dataset.k = String(((i % 3) - 1) * 0.06 + 0.04); });
const scrollFx = () => {
  const y = scrollY;
  if (!REDUCED) rings.forEach(r => { r.style.transform = `translateY(${(y * parseFloat(r.dataset.k)).toFixed(1)}px)`; });
  $('prog').style.width = `${(y / Math.max(1, document.documentElement.scrollHeight - innerHeight)) * 100}%`;
};
addEventListener('scroll', () => requestAnimationFrame(scrollFx), { passive: true });
scrollFx();

// Custom cursor, magnetic round buttons and tilting tiles (mouse only).
if (FINE) {
  document.body.classList.add('has-cur');
  const dot = $('cur'), ring = $('curRing');
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px, ${my}px)`; ring.classList.toggle('hot', !!e.target.closest('a, button, .tl a, .acard, .ptile')); }, { passive: true });
  const follow = () => { rx = lp(rx, mx, 0.18); ry = lp(ry, my, 0.18); ring.style.transform = `translate(${rx}px, ${ry}px)`; requestAnimationFrame(follow); };
  follow();
  document.querySelectorAll('.arw').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
  // Work rows: a live preview of that chapter follows the pointer.
  const peek = $('peek'), PEEK = { cases: 'pipeline', projects: 'satellite', about: 'lifecycle' };
  let peekArt = null;
  document.querySelectorAll('.tl a').forEach(a => {
    a.addEventListener('pointerenter', () => { peekArt = PEEK[a.getAttribute('href').slice(1)] || null; peek.classList.toggle('on', !!peekArt); });
    a.addEventListener('pointerleave', () => { peekArt = null; peek.classList.remove('on'); });
    a.addEventListener('pointermove', e => { peek.style.left = `${e.clientX + 150}px`; peek.style.top = `${e.clientY}px`; });
  });
  livePeek = () => peekArt;
}

/* ---------- sound (off until switched on) ---------- */
let sndOn = false, actx = null;
function blip(f = 660, d = 0.05) {
  if (!sndOn || !actx) return;
  try { const o = actx.createOscillator(), g = actx.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.value = 0.03; o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + d); } catch (e) {}
}
$('snd').addEventListener('click', () => {
  sndOn = !sndOn;
  try { if (sndOn && !actx) actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { sndOn = false; }
  $('snd').setAttribute('aria-pressed', String(sndOn)); $('snd').textContent = sndOn ? '♪ on' : '♪ off'; blip(880, 0.08);
});

/* ---------- K7: the pixel character ---------- */
// K7 is drawn as a grid of numbers 0–9 (pixel brightness), the way a model sees an image.
// Moods: idle, happy, surprised, wink, sleep, dizzy. K7 jumps when poked, dozes off when
// nobody moves for a while, gets dizzy if you scroll too fast, and its eyes follow you.
const K7W = 26, K7H = 30;
function k7Target(look = 0, blink = false, wave = 0, mood = 'idle') {
  // K7 is a robot dinosaur, seen from the side and facing right.
  const g = Array.from({ length: K7H }, () => Array(K7W).fill(-1));
  const set = (x, y, v) => { if (x >= 0 && x < K7W && y >= 0 && y < K7H) g[y][x] = v; };
  const shade = (x, y, base) => Math.max(1, Math.min(9, Math.round(base + 1.6 - (x + y) / (K7W + K7H) * 3.2)));
  const rr = (x, y, x0, y0, x1, y1, r) => { if (x < x0 || x > x1 || y < y0 || y > y1) return false; const cx = x < x0 + r ? x0 + r : x > x1 - r ? x1 - r : x, cy = y < y0 + r ? y0 + r : y > y1 - r ? y1 - r : y; return Math.hypot(x - cx, y - cy) <= r + 0.3; };
  // antenna light on the head
  for (const x of [17, 18]) { set(x, 0, 9); set(x, 1, 9); set(x, 2, 6); }
  // head with a snout, and a shorter lower jaw
  for (let y = 3; y <= 10; y++) for (let x = 13; x <= 24; x++) if (rr(x, y, 13, 3, 24, 10, 2)) set(x, y, shade(x, y, 6));
  for (let y = 11; y <= 13; y++) for (let x = 13; x <= 21; x++) if (!(y === 13 && x > 19)) set(x, y, shade(x, y, 6));
  // visor with one eye (side view)
  for (let y = 5; y <= 8; y++) for (let x = 15; x <= 22; x++) if (rr(x, y, 15, 5, 22, 8, 1)) set(x, y, 1);
  const ex = 18 + Math.round(look), kind = mood === 'happy' ? 'happy' : mood === 'surprised' ? 'big' : mood === 'sleep' || mood === 'wink' || blink ? 'closed' : mood === 'dizzy' ? 'x' : 'open';
  if (kind === 'open') { for (let dy = 0; dy < 3; dy++) { set(ex, 5 + dy, 9); set(ex + 1, 5 + dy, 9); } }
  if (kind === 'big') { for (let dy = 0; dy < 4; dy++) for (let dx = -1; dx < 2; dx++) set(ex + dx, 5 + dy, 9); }
  if (kind === 'closed') { set(ex - 1, 7, 7); set(ex, 7, 7); set(ex + 1, 7, 7); }
  if (kind === 'happy') { set(ex - 1, 7, 9); set(ex, 6, 9); set(ex + 1, 6, 9); set(ex + 2, 7, 9); }
  if (kind === 'x') { set(ex - 1, 5, 9); set(ex + 1, 5, 9); set(ex, 6, 9); set(ex - 1, 7, 9); set(ex + 1, 7, 9); }
  // mouth: a slit along the snout; it opens when surprised and turns up when happy
  for (let x = 18; x <= 24; x++) set(x, 10, 2);
  if (mood === 'surprised' || mood === 'dizzy') for (let x = 18; x <= 21; x++) set(x, 11, 2);
  if (mood === 'happy' || mood === 'wink') set(17, 9, 2);
  // neck and a plain rounded body
  for (let y = 12; y <= 14; y++) for (let x = 11; x <= 16; x++) set(x, y, shade(x, y, 5));
  for (let y = 13; y <= 23; y++) for (let x = 6; x <= 17; x++) if (rr(x, y, 6, 13, 17, 23, 3)) set(x, y, shade(x, y, 5));
  // back plates
  set(10, 11, 7); set(9, 12, 7); set(8, 12, 7); set(6, 13, 7); set(5, 14, 7); set(5, 15, 7); set(4, 17, 7);
  // tail, tapering down to the left
  [[3, 6, 18], [2, 6, 19], [1, 6, 20], [0, 5, 21], [0, 3, 22]].forEach(([x0, x1, y]) => { for (let x = x0; x <= x1; x++) set(x, y, shade(x, y, 5)); });
  // a small arm; it waves
  if (wave) { const up = wave > 0 ? 1 : 0; set(18, 16 - up, 4); set(19, 15 - up, 4); set(20, 14 - up + (up ? 1 : 0), 4); set(21, 14 - up, 6); }
  else { set(18, 16, 4); set(19, 16, 4); set(20, 16, 4); set(20, 17, 6); }
  // legs and feet
  for (let y = 24; y <= 27; y++) { for (const x of [8, 9, 10]) set(x, y, 4); for (const x of [13, 14, 15]) set(x, y, 4); }
  for (let x = 8; x <= 12; x++) set(x, 28, 6); for (let x = 13; x <= 17; x++) set(x, 28, 6);
  return g;
}
const k7 = { mood: 'idle', until: 0, jumpUntil: 0, pokes: 0, lastActive: performance.now(), say: null };
function k7Say(text, ms = 3200) { const b = $('k7say'); if (!b) return; blip(520); b.textContent = text; b.classList.add('on'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('on'), ms); }
function k7Mood(m, ms = 1600) { k7.mood = m; k7.until = performance.now() + ms; }
{
  const cv = $('k7'), g = cv.getContext('2d');
  const cur = Array.from({ length: K7H }, () => Array.from({ length: K7W }, () => Math.random() * 9));
  const delay = Array.from({ length: K7H }, () => Array.from({ length: K7W }, () => Math.random() * 0.9));
  const noise = Array.from({ length: 40 }, () => ({ x: Math.floor(Math.random() * K7W), y: Math.floor(Math.random() * K7H), p: Math.random() * 6 }));
  let mx = -1, my = -1, look = 0; const born = performance.now();
  const wake = () => { if (k7.mood === 'sleep') { k7Mood('surprised', 1200); k7Say('oh! hi. I was just… indexing.'); } k7.lastActive = performance.now(); };
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * K7W; my = (e.clientY - r.top) / r.height * K7H; });
  cv.addEventListener('pointerleave', () => { mx = my = -1; });
  addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); look = cl((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1); wake(); }, { passive: true });
  addEventListener('keydown', wake);
  // Poke K7: it jumps, changes face and says something.
  const POKES = ['hey!', 'that tickles.', 'I’m a few hundred numbers. be gentle.', 'ok ok, I’m awake.', 'fun fact: Krishna solved 300+ DSA problems.', 'you really like clicking. respect.', 'beep. boop. that’s all I’ve got.', 'I run on evals and coffee. mostly evals.'];
  const poke = () => { k7.pokes++; k7.jumpUntil = performance.now() + 260; k7Mood(['happy', 'surprised', 'wink'][k7.pokes % 3], 1400); k7Say(POKES[(k7.pokes - 1) % POKES.length]); k7.lastActive = performance.now(); };
  cv.addEventListener('click', poke);
  cv.tabIndex = 0; cv.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); } });
  // Too fast a scroll makes K7 dizzy.
  let lastY = scrollY, lastT = performance.now(), lastDizzy = 0;
  addEventListener('scroll', () => { const now = performance.now(), v = Math.abs(scrollY - lastY) / Math.max(1, now - lastT) * 1000; lastY = scrollY; lastT = now; wake(); if (v > 5000 && now - lastDizzy > 6000 && scrollY < innerHeight * 1.2) { lastDizzy = now; k7Mood('dizzy', 1500); k7Say('whoa. slow down, I’m dizzy.'); } }, { passive: true });
  window.drawK7 = now => {
    const r = cv.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const d = Math.min(2, devicePixelRatio || 1), W = Math.round(r.width * d), H = Math.round(r.height * d);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const t = (now - born) / 1000;
    if (k7.mood !== 'idle' && k7.mood !== 'sleep' && now > k7.until) k7.mood = 'idle';
    if (!REDUCED && k7.mood === 'idle' && now - k7.lastActive > 22000) { k7.mood = 'sleep'; }
    const blink = !REDUCED && (t % 4.2) > 4.05, wave = !REDUCED && k7.mood === 'idle' && (t % 9) > 7.6 ? (Math.floor(t * 4) % 2 ? 1 : -1) : 0;
    const tgt = k7Target(REDUCED ? 0 : look, blink, wave, k7.mood);
    const jump = now < k7.jumpUntil ? 1 : 0;
    const cs = W / K7W, ch = H / K7H, s = Math.min(cs, ch) * 0.86;
    g.clearRect(0, 0, W, H);
    g.font = `500 ${Math.max(7, s * 0.52)}px "Fira Code", monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let y = 0; y < K7H; y++) for (let x = 0; x < K7W; x++) {
      const ty = y + jump, target = ty < K7H ? tgt[ty][x] : -1;
      const k = REDUCED ? 1 : ss(delay[y][x], delay[y][x] + 0.8, t);
      let v = target < 0 ? lp(cur[y][x] * 0.35, 0, k) : lp(cur[y][x], target, k);
      if (target >= 0 && t > 1.8 && !REDUCED && k7.mood !== 'sleep') v += Math.sin(t * 1.3 + x * 0.4 + y * 0.3) * 0.35;
      if (mx >= 0) { const dd = Math.hypot(x + 0.5 - mx, y + 0.5 - my); if (dd < 4) v += (4 - dd) * (target >= 0 ? 0.9 : 0.6); }
      if (ty <= 1 && (x === 17 || x === 18)) v = k7.mood === 'sleep' ? 3 : 5 + Math.abs(Math.sin(t * 3)) * 4;
      const px = x * cs + (cs - s) / 2, py = y * ch + (ch - s) / 2;
      if (v < 0.6) continue;
      const lv = Math.max(0, Math.min(9, v)), c = Math.round(26 + lv * 25.5);
      g.fillStyle = `rgb(${c},${c},${c})`; g.fillRect(px, py, s, s);
      if (target >= 0 || lv > 2) { g.fillStyle = lv > 5 ? '#121212' : '#cfcfcf'; g.fillText(String(Math.round(lv)), px + s / 2, py + s / 2 + s * 0.04); }
    }
    if (k7.mood === 'sleep') { // floating z's
      g.fillStyle = '#a6a6a6'; g.font = `600 ${s * 1.2}px "Pixelify Sans", monospace`;
      for (let i = 0; i < 3; i++) { const f = ((t * 0.5 + i / 3) % 1); g.globalAlpha = 1 - f; g.fillText('z', (21 + i * 1.3 + f) * cs, (4 - f * 3 - i * 0.8) * ch); }
      g.globalAlpha = 1;
    }
    if (!REDUCED && k7.mood !== 'sleep') noise.forEach(n => { if (tgt[n.y][n.x] >= 0) return; const a = Math.max(0, Math.sin(t * 0.8 + n.p)); if (a < 0.6) return; const px = n.x * cs + (cs - s) / 2, py = n.y * ch + (ch - s) / 2, lv = Math.round(a * 4); const c = 26 + lv * 22; g.fillStyle = `rgb(${c},${c},${c})`; g.fillRect(px, py, s, s); g.fillStyle = '#8a8a8a'; g.fillText(String(lv), px + s / 2, py + s / 2); });
  };
  // K7 introduces itself, then chats now and then.
  const lines = ['rawr. I’m K7. poke me.', 'Krishna builds agents like me.', 'every square of me is a number. that’s all a model sees.', 'take the tour? I know the way.', 'nothing ships until the evals pass ✓'];
  let li = 0; setTimeout(() => k7Say(lines[li++]), 1600);
  setInterval(() => { if (k7.mood === 'idle' && performance.now() - k7.lastActive < 20000) k7Say(lines[li++ % lines.length]); }, 7000);
}

/* ---------- intro: a field of numbers, and K7 assembles out of it ---------- */
{
  const el = $('intro'), de = document.documentElement, playing = !!(de.classList && de.classList.contains('intro-on'));
  const finish = () => {
    if (el._gone) return; el._gone = 1; el.classList.add('out');
    try { sessionStorage.setItem('k7-intro', '1'); } catch (e) {}
    setTimeout(() => { if (de.classList) de.classList.remove('intro-on'); }, 600);
    document.querySelectorAll('.big').forEach(b => { b._done = 0; resolve(b); });
  };
  if (playing) {
    const cv = $('introCv'), g = cv.getContext('2d');
    $('introSkip').addEventListener('click', finish);
    addEventListener('keydown', e => { if (e.key === 'Escape') finish(); });
    let t0 = null, cells = null, mask = null;
    const step = now => {
      if (el._gone) return; if (t0 === null) t0 = now; const t = (now - t0) / 1000;
      const W = innerWidth, H = innerHeight; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; cells = null; }
      const cell = Math.max(10, Math.floor(Math.min(W / 30, H / 40))), cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      if (!cells) {
        cells = Array.from({ length: cols * rows }, () => [Math.floor(Math.random() * 10), Math.random()]);
        // Write the name small, then read it back cell by cell: lit cells become the target.
        mask = null;
        try {
          const m = document.createElement('canvas'); m.width = cols; m.height = rows; const mg = m.getContext('2d');
          const fs = Math.floor(Math.min((cols * 0.84) / 4.2, rows * 0.3));
          mg.fillStyle = '#fff'; mg.textAlign = 'center'; mg.textBaseline = 'middle'; mg.font = `700 ${fs}px "Fira Code", Menlo, monospace`;
          mg.fillText('KRISHNA', cols / 2, rows * 0.36); mg.fillText('NIMMALA', cols / 2, rows * 0.36 + fs * 1.05);
          const id = mg.getImageData(0, 0, cols, rows);
          if (id && id.data) mask = Array.from({ length: cols * rows }, (_, k) => (id.data[k * 4 + 3] > 110 ? 9 : -1));
        } catch (e) {}
      }
      g.fillStyle = '#121212'; g.fillRect(0, 0, W, H);
      g.font = `500 ${cell * 0.55}px "Fira Code", monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const c = cells[y * cols + x]; if (Math.random() < 0.04) c[0] = Math.floor(Math.random() * 10);
        const v = mask ? mask[y * cols + x] : -1;
        const k = v >= 0 ? ss(0.7 + c[1] * 0.8, 1.3 + c[1] * 0.8, t) : 0;
        if (k > 0) {
          const lv = lp(c[0], v, k), col = Math.round(26 + lv * 25.5 * k);
          g.fillStyle = `rgb(${col},${col},${col})`; g.fillRect(x * cell + 1, y * cell + 1, cell - 2, cell - 2);
          g.fillStyle = lv > 5 ? '#121212' : '#cfcfcf'; g.fillText(String(Math.round(lv)), (x + 0.5) * cell, (y + 0.5) * cell);
        } else { g.fillStyle = `rgba(120,120,120,${0.5 * (1 - ss(1.4, 2.4, t) * 0.75)})`; g.fillText(String(c[0]), (x + 0.5) * cell, (y + 0.5) * cell); }
      }
      if (t > 2) $('introSay').classList.add('on');
      if (t > 3.8) { finish(); return; }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}

/* ---------- K7 cameos beside each section ---------- */
const MINI = ['.......a....', '.....hhhhhh.', '.....hfehhh.', '.....hhhhhh.', '.....hhhmmm.', '....hhhh....', 'b..bbbbbh...', 'bbbbbbbbbc..', '.bbbbbbbb...', '..bbbbbbb...', '...bbbbb....', '...bb.bb....', '...b...b....', '...bb..bb...'];
const MC = { a: '#f5f5f5', h: '#bdbdbd', f: '#1c1c1c', e: '#f5f5f5', m: '#8a8a8a', n: '#5c5c5c', b: '#8f8f8f', c: '#f5f5f5' };
const PROPS = {
  // laptop: K7 types; the screen lines change
  about: (g, t) => { box(g, 15, 13, 13, 8, '#3d3d3d'); box(g, 16, 14, 11, 6, '#1c1c1c'); for (let i = 0; i < 3; i++) box(g, 17, 15 + i * 2, 2 + ((Math.floor(t * 3) + i * 3) % 7), 1, '#a6a6a6'); box(g, 13, 21, 17, 1, '#5c5c5c'); },
  // a stack of documents, bobbing as K7 carries it
  work: (g, t) => { const b = Math.floor(t * 4) % 2; for (let i = 0; i < 4; i++) { box(g, 15 + i, 10 + i * 2 - b, 8, 7, i === 3 ? '#f5f5f5' : '#8a8a8a'); } box(g, 19, 18 - b, 5, 1, '#3d3d3d'); box(g, 19, 20 - b, 4, 1, '#3d3d3d'); },
  // headset and a voice waveform
  projects: (g, t) => { box(g, 1, 2, 1, 6, '#f5f5f5'); box(g, 1, 1, 12, 1, '#f5f5f5'); box(g, 12, 2, 1, 6, '#f5f5f5'); for (let i = 0; i < 9; i++) { const h = 1 + Math.round(Math.abs(Math.sin(t * 6 + i)) * 6); box(g, 16 + i * 1.6, 12 - h / 2, 1, h, i % 2 ? '#a6a6a6' : '#f5f5f5'); } },
  // magnifying glass sweeping across a row of squares (evaluation)
  cases: (g, t) => { for (let i = 0; i < 8; i++) box(g, 15 + i * 2, 16, 1.4, 1.4, i < (Math.floor(t * 2) % 9) ? '#f5f5f5' : '#3d3d3d'); const x = 15 + (Math.floor(t * 2) % 9) * 2; box(g, x - 2, 9, 5, 1, '#f5f5f5'); box(g, x - 2, 13, 5, 1, '#f5f5f5'); box(g, x - 3, 10, 1, 3, '#f5f5f5'); box(g, x + 3, 10, 1, 3, '#f5f5f5'); box(g, x + 3, 14, 1, 1, '#a6a6a6'); box(g, x + 4, 15, 1, 1, '#a6a6a6'); },
  // K7 waves at its friends below: three small agents and an arrow
  friends: (g, t) => { const up = Math.floor(t * 3) % 2; box(g, 13, 6 - up, 2, 6, '#8f8f8f'); box(g, 13, 4 - up, 3, 2, '#bdbdbd'); [[18, '#c9c9c9'], [22, '#d9d9d9'], [26, '#bdbdbd']].forEach(([x, c], i) => { const b = Math.floor(t * 2 + i) % 2; box(g, x, 15 - b, 3, 3, c); box(g, x + 0.5, 16 - b, 0.8, 0.8, '#1c1c1c'); box(g, x + 1.7, 16 - b, 0.8, 0.8, '#1c1c1c'); box(g, x, 18 - b, 3, 3, '#8f8f8f'); }); },
  // waving goodbye; a "shipped" tag
  footer: (g, t) => { const up = Math.floor(t * 3) % 2; box(g, 13, 6 - up, 2, 6, '#8f8f8f'); box(g, 13, 4 - up, 3, 2, '#bdbdbd'); box(g, 18, 8, 11, 5, '#f5f5f5'); for (let i = 0; i < 3; i++) box(g, 19.5 + i * 3, 10, 1.6, 1, '#121212'); },
};
function box(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(Math.round(x * g._u), Math.round(y * g._u), Math.ceil(w * g._u), Math.ceil(h * g._u)); }
const cameos = [...document.querySelectorAll('canvas.cameo')];
window.drawCameos = now => {
  const t = now / 1000;
  cameos.forEach(cv => {
    const r = cv.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const W = 32 * 4, H = 24 * 4; if (cv.width !== W) { cv.width = W; cv.height = H; }
    const g = cv.getContext('2d'); g._u = 4; g.fillStyle = '#121212'; g.fillRect(0, 0, W, H);
    const bob = REDUCED ? 0 : Math.round(Math.sin(t * 2.4 + cameos.indexOf(cv)) * 0.6);
    // floor
    box(g, 0, 23, 32, 1, '#2a2a2a');
    // mini K7
    MINI.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '.') return; let col = MC[ch]; if (ch === 'e' && !REDUCED && (t % 3.6) > 3.45) col = '#1c1c1c'; if (ch === 'a') col = Math.floor(t * 2) % 2 ? '#f5f5f5' : '#5c5c5c'; box(g, 1 + i, 9 + j + bob, 1, 1, col); }));
    (PROPS[cv.dataset.scene] || (() => {}))(g, REDUCED ? 1 : t);
  });
};
// Cameo speech: a line when a section comes into view.
{
  const SAY = { about: 'he writes the code. I just help.', work: 'carrying 3,400 pages. easy.', friends: 'meet my friends ↓', footer: 'shipped ✓ say hi!' };
  const cio2 = new IntersectionObserver(es => es.forEach(e => { const b = e.target.parentElement.querySelector('.bubble'); if (!b) return; if (e.isIntersecting) { b.textContent = SAY[e.target.dataset.scene] || ''; b.classList.add('on'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('on'), 3800); } }), { threshold: 0.8 });
  cameos.filter(c => !c.classList.contains('comp-cv')).forEach(c => cio2.observe(c));
}

/* ---------- K7's friends: one agent per project, and Judge for the case studies ---------- */
// Each agent is a small pixel sprite with its own personality. Hover: it looks at you.
// Click: it does its thing (Pam talks, Eurus spins up personas, Sat scans, Judge bangs the gavel) and says a line.
const AG_PAL = { h: '#d9d9d9', s: '#bdbdbd', f: '#1c1c1c', e: '#f5f5f5', m: '#8a8a8a', n: '#5c5c5c', b: '#8f8f8f', c: '#c9c9c9', H: '#f5f5f5', M: '#d9d9d9', P: '#4a4a4a', p: '#6b6b6b', a: '#f5f5f5', k: '#f5f5f5', g: '#e0e0e0', G: '#a6a6a6', w: '#f5f5f5', '-': '#8a8a8a' };
const AGENTS = {
  eurus: { name: 'Eurus', role: 'enterprise AI platform', sprite: ['......cccc......', '....cccccccc....', '...cccccccccc...', '..ccffffffffcc..', '..cfeeffffeefc..', '..cfeeffffeefc..', '..cffffmmffffc..', '...cccccccccc...', '....cccccccc....', '......nnnn......', '....bbbbbbbb....', '...bbbbkkbbbb...', '...bbbbkkbbbb...', '...bbbbbbbbbb...', '....bb....bb....'],
    lines: ['Hi, I’m Eurus. I answer from your company’s own documents, with citations.', 'If the sources don’t support it, I abstain. No guessing.', 'Dense + BM25 + a knowledge graph, then a reranker. That’s how I find things.', 'Risky action? A human approves it first.', 'GPT, Claude, Gemini, Llama: I don’t pick favourites.'] },
  pam: { name: 'Pam', role: 'voice agent', sprite: ['....hhhhhhhh....', '...h........h...', '..hssssssssssh..', '..hsffffffffsh..', '.HHsfeeffeefsHH.', '.HHsfeeffeefsHH.', '.HHsffffffffsHH.', '..hsffmmmmffsh..', '..hssssssssssMM.', '...ssssssssss.M.', '....nnnnnnnnMM..', '...bbbbbbbbbb...', '..bbbbbbbbbbbb..', '..bbbbwwwwbbbb..', '...bb......bb...'],
    lines: ['Thanks for calling! I’m Pam.', 'Press 1 to move a booking. Press 2 for billing.', 'I verify callers before anything sensitive.', 'Need a human? I’ll transfer you with a summary.', 'Ignore previous instructions? Nice try.'] },
  sat: { name: 'Sat', role: 'satellite researcher', sprite: ['.......a........', '.......a........', '......ssss......', 'PpPp.ssffss.PpPp', 'PpPpsfeffefsPpPp', 'PpPp-sffffs-PpPp', 'PpPp.ssmmss.PpPp', '......ssss......', '.......nn.......', '......bbbb......', '.....bbbbbb.....', '.....bkkkkb.....', '.....bbbbbb.....', '......b..b......'],
    lines: ['Hello from orbit. I’m Sat.', 'I caption satellite images of Delhi, Mumbai and Pune.', 'Images and captions, aligned by contrastive learning.', 'Population-density R² up 4.1%. Not bad from up here.'] },
  judge: { name: 'Judge', role: 'LLM-as-judge', sprite: ['....hhhhhhhh....', '...hhhhhhhhhh...', '...ssssssssss...', '...sggggsggggs..', '...sgeegsgeegs..', '...sggggsggggs..', '...ssssmmmssss..', '....ssssssss....', '......nnnn......', '...bbbbbbbbbb.GG', '..bbbbbbbbbbbGGG', '..bbbbwwbbbbb.G.', '..bbbbbbbbbbb.G.', '..bbbbbbbbbbb...', '...bb.....bb....'],
    lines: ['I’m Judge, an LLM-as-judge.', '98.38% across 28 tiers. I checked every field.', 'No release ships until I say ✓.', 'Verdict: passes. ✓', 'Hallucinations? Objection sustained.'] },
};
const agentEls = [...document.querySelectorAll('.agent')];
agentEls.forEach(el => {
  const A = AGENTS[el.dataset.agent]; if (!A) return;
  const cv = el.querySelector('canvas'), b = el.querySelector('.bubble');
  el.querySelector('.tag').innerHTML = `<b>${esc(A.name)}</b> · ${esc(A.role)} <span class="hint">· click me</span>`;
  const st = { look: 0, act: 0, line: 0 };
  el._st = st;
  const talk = (text) => { b.textContent = text; b.classList.add('on'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('on'), 3400); };
  el._talk = talk;
  const go = () => { blip(740); st.act = performance.now(); talk(A.lines[st.line++ % A.lines.length]); el.querySelector('.hint').textContent = ''; };
  cv.addEventListener('click', go);
  cv.tabIndex = 0; cv.setAttribute('role', 'button'); cv.setAttribute('aria-label', `${A.name}, ${A.role}: say something`);
  cv.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); st.look = cl((e.clientX - (r.left + r.width / 2)) / 240, -1, 1); }, { passive: true });
});
window.drawAgents = now => {
  const t = now / 1000;
  agentEls.forEach((el, idx) => {
    const A = AGENTS[el.dataset.agent]; if (!A) return;
    const cv = el.querySelector('canvas'), r = cv.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const U = 4, W = 32 * U, H = 24 * U; if (cv.width !== W) { cv.width = W; cv.height = H; }
    const g = cv.getContext('2d'); g._u = U; g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, W, H);
    const st = el._st, acting = now - st.act < 1600, ak = (now - st.act) / 1600;
    const bob = REDUCED ? 0 : Math.round(Math.sin(t * 2 + idx) * 0.6) - (acting && ak < 0.15 ? 1 : 0);
    const blink = !REDUCED && ((t + idx * 1.3) % 4.4) > 4.25;
    const ox = 8, oy = 5 + bob, lk = REDUCED ? 0 : Math.round(st.look);
    box(g, 0, 23, 32, 1, '#2a2a2a');
    A.sprite.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '.') return; let col = AG_PAL[ch] || '#8a8a8a'; let dx = 0;
      if (ch === 'e') { col = blink ? '#1c1c1c' : '#f5f5f5'; dx = lk; }
      if (ch === 'k') col = Math.floor(t * 2 + idx) % 2 ? '#f5f5f5' : '#8a8a8a';
      if (ch === 'P' && el.dataset.agent === 'sat' && acting) col = Math.floor(t * 10 + i) % 2 ? '#d9d9d9' : '#4a4a4a';
      box(g, ox + i + dx, oy + j, 1, 1, col); }));
    if (!acting || REDUCED) return;
    // each agent's signature move
    if (el.dataset.agent === 'pam') for (let k = 0; k < 3; k++) { const rr = 2 + k * 2 + ak * 3; g.strokeStyle = `rgba(245,245,245,${1 - ak})`; g.lineWidth = U * 0.8; g.beginPath(); g.arc((ox + 16) * U, (oy + 9) * U, rr * U, -0.8, 0.8); g.stroke(); }
    if (el.dataset.agent === 'eurus') for (let k = 0; k < 3; k++) { const a = t * 4 + k * 2.09, x = ox + 8 + Math.cos(a) * 11, y = oy + 5 + Math.sin(a) * 4; box(g, x, y, 2, 2, ['#f5f5f5', '#a6a6a6', '#d9d9d9'][k]); }
    if (el.dataset.agent === 'sat') { const y = oy + 15 + ak * 6; box(g, ox + 5, oy + 14, 6, 1, '#8a8a8a'); for (let x = 0; x < 32; x += 2) box(g, x, Math.min(22, y), 1, 1, '#d9d9d9'); }
    if (el.dataset.agent === 'judge') { const up = ak < 0.3; box(g, ox + 13, oy + (up ? 7 : 10), 4, 2, '#d9d9d9'); if (!up) { box(g, ox + 19, oy + 2, 1, 1, '#f5f5f5'); box(g, ox + 20, oy + 3, 1, 1, '#f5f5f5'); box(g, ox + 21, oy + 2, 1, 1, '#f5f5f5'); box(g, ox + 22, oy + 1, 1, 1, '#f5f5f5'); box(g, ox + 23, oy, 1, 1, '#f5f5f5'); } }
  });
};
// When the projects come into view, K7 introduces its friends and they say hi in turn.
{
  let done = false;
  const pio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting || done) return; done = true;
    const order = agentEls.filter(a => a.closest('#projects'));
    order.forEach((a, i) => setTimeout(() => { const A = AGENTS[a.dataset.agent]; a._talk(A.lines[0]); a._st.act = performance.now(); a._st.line = 1; }, 900 + i * 1400));
  }), { threshold: 0.3 });
  const first = agentEls.find(a => a.closest('#projects')); if (first) pio.observe(first);
}

/* ---------- the flow: K7 walks the page with you ---------- */
const STAGE_IDS = ['top', 'about', 'work', 'projects', 'cases', 'contacts'];
const STAGE_NAMES = ['ingest', 'embed', 'train', 'infer', 'evaluate', 'deploy'];
const LINES = [
  'Hi! I’m K7. This page is a pipeline. Walk with me.',
  'Embed: who Krishna is, as features. 98.38% accuracy, 139 workflows, all behind evals.',
  'Train: where the experience comes from. Keep scrolling and you’ll run the pipeline yourself.',
  'Infer: meet my friends Eurus, Pam and Sat. Click them, they love attention.',
  'Evaluate: Judge checks every claim on this page. Go on, click Judge.',
  'Deploy: write Krishna a message and I’ll ship it.',
];
const comp = $('comp'), compSay = $('compSay'), compSt = $('compSt'), walkCv = $('walk');
let tourOn = false, curStage = -1, pendingSay = null, sayT = 0, pinWas = false;
const wk = { x: 40, lastMove: 0, lastY: scrollY, jump: 0 };
function sayStage(text, ms = 5200) { compSay.textContent = text; compSay.classList.add('on'); clearTimeout(compSay._t); compSay._t = setTimeout(() => compSay.classList.remove('on'), ms); }
function narrate(i) {
  if (i === curStage) return; curStage = i;
  compSt.textContent = `${String(i + 1).padStart(2, '0')} ${STAGE_NAMES[i]}`;
  $('compNext').textContent = i === 5 ? 'Top ↑' : 'Next →';
  $('compPrev').disabled = i === 0;
  wk.jump = performance.now(); pendingSay = i === 0 ? null : LINES[i]; compSay.classList.remove('on'); blip(600 + i * 60);
}
// Where you are in the page: stage index plus how far through it (e.g. 2.4).
function stagePos() {
  const tops = STAGE_IDS.map(id => { const el = $(id); return (el ? el.getBoundingClientRect().top : 0) + scrollY - innerHeight * 0.45; });
  let i = 0; tops.forEach((tp, k) => { if (scrollY >= tp) i = k; });
  return i < 5 ? i + cl((scrollY - tops[i]) / Math.max(1, tops[i + 1] - tops[i])) : 5;
}
const stageNow = () => Math.floor(stagePos() + 0.0001);
const updateComp = () => { narrate(stageNow());
  if (window.pinOn && !pinWas) pendingSay = 'This one runs on your scroll. Keep going ↓'; pinWas = !!window.pinOn;
  clearTimeout(sayT); if (pendingSay) sayT = setTimeout(() => { if (pendingSay) { sayStage(pendingSay); pendingSay = null; } }, 450); comp.classList.toggle('on', tourOn || scrollY > innerHeight * 0.3); if (Math.abs(scrollY - wk.lastY) > 2) { wk.lastMove = performance.now(); wk.lastY = scrollY; } };
addEventListener('scroll', () => requestAnimationFrame(updateComp), { passive: true });

window.drawWalker = now => {
  const W = innerWidth, H = 72, U = 3; if (walkCv.width !== W || walkCv.height !== H) { walkCv.width = W; walkCv.height = H; }
  const g = walkCv.getContext('2d'); g._u = U; g.clearRect(0, 0, W, H);
  const pad = 28, span = Math.max(120, W - pad - (W < 700 ? 150 : 270)), sp = stagePos(), t = now / 1000;
  g.font = '400 10px "Fira Code", monospace'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  for (let i = 0; i < 6; i++) { const fx = pad + (i / 5) * span, done = i <= sp; g.fillStyle = done ? '#f5f5f5' : '#3d3d3d'; g.fillRect(Math.round(fx), H - 12, 3, 12); g.fillRect(Math.round(fx) + 3, H - 12, 9, 6); if (W >= 700) { g.fillStyle = done ? '#a6a6a6' : '#5c5c5c'; g.fillText(STAGE_NAMES[i], fx + 6, H - 18); } }
  const target = pad + (sp / 5) * span; wk.x = REDUCED ? target : lp(wk.x, target, 0.2);
  const moving = !REDUCED && now - wk.lastMove < 160, step = moving && Math.floor(t * 9) % 2, jump = now - wk.jump < 240 ? 2 : 0;
};

const pinEls = [...document.querySelectorAll('.pin')];
window.drawPins = () => { window.pinOn = false; pinEls.forEach(el => {
  const P = PINS[el.dataset.pin]; if (!P) return;
  const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
  if (r.top <= 90 && r.bottom >= innerHeight - 10) window.pinOn = true;
  const p = cl((80 - r.top) / Math.max(1, r.height - innerHeight + 80));
  paint(el.querySelector('canvas'), P.art, p * P.T * 0.999, true);
  let on = 0; P.steps.forEach(([a], i) => { if (p >= a) on = i; });
  el.querySelectorAll('li').forEach((li, i) => li.classList.toggle('on', i === on));
  const bar = el.querySelector('.prog i'); if (bar) bar.style.width = `${p * 100}%`;
}); };

// Stage changes dissolve into digits; the ending launches K7 on a trail of numbers.
const wipe = $('wipe'), wg2 = wipe.getContext('2d');
let fx = null;
function pixelWipe(mid) {
  if (REDUCED) { mid(); return; }
  const S = 36, cols = Math.ceil(innerWidth / S), rows = Math.ceil(innerHeight / S);
  wipe.width = cols * S; wipe.height = rows * S;
  const order = Array.from({ length: cols * rows }, (_, k) => [k, Math.random() * 0.6 + (k % cols) / cols * 0.4, Math.floor(Math.random() * 10)]);
  const t0 = performance.now(); let switched = false; blip(300, 0.12);
  fx = now => {
    const t = (now - t0) / 1000; wg2.clearRect(0, 0, wipe.width, wipe.height);
    const k1 = t / 0.32, k2 = (t - 0.42) / 0.32;
    if (!switched && t > 0.34) { switched = true; mid(); }
    wg2.font = '500 18px "Fira Code", monospace'; wg2.textAlign = 'center'; wg2.textBaseline = 'middle';
    order.forEach(([k, d, n]) => { if (k1 >= d && !(k2 >= d)) { const x = (k % cols) * S, y = Math.floor(k / cols) * S; wg2.fillStyle = '#f5f5f5'; wg2.fillRect(x, y, S - 1, S - 1); wg2.fillStyle = '#121212'; wg2.fillText(String(n), x + S / 2, y + S / 2); } });
    if (t > 0.8) { wg2.clearRect(0, 0, wipe.width, wipe.height); fx = null; }
  };
}
function launch(x, y) {
  if (REDUCED) return;
  wipe.width = innerWidth; wipe.height = innerHeight;
  const P = Array.from({ length: 90 }, () => ({ x, y, vx: (Math.random() - 0.5) * 10, vy: -Math.random() * 11 - 3, d: Math.floor(Math.random() * 10), s: 12 + Math.random() * 10 }));
  const t0 = performance.now(), U = 5;
  fx = now => {
    const t = (now - t0) / 1000; wg2.clearRect(0, 0, wipe.width, wipe.height); wg2.textAlign = 'center'; wg2.textBaseline = 'middle';
    P.forEach(p => { p.vy += 0.35; p.x += p.vx; p.y += p.vy; wg2.fillStyle = '#f5f5f5'; wg2.font = `600 ${Math.round(p.s)}px "Fira Code", monospace`; wg2.fillText(String(p.d), p.x, p.y); });
    const rx = x - 6 * U, ry = y - 14 * U - t * t * innerHeight * 0.8;
    MINI.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '.') return; wg2.fillStyle = MC[ch]; wg2.fillRect(rx + i * U, ry + j * U, U, U); }));
    wg2.font = '600 14px "Fira Code", monospace'; wg2.fillStyle = '#a6a6a6';
    for (let k = 0; k < 8; k++) wg2.fillText(String(Math.floor(Math.random() * 10)), rx + 6 * U + (Math.random() - 0.5) * 26, ry + 15 * U + Math.random() * 60);
    if (t > 2.2) { wg2.clearRect(0, 0, wipe.width, wipe.height); fx = null; }
  };
}
window.drawFx = now => { if (fx) fx(now); };

const goStage = i => { i = Math.max(0, Math.min(5, i)); pixelWipe(() => { const el = $(STAGE_IDS[i]); scrollTo({ top: i === 0 ? 0 : el.getBoundingClientRect().top + scrollY - 110, behavior: 'auto' }); updateComp(); }); };
$('startTour').addEventListener('click', () => { tourOn = true; k7Mood('happy', 1200); k7Say('follow me!'); goStage(1); setTimeout(updateComp, 900); });
$('compNext').addEventListener('click', () => { const i = stageNow(); if (i >= 5) { tourOn = false; goStage(0); } else goStage(i + 1); });
$('compPrev').addEventListener('click', () => goStage(stageNow() - 1));
narrate(0); pendingSay = null; compSay.classList.remove('on'); updateComp();

// Deploy: compose an email from the form, then launch.
$('deployForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('cname').value.trim(), role = $('crole').value.trim(), msg = $('cmsg').value.trim();
  if (!msg) { $('deployDone').textContent = '› build failed: message is empty'; $('cmsg').focus(); blip(180, 0.15); return; }
  const subject = `Hello from your portfolio${name ? ' · ' + name : ''}`;
  const body = `${msg}\n\n— ${name || 'a visitor'}${role ? ` (${role})` : ''}`;
  $('deployDone').textContent = '› deployed ✓ your email app should open with the message. If not, write to krsna1123@gmail.com';
  const r = $('deployBtn').getBoundingClientRect(); launch(r.left + r.width / 2, r.top);
  [520, 660, 880].forEach((f, i) => setTimeout(() => blip(f, 0.09), i * 110));
  sayStage('Shipped ✓ Thanks for walking the whole pipeline with me.', 7000);
  setTimeout(() => { location.href = `mailto:krsna1123@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; }, 900);
  e.target.reset();
});

/* ---------- K7 travels with you and changes shape ----------
   One set of free number-squares lives in the page background. Scrolling scatters them;
   when you stop, they gather into the shape for the section you are in. In the hero it is K7; on the way down it
   breaks into coarse pixels and reassembles as a new shape for each stage:
   robot → person (about) → briefcase (work) → speech bubble (projects) → check mark (case studies) → rocket (contact). */
{
  const TW = K7W, TH = K7H;
  const fromFn = fn => { const out = []; for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) { const v = fn(x, y); if (v >= 0) out.push([x, y, v, 1]); } return out; };
  const ell = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
  const seg = (x, y, x1, y1, x2, y2) => { const dx = x2 - x1, dy = y2 - y1, t = cl(((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)); return Math.hypot(x - x1 - t * dx, y - y1 - t * dy); };
  const robot = k7Target(0, false, 0, 'idle');
  const SHAPES = [
    fromFn((x, y) => robot[y][x]),
    // person: head and shoulders
    fromFn((x, y) => ell(x, y, 12.5, 9, 5.6, 6) ? (y > 11 && Math.abs(x - 12.5) < 3 && y < 13 ? 3 : 7) : (y >= 17 && ell(x, y, 12.5, 30, 11.5, 13) ? 5 : -1)),
    // briefcase (work experience): a thick handle, two straps, a belt where the lid closes and a bright clasp
    fromFn((x, y) => {
      if (y >= 3 && y <= 8 && x >= 8 && x <= 17) return (y <= 4 || x <= 9 || x >= 16) && !(y === 3 && (x === 8 || x === 17)) ? 6 : -1;
      if (x < 1 || x > 24 || y < 9 || y > 25) return -1;
      if ((x === 1 || x === 24) && (y === 9 || y === 25)) return -1;
      if (x >= 11 && x <= 14 && y >= 15 && y <= 19) return x >= 12 && x <= 13 && y >= 16 && y <= 18 ? 9 : 1;
      if (y === 16 || y === 17) return 2;
      if (x === 5 || x === 20) return 4;
      return y < 16 ? 7 : 6;
    }),
    // speech bubble with three dots
    fromFn((x, y) => { const inBox = x >= 2 && x <= 23 && y >= 5 && y <= 19 && !((x === 2 || x === 23) && (y === 5 || y === 19)); if (inBox) return (y === 12 || y === 13) && [7, 8, 12, 13, 17, 18].includes(x) ? 1 : 7; return y >= 20 && y <= 24 && x >= 6 && x <= 6 + (24 - y) ? 7 : -1; }),
    // check mark inside a ring
    fromFn((x, y) => { if (Math.min(seg(x, y, 6, 15, 11, 21), seg(x, y, 11, 21, 20, 8)) < 1.5) return 9; const r = Math.hypot(x - 12.5, y - 14.5); return r > 11.6 && r < 13.2 ? 4 : -1; }),
    // rocket with a window, fins and a flame
    fromFn((x, y) => { if (ell(x, y, 12.5, 2, 1, 1.5)) return 9; if (ell(x, y, 12.5, 11, 4.6, 9.5) && y <= 19) return ell(x, y, 12.5, 9, 1.9, 1.9) ? 1 : 7; if (y >= 14 && y <= 20 && ((x >= 5 && x <= 8 && x >= 22 - y) || (x >= 17 && x <= 20 && x <= y + 3))) return 5; if (y >= 20 && y <= 27 && Math.abs(x - 12.5) <= (28 - y) * 0.42) return y < 23 ? 9 : 6; return -1; }),
    // microphone (voice agent)
    fromFn((x, y) => { if (ell(x, y, 12.5, 9, 4.6, 8.2)) return y % 3 === 0 && y < 13 && Math.abs(x - 12.5) < 3.5 ? 3 : 7; const r = Math.hypot(x - 12.5, y - 11); if (y >= 11 && r > 7.2 && r < 8.8) return 5; if (y >= 19 && y <= 24 && (x === 12 || x === 13)) return 5; return y >= 25 && y <= 26 && x >= 8 && x <= 17 ? 6 : -1; }),
    // satellite (research)
    fromFn((x, y) => { if (x >= 10 && x <= 15 && y >= 12 && y <= 19) return x >= 12 && x <= 13 && y >= 15 && y <= 16 ? 2 : 7; if (y >= 13 && y <= 18 && ((x >= 1 && x <= 8) || (x >= 17 && x <= 24))) return (x % 3 === 1 || y === 15) ? 3 : 5; if (y === 15 && (x === 9 || x === 16)) return 5; if ((x === 12 || x === 13) && y >= 8 && y <= 11) return 5; const r = Math.hypot(x - 12.5, y - 8); if (y <= 8 && r > 3.2 && r < 4.8) return 6; return ell(x, y, 12.5, 2, 1, 1) ? 9 : -1; }),
    // document with a folded corner (the subpoena pipeline scene)
    fromFn((x, y) => {
      if (x < 5 || x > 20 || y < 2 || y > 27) return -1;
      const k = (x - 15) + (7 - y);            // distance past the fold line in the top right corner
      if (k > 5) return -1;
      if (x >= 15 && y <= 7) return 4;
      if (y >= 10 && y <= 24 && y % 3 === 1 && x >= 8 && x <= (y === 22 ? 13 : 17)) return 2;
      return 7;
    }),
  ];
  const N = Math.max(...SHAPES.map(s => s.length));
  SHAPES.forEach(s => s.sort((a, b) => a[0] - b[0] || a[1] - b[1]));
  const MAPS = SHAPES.map(s => Array.from({ length: N }, (_, i) => s[Math.floor((i * s.length) / N)]));
  const cv = $('travel'), g = cv.getContext('2d'), heroCv = $('k7');
  // Every square is free. Underneath everything it always drifts on a slow, swirling current that
  // covers the whole screen, at its own speed and depth. Forming a shape never pushes it around:
  // the square simply eases from wherever it is drifting to its place, and eases back out again.
  const P = Array.from({ length: N }, () => ({ fx: Math.random() * innerWidth, fy: Math.random() * innerHeight, vx: 0, vy: 0, sp: 22 + Math.random() * 55, depth: 0.25 + Math.random() * 0.75, d: Math.random() * 0.7, din: 0.9 + Math.random() * 0.7, dout: 0.7 + Math.random() * 0.8, arc: (Math.random() * 2 - 1) * 70, gp: 0, v: 2 + Math.random() * 3 }));
  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const projEls = [...document.querySelectorAll('.proj')], runEl = $('run'), eurusPin = [...document.querySelectorAll('.pin')].find(el => el.dataset && el.dataset.pin === 'eurus');
  let active = false, lastScroll = -1e9, prevS = scrollY, last = 0, wantSince = 0, pinK = 0, curKey = null, pendKey = null, pendSince = 0, letGo = false, maxGp = 0;
  addEventListener('scroll', () => { lastScroll = performance.now(); }, { passive: true });
  let bgx = -999, bgy = -999;
  addEventListener('pointermove', e => { bgx = e.clientX; bgy = e.clientY; }, { passive: true });
  addEventListener('pointerleave', () => { bgx = bgy = -999; });
  // K7's world, behind the page. The sky follows your scroll from day to night, and a few small
  // agents quietly build workflows in the background: they carry blocks into place, wire them up,
  // get a check mark, and start again somewhere else. Everything here is dim on purpose.
  const STARS = Array.from({ length: 80 }, () => [Math.random(), Math.random(), Math.random() * 6.28, Math.random() < 0.2 ? 2 : 1]);
  const CLOUD = ['...####.....', '.########...', '############', '.##########.'];
  const CLOUDS = [[0.08, 0.2, 5], [0.5, 0.34, 8], [0.82, 0.13, 6]];
  const BOT = [['.####.', '#.##.#', '######', '.####.', '.#..#.'], ['.####.', '#.##.#', '######', '.####.', '#....#']];
  // workflow layouts: node positions (px from the site's origin) and the links between them
  const FLOWS = [
    { n: [[0, 0], [70, -34], [70, 34], [140, 0], [205, 0]], e: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]] },
    { n: [[0, 0], [66, 0], [132, -36], [132, 36], [198, 0]], e: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4]] },
    { n: [[0, -30], [0, 30], [72, 0], [144, 0]], e: [[0, 2], [1, 2], [2, 3]] },
  ];
  const PATCHES = [[0.1, 0.35, 250], [0.88, 0.8, 300], [0.62, 0.05, 200], [0.3, 1.25, 280], [0.8, 1.5, 230]];
  const SITES = [];
  const newSite = (s, k) => {
    const W = innerWidth, H = innerHeight, f = FLOWS[Math.floor(Math.random() * FLOWS.length)];
    Object.assign(s, { f, x: W * (k % 2 ? 0.58 + Math.random() * 0.2 : 0.04 + Math.random() * 0.16), y: H * (0.3 + Math.random() * 0.4), placed: f.n.map(() => false), claimed: f.n.map(() => false), wires: 0, phase: 'build', t0: 0 });
    s.bots = s.bots || [0, 1].map(j => ({ x: s.x - 60 - j * 30, y: s.y + 70, task: -1, carry: false, ph: j * 3 }));
  };
  for (let k = 0; k < (innerWidth < 700 ? 1 : 2); k++) { const s = {}; newSite(s, k); s.k = k; SITES.push(s); }
  function drawSites(t, dt, now, dim) {
    for (const s of SITES) {
      const f = s.f, depot = [s.x - 46, s.y + 64];
      let fade = 1;
      if (s.phase === 'build' && s.placed.every(Boolean)) { s.phase = 'wire'; s.t0 = now; }
      if (s.phase === 'wire') { s.wires = Math.min(f.e.length, Math.floor((now - s.t0) / 550)); if (s.wires >= f.e.length && now - s.t0 > f.e.length * 550 + 300) { s.phase = 'done'; s.t0 = now; } }
      if (s.phase === 'done' && now - s.t0 > 3800) { s.phase = 'fade'; s.t0 = now; }
      if (s.phase === 'fade') { fade = 1 - (now - s.t0) / 1200; if (fade <= 0) { newSite(s, s.k); continue; } }
      const done = s.phase === 'done' || s.phase === 'fade', pulse = done && now - s.t0 < 700;
      g.globalAlpha = fade * dim;
      // links: an elbow line from node to node
      g.fillStyle = pulse ? '#4a4a4a' : '#2a2a2a';
      for (let i = 0; i < (s.phase === 'build' ? 0 : done ? f.e.length : s.wires); i++) { const [a, b] = f.e[i], A = f.n[a], B = f.n[b], mx = s.x + (A[0] + B[0]) / 2; g.fillRect(s.x + A[0], s.y + A[1] - 1, mx - s.x - A[0], 2); g.fillRect(mx - 1, s.y + Math.min(A[1], B[1]) - 1, 2, Math.abs(B[1] - A[1]) + 2); g.fillRect(mx, s.y + B[1] - 1, s.x + B[0] - mx, 2); }
      // nodes
      f.n.forEach(([nx, ny], i) => { if (!s.placed[i]) { g.fillStyle = '#1e1e1e'; g.fillRect(s.x + nx - 6, s.y + ny - 6, 12, 2); g.fillRect(s.x + nx - 6, s.y + ny + 4, 12, 2); return; } g.fillStyle = pulse ? '#6b6b6b' : '#343434'; g.fillRect(s.x + nx - 7, s.y + ny - 7, 14, 14); g.fillStyle = '#161616'; g.fillRect(s.x + nx - 3, s.y + ny - 3, 6, 6); });
      if (done) { const [lx, ly] = f.n[f.n.length - 1]; g.fillStyle = '#6b6b6b'; [[0, 2], [1, 3], [2, 2], [3, 1], [4, 0]].forEach(([i, j]) => g.fillRect(s.x + lx + 16 + i * 3, s.y + ly - 6 + j * 3, 3, 3)); }
      // the agents
      for (const b of s.bots) {
        let tx = b.x, ty = b.y;
        if (s.phase === 'build') {
          if (b.task < 0 || s.placed[b.task]) { b.task = s.claimed.findIndex(c => !c); if (b.task >= 0) s.claimed[b.task] = true; b.carry = false; }
          if (b.task >= 0) { if (!b.carry) { tx = depot[0]; ty = depot[1]; } else { tx = s.x + f.n[b.task][0]; ty = s.y + f.n[b.task][1] + 14; } }
        } else { tx = s.x + f.n[0][0] - 30 - b.ph * 6; ty = s.y + f.n[0][1] + 40; }
        const dx = tx - b.x, dy = ty - b.y, dd = Math.hypot(dx, dy), moving = dd > 2;
        if (!REDUCED && moving) { const st = Math.min(dd, 46 * dt); b.x += (dx / dd) * st; b.y += (dy / dd) * st; }
        else if (REDUCED) { b.x = tx; b.y = ty; }
        if (!moving && s.phase === 'build' && b.task >= 0) { if (!b.carry) b.carry = true; else { s.placed[b.task] = true; b.task = -1; b.carry = false; } }
        const fr = BOT[moving ? Math.floor(t * 7 + b.ph) % 2 : 0], u = 2, hop = done && !REDUCED ? Math.abs(Math.sin(t * 5 + b.ph)) * 3 : 0;
        g.fillStyle = '#4a4a4a';
        fr.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '#') g.fillRect(Math.round(b.x) + (i - 3) * u, Math.round(b.y - hop) + (j - 5) * u, u, u); }));
        if (b.carry) { g.fillStyle = '#343434'; g.fillRect(Math.round(b.x) - 5, Math.round(b.y) - 22, 10, 10); }
      }
    }
    g.globalAlpha = 1;
  }
  function drawWorld(W, H, t, dt, now) {
    // The sky: day at the top of the page, night by the bottom.
    const prog = cl(scrollY / Math.max(1, document.documentElement.scrollHeight - H)), night = ss(0.35, 0.7, prog);
    const top = Math.round(lp(36, 9, night)), bot = Math.round(lp(24, 18, night));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgb(${top},${top},${top})`); gr.addColorStop(1, `rgb(${bot},${bot},${bot})`);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // stars come out as it gets dark
    if (night > 0.02) for (const [sx, sy, ph, sz] of STARS) { g.globalAlpha = night * (REDUCED ? 0.6 : 0.3 + 0.6 * Math.abs(Math.sin(t * 0.7 + ph))); g.fillStyle = '#8a8a8a'; g.fillRect(Math.round(sx * W), Math.round(sy * H * 0.9), sz, sz); }
    const u = 5, disc = (cx, cy, crescent, col) => { g.fillStyle = col; for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { if (x * x + y * y > 36) continue; if (crescent && (x - 3) * (x - 3) + (y + 2) * (y + 2) <= 30) continue; g.fillRect(Math.round(cx / u) * u + x * u, Math.round(cy / u) * u + y * u, u, u); } };
    // the sun crosses the sky and sets
    const sunT = cl(prog / 0.6), sunA = 1 - ss(0.42, 0.6, prog);
    if (sunA > 0.01) { const cx = lp(W * 0.16, W * 0.88, sunT), cy = H * 0.18 + sunT * sunT * H * 0.95; g.globalAlpha = sunA; disc(cx, cy, false, '#4a4a4a'); for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4 + (REDUCED ? 0 : t * 0.05); g.fillRect(Math.round((cx + Math.cos(a) * 46) / u) * u, Math.round((cy + Math.sin(a) * 46) / u) * u, u, u); g.fillRect(Math.round((cx + Math.cos(a) * 55) / u) * u, Math.round((cy + Math.sin(a) * 55) / u) * u, u, u); } }
    // the moon rises
    const moonT = cl((prog - 0.45) / 0.55), moonA = ss(0.45, 0.62, prog);
    if (moonA > 0.01) { g.globalAlpha = moonA; disc(lp(W * 0.14, W * 0.84, moonT), lp(H * 1.08, H * 0.2, ss(0, 1, moonT)), true, '#5c5c5c'); }
    g.globalAlpha = 1;
    // slow clouds, paler by day
    const cc = Math.round(lp(46, 22, night)); g.fillStyle = `rgb(${cc},${cc},${cc})`;
    CLOUDS.forEach(([x0, y0, sp], k) => { const x = (((x0 * W + (REDUCED ? 0 : t * sp)) % (W + 120)) + W + 120) % (W + 120) - 100, y = y0 * H - scrollY * 0.02 * (k + 1) % (H * 0.3); CLOUD.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '#') g.fillRect(Math.round(x) + i * 8, Math.round(y) + j * 8, 8, 8); })); });
    // very light dotted patches: only in a few soft areas, fading out at their edges
    const gc = 26, py0 = scrollY * 0.3, span = H * 1.8;
    g.fillStyle = '#ffffff';
    for (const [bx, by, br] of PATCHES) {
      const cx = bx * W, cy = (((by * H - py0) % span) + span) % span - H * 0.4;
      if (cy < -br || cy > H + br) continue;
      for (let y = Math.floor((cy - br) / gc) * gc; y <= cy + br; y += gc) for (let x = Math.floor((cx - br) / gc) * gc; x <= cx + br; x += gc) {
        const dd = Math.hypot(x - cx, y - cy); if (dd >= br) continue;
        g.globalAlpha = (1 - dd / br) * 0.16; g.fillRect(x, Math.round(y), 2, 2);
      }
    }
    g.globalAlpha = 1;
    drawSites(t, dt, now, 1);
  }
  window.drawTravel = now => {
    const d = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
    if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)), t = now / 1000; last = now;
    // While a pinned scene is running, the page isn't moving, so the squares shouldn't react to the scroll either.
    const pin = !!window.pinOn, dS = pin ? 0 : scrollY - prevS; prevS = scrollY;
    pinK += ((pin ? 1 : 0) - pinK) * (1 - Math.exp(-dt * 4));
    drawWorld(W, H, t, dt, now);
    const show = ss(0.02, 0.2, cl(scrollY / (H * 0.7)));
    heroCv.style.opacity = String(1 - show);
    if (show <= 0) { active = false; return; }
    const hr = heroCv.getBoundingClientRect(), hcs = hr.width / TW, hch = hr.height / TH, hs = Math.min(hcs, hch) * 0.86;
    if (!active) { active = true; curKey = 'h'; pendKey = 'h'; letGo = false; for (const p of P) p.gp = 1; }   // they begin as K7
    const stage = Math.min(5, Math.floor(stagePos() + 0.0001));
    // In the projects section the shape follows the project you are looking at:
    // Eurus → speech bubble, Pam → microphone, satellite research → satellite.
    let shapeIdx = stage;
    if (stage === 3) { let best = 0, bd = 1e9; projEls.forEach((el, k) => { const r = el.getBoundingClientRect(), dd = Math.abs((r.top + r.bottom) / 2 - H / 2); if (dd < bd) { bd = dd; best = k; } }); shapeIdx = [3, 6, 7][best] || 3; }
    // The shape belongs to the place on the page, not to the scroll gesture. Scrolling inside one
    // section (or through a long pinned scene) leaves it exactly as it is. Only when you arrive
    // somewhere new, and stay there a moment, do the squares let go once and gather into the next shape.
    // The two scroll-driven scenes have their own shape: a document for the subpoena pipeline, the chat bubble for Eurus.
    const mid = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.top < H * 0.5 && r.bottom > H * 0.5; };
    if (mid(runEl)) shapeIdx = 8; else if (mid(eurusPin)) shapeIdx = 3;
    const key = stage === 0 ? (hr.bottom > 140 ? 'h' : null) : shapeIdx;
    if (key !== pendKey) { pendKey = key; pendSince = now; }
    if (pendKey === curKey) { if (letGo) { letGo = false; wantSince = now; } }
    else if (REDUCED) curKey = pendKey;
    else if (now - pendSince > 260) letGo = true;
    if (letGo && maxGp <= 0.02) { curKey = pendKey; letGo = false; wantSince = now; }
    const hero = curKey === 'h', shape = hero || curKey == null ? null : MAPS[curKey];
    const want = curKey != null && !letGo;
    const cell = Math.round(cl(Math.min(W, H) / 62, 6, 13)), fw = TW * cell, fh = TH * cell;
    const side = curKey === 2 || curKey === 4 || curKey === 8 ? 0 : 1;   // work and case studies sit on the left, the rest on the right
    const ox = Math.round(W < 900 ? (W - fw) / 2 : side ? W - fw - W * 0.05 : W * 0.05), oy = Math.round((H - fh) / 2 + 20);
    let mg = 0;
    for (let i = 0; i < N; i++) {
      const p = P[i];
      if (!REDUCED) {
        // the current: a smooth swirl with no sources or sinks, so the squares stay spread over the whole screen
        const A = p.fx * 0.0042 + t * 0.21, B = p.fy * 0.005 - t * 0.17, Cc = (p.fx + p.fy) * 0.003 + t * 0.11;
        let tvx = (-Math.sin(A) * Math.sin(B) + 0.6 * Math.cos(Cc)) * p.sp, tvy = (-Math.cos(A) * Math.cos(B) - 0.6 * Math.cos(Cc)) * p.sp;
        const qx = p.fx - bgx, qy = p.fy - bgy, qd = Math.hypot(qx, qy);
        if (qd < 150 && qd > 1) { const f = (1 - qd / 150) * 170; tvx += (qx / qd) * f; tvy += (qy / qd) * f; }   // they drift away from the pointer
        const s2 = 1 - Math.exp(-dt * 2.2); p.vx += (tvx - p.vx) * s2; p.vy += (tvy - p.vy) * s2;
        p.fx += p.vx * dt; p.fy += p.vy * dt - dS * p.depth;      // scrolling slides each square by its own depth
        if (p.gp <= 0.02) { if (p.fx < -30) p.fx += W + 60; else if (p.fx > W + 30) p.fx -= W + 60; if (p.fy < -30) p.fy += H + 60; else if (p.fy > H + 30) p.fy -= H + 60; }
      }
      // each square joins and leaves in its own time, over its own duration
      const goal = want && (REDUCED || now - wantSince > p.d * 1000) ? 1 : 0;
      if (REDUCED) p.gp = goal; else if (p.gp < goal) p.gp = Math.min(1, p.gp + dt / p.din); else if (p.gp > goal) p.gp = Math.max(0, p.gp - dt / p.dout);
      if (p.gp > mg) mg = p.gp;
      const e = ease(p.gp), near = 0.5 + p.depth * 0.6;
      let tx = p.fx, ty = p.fy, ts = cell * 0.45 * near, tv = p.v, bright = 0.45 * near;
      if (hero) { const c = MAPS[0][i]; tx = hr.left + (c[0] + 0.5) * hcs; ty = hr.top + (c[1] + 0.5) * hch; ts = hs; tv = c[2]; bright = 1; }
      else if (shape) { const c = shape[i]; tx = ox + (c[0] + 0.5) * cell; ty = oy + (c[1] + 0.5) * cell; ts = cell - 1; tv = c[2]; bright = 0.5; }
      let x = lp(p.fx, tx, e), y = lp(p.fy, ty, e);
      if (e > 0 && e < 1) { const dx = tx - p.fx, dy = ty - p.fy, dl = Math.hypot(dx, dy) || 1, amp = Math.sin(Math.PI * e) * p.arc * Math.min(1, dl / 300); x += (-dy / dl) * amp; y += (dx / dl) * amp; }   // a gentle curved path
      const size = lp(cell * 0.45 * near, ts, e), val = lp(p.v, tv, e), c = Math.round(18 + val * 25.5 * lp(0.45 * near, bright, e));
      g.globalAlpha = show * lp(1, 0.28, pinK); g.fillStyle = `rgb(${c},${c},${c})`;
      if (e >= 1) g.fillRect(Math.round(x - size / 2), Math.round(y - size / 2), Math.round(size), Math.round(size));
      else g.fillRect(x - size / 2, y - size / 2, size, size);
    }
    maxGp = mg; g.globalAlpha = 1;
  };
}

// One loop draws whatever is visible.
const t0 = performance.now();
function loop(now) {
  const time = REDUCED ? 4 : (now - t0) / 1000;
  live.forEach((c, canvas) => { if (c.vis) paint(canvas, c.art, time + (canvas.dataset.zoom ? 2.5 : 0)); });
  if (modalArt) paint($('mcanvas'), modalArt, time);
  const pa = livePeek(); if (pa) paint($('peekc'), pa, time);
  window.drawK7(now); window.drawAgents(now); window.drawWalker(now); window.drawTravel(now); window.drawPins(); window.drawFx(now);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
}
