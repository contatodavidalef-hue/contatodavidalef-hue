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

  sobre: [
    'Sou desenvolvedor full-stack e gosto de construir software que resolve',
    'problemas reais do dia a dia de uma empresa: do formulário na tela até',
    'o banco de dados, passando pelos relatórios que ajudam a decidir.',
    '',
    'Trabalho com React e TypeScript no front, Node.js no back e Python para',
    'dados e automação. Meu foco é entregar coisas simples de usar, bem',
    'organizadas e fáceis de manter.',
  ],
  agora: [
    ['Construindo', 'sistemas web full-stack'],
    ['Estudando', 'arquitetura, testes e boas práticas'],
    ['Aberto a', 'projetos, freelas e colaborações'],
  ],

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

  stack: [
    ['Front-end', ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind']],
    ['Back-end', ['Node.js', 'Express', 'REST APIs', 'SQL', 'PostgreSQL']],
    ['Dados & Automação', ['Python', 'Pandas', 'Power BI', 'Excel', 'Scripts']],
    ['Ferramentas', ['Git', 'GitHub', 'VS Code', 'Linux', 'Docker']],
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
function tituloSecao(t, mobile, n, texto) {
  const W = mobile ? 600 : 1200, H = 84;
  const num = String(n).padStart(2, '0');
  const tam = mobile ? 26 : 32;
  const xt = mobile ? 74 : 96;
  const fim = xt + larguraTexto(texto, tam) + 24;
  const c = `<text x="0" y="54" font-family="${MONO}" font-size="${mobile ? 22 : 26}" font-weight="700" fill="url(#g)">${num}</text>
<text x="${mobile ? 44 : 56}" y="54" font-family="${MONO}" font-size="${mobile ? 22 : 26}" fill="${t.suave}">/</text>
<text x="${xt}" y="55" font-family="${SANS}" font-size="${tam}" font-weight="700" fill="${t.texto}">${esc(texto)}</text>
<line x1="${Math.min(fim, W - 40)}" y1="45" x2="${W}" y2="45" stroke="${t.borda}" stroke-width="1.5"/>
<circle cx="${W - 4}" cy="45" r="4" fill="${t.acento}"/>`;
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

// SOBRE
function sobre(t, mobile) {
  const W = mobile ? 600 : 1200;
  if (!mobile) {
    const H = 300;
    let c = `<rect x="0.5" y="0.5" width="739" height="${H - 1}" rx="16" fill="${t.painel}" stroke="${t.borda}"/>`;
    PERFIL.sobre.forEach((l, i) => {
      c += `<text x="36" y="${56 + i * 30}" font-family="${SANS}" font-size="17.5" fill="${l ? t.texto : 'none'}" opacity="0.9">${esc(l)}</text>`;
    });
    c += `<rect x="768.5" y="0.5" width="430" height="${H - 1}" rx="16" fill="${t.painel}" stroke="${t.borda}"/>
<text x="800" y="52" font-family="${MONO}" font-size="14" fill="${t.acento}">// agora</text>`;
    PERFIL.agora.forEach(([k, v], i) => {
      const y = 100 + i * 66;
      c += `<circle cx="806" cy="${y - 6}" r="5" fill="url(#g)"/>
<text x="824" y="${y}" font-family="${SANS}" font-size="15" fill="${t.suave}">${esc(k)}</text>
<text x="824" y="${y + 24}" font-family="${SANS}" font-size="17" font-weight="600" fill="${t.texto}">${esc(v)}</text>`;
    });
    return svg(W, H, t, c, 'Sobre mim');
  }
  // celular: reflui o texto em linhas mais curtas
  const palavras = PERFIL.sobre.join(' ').replace(/\s+/g, ' ').trim().split(' ');
  const linhas = []; let atual = '';
  for (const p of palavras) {
    if ((atual + ' ' + p).trim().length > 52) { linhas.push(atual); atual = p; } else atual = (atual + ' ' + p).trim();
  }
  if (atual) linhas.push(atual);
  const H = 60 + linhas.length * 26 + 40 + PERFIL.agora.length * 58;
  let c = `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="${t.painel}" stroke="${t.borda}"/>`;
  linhas.forEach((l, i) => { c += `<text x="28" y="${48 + i * 26}" font-family="${SANS}" font-size="16" fill="${t.texto}" opacity="0.9">${esc(l)}</text>`; });
  let y = 48 + linhas.length * 26 + 24;
  c += `<line x1="28" y1="${y - 6}" x2="${W - 28}" y2="${y - 6}" stroke="${t.borda}"/>`;
  PERFIL.agora.forEach(([k, v], i) => {
    const yy = y + 30 + i * 58;
    c += `<circle cx="34" cy="${yy - 5}" r="5" fill="url(#g)"/><text x="50" y="${yy}" font-family="${SANS}" font-size="14" fill="${t.suave}">${esc(k)}</text>
<text x="50" y="${yy + 22}" font-family="${SANS}" font-size="16" font-weight="600" fill="${t.texto}">${esc(v)}</text>`;
  });
  return svg(W, H, t, c, 'Sobre mim');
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

// STACK
function stack(t, mobile) {
  const W = mobile ? 600 : 1200;
  let c = '', y = 0;
  const rotW = mobile ? 0 : 210;
  for (const [grupo, itens] of PERFIL.stack) {
    if (mobile) {
      c += `<text x="0" y="${y + 18}" font-family="${MONO}" font-size="13" fill="${t.acento}">${esc(grupo.toLowerCase())}</text>`;
      y += 30;
    } else {
      c += `<text x="0" y="${y + 25}" font-family="${MONO}" font-size="14" fill="${t.acento}">${esc(grupo.toLowerCase())}</text>`;
    }
    let x = rotW;
    for (const it of itens) {
      const ch = chip(0, 0, it, t, { tam: mobile ? 13 : 15, mono: false });
      if (x + ch.w > W) { x = rotW; y += 44; }
      c += chip(x, y, it, t, { tam: mobile ? 13 : 15, mono: false }).s;
      x += ch.w + 10;
    }
    y += mobile ? 54 : 58;
  }
  return svg(W, y - 14, t, c, 'Stack');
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
const titulo = (slug, texto) => { secao++; return responsivo(`title-${slug}`, (t, m) => tituloSecao(t, m, secao, texto), `${String(secao).padStart(2, '0')} — ${texto}`); };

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

${titulo('sobre', 'Sobre mim')}

${responsivo('sobre', sobre, PERFIL.sobre.filter(Boolean).join(' '))}

<br>

${titulo('servicos', 'O que eu faço')}

${responsivo('servicos', servicos, PERFIL.servicos.map((s) => s.titulo).join(' · '))}

<br>

${titulo('stack', 'Stack')}

${responsivo('stack', stack, PERFIL.stack.map(([g, i]) => `${g}: ${i.join(', ')}`).join(' — '))}

<br>

<a id="projetos"></a>

${titulo('projetos', 'Projetos em destaque')}

${projetosMd}

<br>

${titulo('atividade', 'Atividade')}

${atividade}

<br>

${responsivo('rodape', rodape, 'Obrigado pela visita')}
`;

writeFileSync(join(RAIZ, 'README.md'), readme);
console.log('README.md e assets/ gerados.');
