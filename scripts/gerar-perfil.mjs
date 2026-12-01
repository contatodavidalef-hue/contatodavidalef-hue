// Gera o README.md do perfil e todos os SVGs de assets/.
// Edite os textos no objeto PERFIL abaixo e rode:  node scripts/gerar-perfil.mjs
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const ASSETS = join(RAIZ, 'assets');

// ───────────────────────── CONTEÚDO ─────────────────────────
const PERFIL = {
  usuario: 'contatodavidalef-hue',
  nome: 'David Alef',
  titulo: 'Full-Stack Developer',
  subtitulo: 'Dados, BI & Automação de Processos',
  frase: 'Transformo processos manuais em sistemas, dashboards e automações.',
  tags: ['React', 'TypeScript', 'Node.js', 'Python'],

  // Deixe vazio ('') para esconder o botão.
  linkedin: '',
  email: '',
  cidade: '',

  // Terminal "neofetch" da seção Sobre mim
  host: 'david@dev',
  monograma: 'DA',
  neofetch: [
    ['Nome', 'David Alef'],
    ['Cargo', 'Full-Stack Developer'],
    ['Foco', 'Dados, BI & Automação de Processos'],
    ['Front', 'React · TypeScript · JavaScript · Tailwind'],
    ['Back', 'Node.js · Express · REST APIs · PostgreSQL'],
    ['Dados', 'Python · Pandas · SQL · Power BI · Excel'],
    ['Agora', 'Construindo sistemas web full-stack'],
    ['Status', 'Aberto a projetos, freelas e vagas'],
  ],
  lema: 'Se uma tarefa se repete, ela merece virar código.',
  // Parágrafo em texto logo abaixo do terminal (aceita **negrito** do Markdown)
  sobreTexto:
    'Desenvolvedor full-stack com foco em **dados, BI e automação de processos**. ' +
    'Construo aplicações completas com **React, TypeScript e Node.js** e uso **Python** para ' +
    'tratar dados e automatizar tarefas, transformando planilhas e processos manuais em ' +
    'sistemas e dashboards que ajudam a decidir.',

  servicos: [
    {
      n: 'A', titulo: 'Sistemas web',
      linhas: ['Aplicações completas com', 'React, TypeScript e Node.js,', 'do layout à API.'],
    },
    {
      n: 'B', titulo: 'Dados & BI',
      linhas: ['Dashboards e relatórios que', 'transformam planilhas em', 'informação para decidir.'],
    },
    {
      n: 'C', titulo: 'Automação',
      linhas: ['Scripts em Python e Node', 'que eliminam tarefas', 'repetitivas e manuais.'],
    },
  ],

  // Órbitas da seção Stack (de dentro para fora). Cada item: [nome, cor da bolinha].
  stack: [
    ['Linguagens', [['TypeScript', '#3178C6'], ['JavaScript', '#F7DF1E'], ['Python', '#4B8BBE'], ['SQL', '#E38C00'], ['HTML', '#E34F26']]],
    ['Frameworks', [['React', '#61DAFB'], ['Node.js', '#5FA04E'], ['Express', '#9CA3AF'], ['Tailwind', '#38BDF8'], ['Pandas', '#A78BFA'], ['CSS', '#663399']]],
    ['Dados · Infra · Ferramentas', [['PostgreSQL', '#4169E1'], ['Power BI', '#F2C811'], ['Excel', '#21A366'], ['Git', '#F05032'], ['GitHub', '#8B949E'], ['Docker', '#2496ED'], ['Linux', '#FCC624'], ['VS Code', '#007ACC']]],
  ],

  // Adicione seus projetos aqui. Exemplo:
  // { nome: 'Meu Projeto', descricao: ['Linha 1', 'Linha 2'], tags: ['React', 'Node.js'],
  //   repo: 'https://github.com/contatodavidalef-hue/meu-projeto', demo: '' },
  projetos: [],
};

// ───────────────────────── VISUAL ─────────────────────────
const TEMAS = {
  dark: {
    bg: '#0A0F1C', painel: '#101829', borda: '#1E2A44', texto: '#E8EEF9', suave: '#8C9AB5',
    acento: '#34D399', acento2: '#38BDF8', grade: '#16203A',
  },
  light: {
    bg: '#F6F9FC', painel: '#FFFFFF', borda: '#DCE4EF', texto: '#0E1726', suave: '#5B6880',
    acento: '#059669', acento2: '#0284C7', grade: '#E8EEF6',
  },
};
const SANS = "'Segoe UI', 'Inter', 'Helvetica Neue', Arial, sans-serif";
const MONO = "'JetBrains Mono', 'Fira Code', Consolas, 'Courier New', monospace";

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const larguraTexto = (s, tam, mono = false) => s.length * tam * (mono ? 0.6 : 0.56);

function svg(w, h, t, corpo, titulo) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(titulo)}">
<title>${esc(titulo)}</title>
<defs>
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.acento}"/><stop offset="1" stop-color="${t.acento2}"/></linearGradient>
  <pattern id="grade" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="${t.grade}" stroke-width="1"/></pattern>
  <radialGradient id="brilho" cx="0.85" cy="0.2" r="0.6"><stop offset="0" stop-color="${t.acento}" stop-opacity="0.18"/><stop offset="1" stop-color="${t.acento}" stop-opacity="0"/></radialGradient>
</defs>
${corpo}
</svg>
`;
}

function chip(x, y, texto, t, { tam = 14, mono = true, cheio = false } = {}) {
  const w = larguraTexto(texto, tam, mono) + 28;
  const h = tam + 16;
  return {
    w,
    s: `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="${h / 2}" fill="${cheio ? t.acento : t.painel}" fill-opacity="${cheio ? 0.12 : 1}" stroke="${cheio ? t.acento : t.borda}"/>
<text x="${w / 2}" y="${h / 2 + tam * 0.36}" text-anchor="middle" font-family="${mono ? MONO : SANS}" font-size="${tam}" fill="${cheio ? t.acento : t.texto}">${esc(texto)}</text></g>`,
  };
}

// HERO
function hero(t, mobile) {
  const W = mobile ? 600 : 1200, H = mobile ? 400 : 360, P = mobile ? 32 : 64;
  const nomeTam = mobile ? 46 : 72;
  let y = mobile ? 92 : 132;
  let c = `<rect width="${W}" height="${H}" rx="20" fill="${t.bg}"/>
<rect width="${W}" height="${H}" rx="20" fill="url(#grade)"/>
<rect width="${W}" height="${H}" rx="20" fill="url(#brilho)"/>
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="20" fill="none" stroke="${t.borda}"/>
<text x="${P}" y="${y - (mobile ? 40 : 62)}" font-family="${MONO}" font-size="${mobile ? 13 : 15}" fill="${t.acento}">~/${esc(PERFIL.usuario)} <tspan fill="${t.suave}">$ whoami</tspan><tspan fill="${t.acento}">▋<animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite"/></tspan></text>
<text x="${P}" y="${y + 6}" font-family="${SANS}" font-size="${nomeTam}" font-weight="800" fill="${t.texto}" letter-spacing="-1.5">${esc(PERFIL.nome)}<tspan fill="url(#g)">.</tspan></text>`;
  y += mobile ? 48 : 62;
  c += `<text x="${P}" y="${y}" font-family="${SANS}" font-size="${mobile ? 22 : 30}" font-weight="600" fill="url(#g)">${esc(PERFIL.titulo)}</text>`;
  y += mobile ? 30 : 38;
  c += `<text x="${P}" y="${y}" font-family="${SANS}" font-size="${mobile ? 16 : 20}" fill="${t.suave}">${esc(PERFIL.subtitulo)}</text>`;
  if (!mobile) {
    y += 34;
    c += `<text x="${P}" y="${y}" font-family="${SANS}" font-size="17" fill="${t.texto}" opacity="0.85">${esc(PERFIL.frase)}</text>`;
  }
  y += mobile ? 34 : 34;
  let x = P;
  for (const tag of PERFIL.tags) {
    const ch = chip(x, y, tag, t, { tam: mobile ? 12 : 14, cheio: true });
    c += ch.s;
    x += ch.w + 10;
  }
  if (!mobile) {
    // painel de "código" decorativo
    const cx = 860, cy = 70, cw = 280, ch = 220;
    const linhas = [
      [['const ', t.acento2], ['dev', t.texto], [' = {', t.suave]],
      [['  foco: ', t.suave], ["'full-stack'", t.acento]],
      [['  dados: ', t.suave], ["'BI'", t.acento]],
      [['  automação: ', t.suave], ['true', t.acento2]],
      [['  café: ', t.suave], ['Infinity', t.acento2]],
      [['};', t.suave]],
    ];
    c += `<g transform="translate(${cx} ${cy})"><rect width="${cw}" height="${ch}" rx="14" fill="${t.painel}" stroke="${t.borda}"/>
<circle cx="22" cy="22" r="5" fill="#F87171"/><circle cx="40" cy="22" r="5" fill="#FBBF24"/><circle cx="58" cy="22" r="5" fill="#34D399"/>
<line x1="0" y1="42" x2="${cw}" y2="42" stroke="${t.borda}"/>`;
    linhas.forEach((ln, i) => {
      c += `<text xml:space="preserve" x="22" y="${74 + i * 24}" font-family="${MONO}" font-size="14"><tspan fill="${t.suave}" opacity="0.5">${i + 1}  </tspan>${ln.map(([s, cor]) => `<tspan fill="${cor}">${esc(s)}</tspan>`).join('')}</text>`;
    });
    c += `</g>`;
  }
  return svg(W, H, t, c, `${PERFIL.nome} — ${PERFIL.titulo}`);
}

// TÍTULO DE SEÇÃO
function tituloSecao(t, mobile, n, texto, cmd) {
  const W = mobile ? 600 : 1200, H = 96;
  const num = String(n).padStart(2, '0');
  const tam = mobile ? 28 : 36;
  const xt = mobile ? 74 : 92;
  const c = `<text x="0" y="52" font-family="${MONO}" font-size="${mobile ? 20 : 22}" font-weight="700" fill="${t.acento}">${num}</text>
<text x="${mobile ? 30 : 34}" y="52" font-family="${MONO}" font-size="${mobile ? 20 : 22}" fill="${t.suave}" opacity="0.6">//</text>
<text x="${xt}" y="56" font-family="${SANS}" font-size="${tam}" font-weight="800" fill="${t.texto}" letter-spacing="-0.5">${esc(texto)}</text>
${cmd && !mobile ? `<text x="${W}" y="50" text-anchor="end" font-family="${MONO}" font-size="15" fill="${t.suave}"><tspan fill="${t.acento}">$ </tspan>${esc(cmd)}<tspan fill="${t.acento}">▋<animate attributeName="opacity" values="1;1;0;0" dur="1.1s" repeatCount="indefinite"/></tspan></text>` : ''}
<line x1="0" y1="80" x2="${W}" y2="80" stroke="${t.borda}" stroke-width="1.5"/>
<rect x="0" y="79" width="180" height="3" rx="1.5" fill="url(#g)">
  <animate attributeName="x" values="0;${W - 180};0" dur="9s" repeatCount="indefinite" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1"/>
</rect>`;
  return svg(W, H, t, c, `${num} — ${texto}`);
}

// BOTÃO
function botao(t, rotulo, icone) {
  const W = Math.round(larguraTexto(rotulo, 15) + 70), H = 48;
  const icones = {
    linkedin: `<rect x="-9" y="-9" width="18" height="18" rx="4" fill="none" stroke="${t.acento}" stroke-width="1.8"/><path d="M-4.5 -2v6M-4.5 -5v.1M-1 4v-6m0 2.5c0-1.8 4.5-2.6 4.5.5V4" stroke="${t.acento}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
    email: `<rect x="-10" y="-7" width="20" height="14" rx="2.5" fill="none" stroke="${t.acento}" stroke-width="1.8"/><path d="M-9 -5.5 0 1.5 9 -5.5" fill="none" stroke="${t.acento}" stroke-width="1.8" stroke-linejoin="round"/>`,
    projetos: `<path d="M-5 -6-11 0-5 6M5 -6 11 0 5 6" fill="none" stroke="${t.acento}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
    local: `<path d="M0 9s-7-6.2-7-11.2a7 7 0 0 1 14 0C7 2.8 0 9 0 9z" fill="none" stroke="${t.acento}" stroke-width="1.8"/><circle cx="0" cy="-2.5" r="2.3" fill="${t.acento}"/>`,
    github: `<circle r="9.5" fill="none" stroke="${t.acento}" stroke-width="1.8"/><path d="M-3 7v-3c0-1 .5-1.6 1-2-2.5-.3-4.5-1.3-4.5-4.5 0-1 .3-1.8 1-2.5-.2-.5-.3-1.4.1-2.5 0 0 .9-.3 2.6 1a8 8 0 0 1 4.6 0c1.7-1.3 2.6-1 2.6-1 .4 1.1.3 2 .1 2.5.7.7 1 1.5 1 2.5 0 3.2-2 4.2-4.5 4.5.5.4 1 1.1 1 2.2V7" fill="none" stroke="${t.acento}" stroke-width="1.5" stroke-linecap="round"/>`,
  };
  const c = `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="12" fill="${t.painel}" stroke="${t.borda}"/>
<g transform="translate(26 24)">${icones[icone]}</g>
<text x="48" y="29.5" font-family="${SANS}" font-size="15" font-weight="600" fill="${t.texto}">${esc(rotulo)}</text>`;
  return svg(W, H, t, c, rotulo);
}

// SOBRE — terminal estilo neofetch
// aparece após `atraso` segundos; sem suporte a animação, fica visível
const surge = (atraso, dur = 0.35) =>
  `<animate attributeName="opacity" values="0;0;1" keyTimes="0;${(atraso / (atraso + dur)).toFixed(3)};1" dur="${atraso + dur}s" fill="freeze"/>`;

function hexagono(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function monograma(t, cx, cy, r) {
  const anel = r * 1.3;
  return `<g>
  <circle cx="${cx}" cy="${cy}" r="${r * 1.05}" fill="${t.acento}" opacity="0.10">
    <animate attributeName="r" values="${r * 1.0};${r * 1.18};${r * 1.0}" dur="4s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.14;0.04;0.14" dur="4s" repeatCount="indefinite"/>
  </circle>
  <ellipse cx="${cx}" cy="${cy}" rx="${anel}" ry="${anel * 0.42}" fill="none" stroke="${t.suave}" stroke-opacity="0.45" stroke-dasharray="3 7" transform="rotate(-18 ${cx} ${cy})"/>
  <polygon points="${hexagono(cx, cy, r)}" fill="${t.painel}" stroke="url(#g)" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="${hexagono(cx, cy, r * 0.84)}" fill="none" stroke="${t.borda}" stroke-width="1.2"/>
  <text x="${cx}" y="${cy + r * 0.2}" text-anchor="middle" font-family="${MONO}" font-size="${r * 0.62}" font-weight="800" fill="url(#g)" letter-spacing="${-r * 0.02}">${esc(PERFIL.monograma)}</text>
  <g transform="rotate(-18 ${cx} ${cy})"><circle r="${Math.max(4, r * 0.06)}" fill="${t.acento2}">
    <animateMotion dur="7s" repeatCount="indefinite" path="M${cx - anel},${cy} a${anel},${anel * 0.42} 0 1,1 ${anel * 2},0 a${anel},${anel * 0.42} 0 1,1 ${-anel * 2},0"/>
  </circle></g>
</g>`;
}

function janela(t, W, H, rotulo) {
  return `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="${t.bg}" stroke="${t.borda}"/>
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="url(#brilho)"/>
<path d="M0.5 40V16.5a16 16 0 0 1 16-16h${W - 33}a16 16 0 0 1 16 16V40z" fill="${t.painel}"/>
<line x1="0" y1="40" x2="${W}" y2="40" stroke="${t.borda}"/>
<circle cx="22" cy="20" r="6" fill="#F87171"/><circle cx="42" cy="20" r="6" fill="#FBBF24"/><circle cx="62" cy="20" r="6" fill="#34D399"/>
<text x="${W / 2}" y="25" text-anchor="middle" font-family="${MONO}" font-size="12" fill="${t.suave}">${esc(rotulo)}</text>`;
}

function prompt(t, x, y, tam) {
  const pre = `${PERFIL.host} ~ $ `;
  const wPre = larguraTexto(pre, tam, true);
  const wCmd = larguraTexto('neofetch', tam, true);
  return `<defs><clipPath id="digita"><rect x="${x}" y="${y - tam}" height="${tam * 1.6}" width="${wPre + wCmd}">
  <animate attributeName="width" values="${wPre};${wPre};${wPre + wCmd}" keyTimes="0;0.3;1" dur="1.2s" fill="freeze"/></rect></clipPath></defs>
<text x="${x}" y="${y}" font-family="${MONO}" font-size="${tam}" clip-path="url(#digita)"><tspan fill="${t.acento}">${esc(PERFIL.host)}</tspan><tspan fill="${t.suave}"> ~ $ </tspan><tspan fill="${t.texto}">neofetch</tspan></text>
<rect x="${x + wPre + wCmd + 4}" y="${y - tam * 0.85}" width="${tam * 0.55}" height="${tam * 1.05}" fill="${t.acento}"><animate attributeName="opacity" values="1;1;0;0" dur="1.1s" repeatCount="indefinite"/></rect>`;
}

function paleta(t, x, y, w) {
  const cores = [t.acento, t.acento2, '#A78BFA', '#F472B6', '#FBBF24', '#F87171', t.suave, t.texto];
  return cores.map((c, i) => `<rect x="${x + i * (w + 6)}" y="${y}" width="${w}" height="16" rx="3" fill="${c}"/>`).join('');
}

function sobre(t, mobile) {
  const W = mobile ? 600 : 1200;
  const linhas = PERFIL.neofetch;
  const [usr, host] = PERFIL.host.split('@');
  if (!mobile) {
    const H = 470, xi = 500, tam = 15;
    let c = janela(t, W, H, `${PERFIL.host}: ~ — neofetch`);
    c += prompt(t, 40, 84, 15);
    c += monograma(t, 250, 262, 105);
    c += `<text x="250" y="425" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${t.suave}" letter-spacing="5">${esc(PERFIL.nome.toUpperCase())} · DEV</text>`;
    let y = 108;
    c += `<g>${surge(1.3)}<text x="${xi}" y="${y}" font-family="${MONO}" font-size="17" font-weight="700"><tspan fill="${t.acento}">${esc(usr)}</tspan><tspan fill="${t.suave}">@</tspan><tspan fill="${t.acento2}">${esc(host)}</tspan></text>
<rect x="${xi}" y="${y + 12}" width="230" height="2" fill="url(#g)"/></g>`;
    y += 44;
    linhas.forEach(([k, v], i) => {
      c += `<g>${surge(1.45 + i * 0.12)}<text x="${xi}" y="${y + i * 28}" font-family="${MONO}" font-size="${tam}"><tspan fill="${t.acento}" font-weight="700">${esc(k)}</tspan></text>
<text x="${xi + 100}" y="${y + i * 28}" font-family="${MONO}" font-size="${tam}" fill="${t.texto}">${esc(v)}</text></g>`;
    });
    y += linhas.length * 28 + 4;
    c += `<g>${surge(1.5 + linhas.length * 0.12)}${paleta(t, xi, y, 30)}</g>`;
    c += `<g>${surge(1.8 + linhas.length * 0.12)}<text x="${xi}" y="${y + 58}" font-family="${SANS}" font-size="18" font-style="italic" fill="${t.texto}" opacity="0.85">“${esc(PERFIL.lema)}”</text></g>`;
    return svg(W, H, t, c, `${PERFIL.host} — neofetch`);
  }
  const H = 680, xi = 36, tam = 13;
  let c = janela(t, W, H, `${PERFIL.host}: ~ — neofetch`);
  c += prompt(t, 28, 78, 14);
  c += monograma(t, 300, 210, 72);
  let y = 345;
  c += `<g>${surge(1.3)}<text x="${xi}" y="${y}" font-family="${MONO}" font-size="16" font-weight="700"><tspan fill="${t.acento}">${esc(usr)}</tspan><tspan fill="${t.suave}">@</tspan><tspan fill="${t.acento2}">${esc(host)}</tspan></text>
<rect x="${xi}" y="${y + 11}" width="200" height="2" fill="url(#g)"/></g>`;
  y += 40;
  linhas.forEach(([k, v], i) => {
    c += `<g>${surge(1.45 + i * 0.12)}<text x="${xi}" y="${y + i * 25}" font-family="${MONO}" font-size="${tam}" font-weight="700" fill="${t.acento}">${esc(k)}</text>
<text x="${xi + 72}" y="${y + i * 25}" font-family="${MONO}" font-size="${tam}" fill="${t.texto}">${esc(v)}</text></g>`;
  });
  y += linhas.length * 25 + 4;
  c += `<g>${surge(1.5 + linhas.length * 0.12)}${paleta(t, xi, y, 26)}</g>`;
  c += `<g>${surge(1.8 + linhas.length * 0.12)}<text x="${xi}" y="${y + 52}" font-family="${SANS}" font-size="16" font-style="italic" fill="${t.texto}" opacity="0.85">“${esc(PERFIL.lema)}”</text></g>`;
  return svg(W, H, t, c, `${PERFIL.host} — neofetch`);
}

// SERVIÇOS
function servicos(t, mobile) {
  const W = mobile ? 600 : 1200;
  const n = PERFIL.servicos.length;
  const gap = 24;
  const cw = mobile ? W : (W - gap * (n - 1)) / n, ch = 210;
  const H = mobile ? n * ch + (n - 1) * 16 : ch;
  let c = '';
  PERFIL.servicos.forEach((s, i) => {
    const x = mobile ? 0 : i * (cw + gap), y = mobile ? i * (ch + 16) : 0;
    c += `<g transform="translate(${x} ${y})"><rect x="0.5" y="0.5" width="${cw - 1}" height="${ch - 1}" rx="16" fill="${t.painel}" stroke="${t.borda}"/>
<rect x="0" y="0" width="${cw}" height="4" rx="2" fill="url(#g)"/>
<rect x="28" y="30" width="44" height="44" rx="12" fill="${t.acento}" fill-opacity="0.12" stroke="${t.acento}" stroke-opacity="0.5"/>
<text x="50" y="59" text-anchor="middle" font-family="${MONO}" font-size="18" font-weight="700" fill="${t.acento}">${s.n}</text>
<text x="88" y="59" font-family="${SANS}" font-size="21" font-weight="700" fill="${t.texto}">${esc(s.titulo)}</text>`;
    s.linhas.forEach((l, j) => { c += `<text x="28" y="${112 + j * 26}" font-family="${SANS}" font-size="16" fill="${t.suave}">${esc(l)}</text>`; });
    c += `</g>`;
  });
  return svg(W, H, t, c, 'Serviços');
}

// STACK — tecnologias orbitando um núcleo
function aleatorio(semente) {
  let s = semente;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

function estrelas(t, W, H, n) {
  const r = aleatorio(42);
  let c = '';
  for (let i = 0; i < n; i++) {
    const x = (r() * W).toFixed(1), y = (r() * H).toFixed(1), raio = (0.6 + r() * 1.3).toFixed(2);
    const pisca = r() < 0.45;
    c += `<circle cx="${x}" cy="${y}" r="${raio}" fill="${t.suave}" opacity="${(0.25 + r() * 0.5).toFixed(2)}">${pisca ? `<animate attributeName="opacity" values="0.15;0.9;0.15" dur="${(2 + r() * 4).toFixed(1)}s" begin="${(-r() * 5).toFixed(1)}s" repeatCount="indefinite"/>` : ''}</circle>`;
  }
  return c;
}

function stack(t, mobile) {
  const W = mobile ? 600 : 1200, H = mobile ? 540 : 580;
  const cx = W / 2, cy = mobile ? 235 : 262;
  const orbitas = mobile
    ? [[108, 48, 38], [185, 98, 55], [238, 168, 80]]
    : [[200, 72, 40], [365, 138, 60], [535, 208, 90]];
  const coresOrbita = [t.acento, t.acento2, '#A78BFA'];
  const tam = mobile ? 11 : 13;

  let c = `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="18" fill="${t.bg}" stroke="${t.borda}"/>
<radialGradient id="nucleo" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="${t.acento}"/><stop offset="1" stop-color="${t.acento2}"/></radialGradient>
<radialGradient id="halo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${t.acento}" stop-opacity="0.22"/><stop offset="1" stop-color="${t.acento}" stop-opacity="0"/></radialGradient>
<ellipse cx="${cx}" cy="${cy}" rx="${W * 0.42}" ry="${H * 0.45}" fill="url(#halo)"/>
${estrelas(t, W, H, mobile ? 55 : 110)}`;

  orbitas.forEach(([rx, ry], i) => {
    c += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${coresOrbita[i]}" stroke-opacity="0.35" stroke-dasharray="${i === 1 ? '2 6' : '6 8'}"/>`;
  });

  // núcleo
  const rn = mobile ? 34 : 44;
  c += `<g>
  ${[0, 1, 2].map((k) => `<circle cx="${cx}" cy="${cy}" r="${rn}" fill="none" stroke="${t.acento}" stroke-width="1.5">
    <animate attributeName="r" values="${rn};${rn * 2.1}" dur="3.6s" begin="${-k * 1.2}s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.6;0" dur="3.6s" begin="${-k * 1.2}s" repeatCount="indefinite"/></circle>`).join('\n  ')}
  <circle cx="${cx}" cy="${cy}" r="${rn * 1.32}" fill="none" stroke="${t.acento2}" stroke-opacity="0.6" stroke-dasharray="4 6">
    <animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="16s" repeatCount="indefinite"/></circle>
  <circle cx="${cx}" cy="${cy}" r="${rn}" fill="url(#nucleo)"/>
  <ellipse cx="${cx - rn * 0.3}" cy="${cy - rn * 0.38}" rx="${rn * 0.42}" ry="${rn * 0.22}" fill="#fff" opacity="0.28"/>
  <text x="${cx}" y="${cy + rn * 0.22}" text-anchor="middle" font-family="${MONO}" font-size="${rn * 0.62}" font-weight="800" fill="${t.bg}">&lt;/&gt;</text>
</g>`;

  // chips em órbita
  PERFIL.stack.forEach(([, itens], i) => {
    const [rx, ry, dur] = orbitas[i];
    const horario = i % 2 === 0;
    const path = horario
      ? `M${cx - rx},${cy} a${rx},${ry} 0 1,1 ${rx * 2},0 a${rx},${ry} 0 1,1 ${-rx * 2},0`
      : `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${rx * 2},0 a${rx},${ry} 0 1,0 ${-rx * 2},0`;
    itens.forEach(([nome, cor], j) => {
      const w = larguraTexto(nome, tam, true) + (mobile ? 30 : 36), h = tam + (mobile ? 12 : 15);
      c += `<g><animateMotion dur="${dur}s" begin="${(-(dur * j) / itens.length - i * 3).toFixed(2)}s" repeatCount="indefinite" path="${path}"/>
<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${t.painel}" stroke="${cor}" stroke-opacity="0.7"/>
<circle cx="${-w / 2 + (mobile ? 11 : 14)}" cy="0" r="${mobile ? 3.5 : 4}" fill="${cor}"/>
<text x="${-w / 2 + (mobile ? 20 : 25)}" y="${tam * 0.36}" font-family="${MONO}" font-size="${tam}" fill="${t.texto}">${esc(nome)}</text></g>`;
    });
  });

  // legenda
  const leg = PERFIL.stack.map(([g], i) => ({ g, cor: coresOrbita[i], w: larguraTexto(g, tam, true) + 36 }));
  const total = leg.reduce((a, l) => a + l.w, 0) + (leg.length - 1) * 10;
  let lx = cx - total / 2;
  const ly = H - (mobile ? 46 : 52);
  for (const l of leg) {
    c += `<rect x="${lx}" y="${ly}" width="${l.w}" height="${tam + 16}" rx="${(tam + 16) / 2}" fill="${t.painel}" stroke="${t.borda}"/>
<circle cx="${lx + 15}" cy="${ly + (tam + 16) / 2}" r="4" fill="${l.cor}"/>
<text x="${lx + 25}" y="${ly + (tam + 16) / 2 + tam * 0.36}" font-family="${MONO}" font-size="${tam}" fill="${t.texto}">${esc(l.g)}</text>`;
    lx += l.w + 10;
  }
  const lista = PERFIL.stack.map(([g, it]) => `${g}: ${it.map(([n]) => n).join(', ')}`).join(' — ');
  return svg(W, H, t, c, `Stack — ${lista}`);
}


// PROJETOS
function cartaoProjeto(t, mobile, p) {
  const W = mobile ? 600 : 1200, H = 190;
  let c = `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="${t.painel}" stroke="${t.borda}"/>
<rect x="0" y="0" width="4" height="${H}" rx="2" fill="url(#g)"/>
<text x="32" y="52" font-family="${SANS}" font-size="${mobile ? 22 : 24}" font-weight="700" fill="${t.texto}">${esc(p.nome)}</text>`;
  p.descricao.forEach((l, i) => { c += `<text x="32" y="${88 + i * 25}" font-family="${SANS}" font-size="16" fill="${t.suave}">${esc(l)}</text>`; });
  let x = 32;
  for (const tag of p.tags || []) { const ch = chip(x, H - 50, tag, t, { tam: 12, cheio: true }); c += ch.s; x += ch.w + 8; }
  return svg(W, H, t, c, p.nome);
}
function projetoVazio(t, mobile) {
  const W = mobile ? 600 : 1200, H = 170;
  const c = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="16" fill="${t.painel}" stroke="${t.borda}" stroke-width="2" stroke-dasharray="8 8"/>
<text x="${W / 2}" y="72" text-anchor="middle" font-family="${MONO}" font-size="${mobile ? 16 : 18}" fill="${t.acento}">git commit -m "novos projetos"</text>
<text x="${W / 2}" y="110" text-anchor="middle" font-family="${SANS}" font-size="${mobile ? 15 : 17}" fill="${t.suave}">Projetos em desenvolvimento, chegando em breve.</text>`;
  return svg(W, H, t, c, 'Projetos em breve');
}

// RODAPÉ
function rodape(t, mobile) {
  const W = mobile ? 600 : 1200, H = 110;
  const c = `<line x1="0" y1="20" x2="${W}" y2="20" stroke="${t.borda}"/>
<text x="${W / 2}" y="66" text-anchor="middle" font-family="${MONO}" font-size="${mobile ? 14 : 16}" fill="${t.suave}">obrigado pela visita <tspan fill="url(#g)">·</tspan> vamos construir algo juntos</text>
<rect x="${W / 2 - 30}" y="84" width="60" height="4" rx="2" fill="url(#g)"/>`;
  return svg(W, H, t, c, 'Obrigado pela visita');
}

// ───────────────────────── SAÍDA ─────────────────────────
rmSync(ASSETS, { recursive: true, force: true });
const grava = (nome, conteudo) => {
  const f = join(ASSETS, nome);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, conteudo);
};

// gera variantes desktop/celular × claro/escuro e devolve o <picture>
function responsivo(base, fn, alt) {
  for (const tema of ['dark', 'light']) {
    grava(`${base}-${tema}.svg`, fn(TEMAS[tema], false));
    grava(`${base}-mobile-${tema}.svg`, fn(TEMAS[tema], true));
  }
  return `<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/${base}-mobile-dark.svg">
  <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="assets/${base}-mobile-light.svg">
  <source media="(max-width: 600px)" srcset="assets/${base}-mobile-dark.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/${base}-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/${base}-light.svg">
  <img alt="${esc(alt)}" src="assets/${base}-dark.svg" width="100%">
</picture>`;
}

function btn(nome, rotulo, icone, href) {
  for (const tema of ['dark', 'light']) grava(`btn-${nome}-${tema}.svg`, botao(TEMAS[tema], rotulo, icone));
  return `  <a href="${href}"><picture><source media="(prefers-color-scheme: light)" srcset="assets/btn-${nome}-light.svg"><img alt="${esc(rotulo)}" src="assets/btn-${nome}-dark.svg" height="48"></picture></a>`;
}

let secao = 0;
const titulo = (slug, texto, cmd) => { secao++; return responsivo(`title-${slug}`, (t, m) => tituloSecao(t, m, secao, texto, cmd), `${String(secao).padStart(2, '0')} — ${texto}`); };

const u = PERFIL.usuario;
const botoes = [
  PERFIL.linkedin && btn('linkedin', 'LinkedIn', 'linkedin', PERFIL.linkedin),
  PERFIL.email && btn('email', 'E-mail', 'email', `mailto:${PERFIL.email}`),
  btn('projetos', 'Projetos', 'projetos', '#projetos'),
  btn('github', 'GitHub', 'github', `https://github.com/${u}?tab=repositories`),
  PERFIL.cidade && btn('local', PERFIL.cidade, 'local', `https://www.google.com/maps/search/${encodeURIComponent(PERFIL.cidade)}`),
].filter(Boolean);

const projetosMd = PERFIL.projetos.length
  ? PERFIL.projetos.map((p, i) => {
      const slug = `projeto-${i + 1}`;
      const pic = responsivo(slug, (t, m) => cartaoProjeto(t, m, p), p.nome);
      const links = [p.repo && `<a href="${p.repo}">Repositório</a>`, p.demo && `<a href="${p.demo}">Demo</a>`].filter(Boolean).join(' · ');
      return `${p.repo ? `<a href="${p.repo}">${pic}</a>` : pic}\n${links ? `<p align="center">${links}</p>\n` : ''}`;
    }).join('\n<br>\n\n')
  : responsivo('projetos-em-breve', projetoVazio, 'Projetos em breve');

const atividade = `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/${u}/${u}/output/3d/profile-night-rainbow.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/${u}/${u}/output/3d/profile-season-animate.svg">
  <img alt="Gráfico 3D das contribuições" src="https://raw.githubusercontent.com/${u}/${u}/output/3d/profile-night-rainbow.svg" width="100%">
</picture>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com?user=${u}&locale=pt_BR&hide_border=true&background=0A0F1C&ring=34D399&fire=38BDF8&currStreakNum=E8EEF9&sideNums=E8EEF9&currStreakLabel=34D399&sideLabels=8C9AB5&dates=8C9AB5&stroke=1E2A44">
    <img alt="Sequência de contribuições" src="https://streak-stats.demolab.com?user=${u}&locale=pt_BR&hide_border=true&background=F6F9FC&ring=059669&fire=0284C7&currStreakNum=0E1726&sideNums=0E1726&currStreakLabel=059669&sideLabels=5B6880&dates=5B6880&stroke=DCE4EF" width="100%">
  </picture>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/${u}/${u}/output/github-snake-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/${u}/${u}/output/github-snake.svg">
  <img alt="Cobrinha comendo as contribuições" src="https://raw.githubusercontent.com/${u}/${u}/output/github-snake-dark.svg" width="100%">
</picture>`;

const readme = `<!--
  Gerado por scripts/gerar-perfil.mjs (node scripts/gerar-perfil.mjs).
  Edite os textos lá, não aqui: o script reescreve este arquivo e os SVGs de assets/.
  A cobrinha e o gráfico 3D são gerados todo dia por .github/workflows/atividade.yml
  e publicados no branch \`output\`.
-->

${responsivo('hero', hero, `${PERFIL.nome} — ${PERFIL.titulo} · ${PERFIL.subtitulo}`)}

<p align="center">
${botoes.join('\n')}
</p>

<p align="center">
  <img alt="Visitas ao perfil" src="https://komarev.com/ghpvc/?username=${u}&label=visitas&color=34D399&style=flat-square">
  <img alt="Seguidores" src="https://img.shields.io/github/followers/${u}?label=seguidores&style=flat-square&color=38BDF8&labelColor=101829">
  <img alt="Estrelas" src="https://img.shields.io/github/stars/${u}?label=estrelas&style=flat-square&color=34D399&labelColor=101829&affiliations=OWNER">
</p>

<br>

${titulo('sobre', 'Sobre mim', 'neofetch')}

${responsivo('sobre', sobre, PERFIL.neofetch.map(([k, v]) => `${k}: ${v}`).join(' · '))}

${PERFIL.sobreTexto}

<br>

${titulo('servicos', 'O que eu faço', 'ls ./servicos')}

${responsivo('servicos', servicos, PERFIL.servicos.map((s) => s.titulo).join(' · '))}

<br>

${titulo('stack', 'Stack', 'node orbit.ts')}

${responsivo('stack', stack, PERFIL.stack.map(([g, i]) => `${g}: ${i.map(([n]) => n).join(', ')}`).join(' — '))}

<br>

<a id="projetos"></a>

${titulo('projetos', 'Projetos em destaque', 'ls ./projetos')}

${projetosMd}

<br>

${titulo('atividade', 'Atividade', 'git log --graph')}

${atividade}

<br>

${responsivo('rodape', rodape, 'Obrigado pela visita')}
`;

writeFileSync(join(RAIZ, 'README.md'), readme);
console.log('README.md e assets/ gerados.');
