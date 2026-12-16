/* Intimy Sedução: monta o site a partir da lista PRODUTOS (js/produtos.js).
   Para mudar peças, mexa só em produtos.js. */
{
const WHATS = "5573981942002";
const CATS = [
  { nome: "Moda Praia",       url: "moda-praia.html",        frase: "Biquínis para o verão inteiro" },
  { nome: "Maiôs",            url: "maios.html",             frase: "Do clássico ao com amarração" },
  { nome: "Saídas e Tricô",   url: "saidas-e-trico.html",    frase: "Saídas, crochê e tricô para completar o look" },
  { nome: "Lingerie",         url: "lingerie.html",          frase: "Renda e conforto para o dia a dia e ocasiões especiais" },
  { nome: "Bem-estar íntimo", url: "bem-estar-intimo.html",  frase: "Atendimento discreto", mais18: true },
];
const MAIS18 = "Bem-estar íntimo";

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const wa = t => "https://wa.me/" + WHATS + "?text=" + encodeURIComponent(t);
const ativos = PRODUTOS.filter(p => p.ativo !== false);
ativos.forEach(p => p.id = slug(p.nome));
const porNome = n => ativos.find(p => p.nome === n);
const porId = id => ativos.find(p => p.id === id);
const e18 = p => p.categoria === MAIS18;
const rotulo = p => e18(p) ? "item " + (p.codigo || p.nome) : p.nome;
const msgPeca = p => e18(p)
  ? `Oi, Intimy! Quero atendimento discreto sobre o item ${p.codigo || ""}.`.replace(" .", ".")
  : `Oi, Intimy! Vi no site a peça *${p.nome}* e quero saber preço, tamanhos e disponibilidade.`;
const linkPeca = p => wa(msgPeca(p));
const ordem = (a, b) => (b.novidade ? 2 : 0) + (b.heroi ? 1 : 0) - (a.novidade ? 2 : 0) - (a.heroi ? 1 : 0);
const selo = p => (p.heroi || p.novidade) ? `<span class="selos">${p.heroi ? '<span class="selo heroi">Mais procurada</span>' : ""}${p.novidade ? '<span class="selo">Novidade</span>' : ""}</span>` : "";
const pagina = document.body.dataset.pagina;
const catPagina = document.body.dataset.categoria;
const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;

const ICON_WA = '<svg viewBox="0 0 24 24" aria-hidden="true" class="ic"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.5c0 3 2.5 6.5 6.5 6.5l1-1.5-2-1-1 1c-1-.4-2.2-1.6-2.6-2.6l1-1-1-2z" class="fill"/></svg>';

/* ---------- partes comuns: topo, painéis, botão flutuante ---------- */
document.body.insertAdjacentHTML("afterbegin", `
<header class="topo">
  <a class="marca" href="index.html" aria-label="Intimy Sedução, início">Intimy <small>Sedução</small></a>
  <div class="topo-acoes">
    <button class="btn-sacola" id="abrirSacola" type="button" aria-label="Abrir sacolinha">
      <svg viewBox="0 0 24 24" aria-hidden="true" class="ic"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
      <span id="contSacola">0</span></button>
    <a class="btn-topo-wa" id="waTopo" href="#" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${ICON_WA}</a>
  </div>
</header>`);
document.body.insertAdjacentHTML("beforeend", `
<a class="wa-flutuante" id="waFlut" href="#" target="_blank" rel="noopener" aria-label="Consultar no WhatsApp">${ICON_WA}</a>
<div class="fundo-painel" id="fundoPainel" hidden></div>
<div class="painel" id="destaque" role="dialog" aria-modal="true" aria-labelledby="destNome" hidden>
  <div class="painel-topo"><span class="puxador" aria-hidden="true"></span><button class="fechar" data-fechar type="button" aria-label="Fechar">✕</button></div>
  <div class="painel-corpo" id="destCorpo"></div>
  <div class="painel-pe">
    <a class="btn-wa" id="destWa" href="#" target="_blank" rel="noopener">Consultar no WhatsApp</a>
    <button class="btn-mais" id="destAdd" type="button" aria-label="Adicionar à sacolinha">+</button>
  </div>
</div>
<div class="painel" id="sacola" role="dialog" aria-modal="true" aria-labelledby="sacolaTit" hidden>
  <div class="painel-topo"><span class="puxador" aria-hidden="true"></span><button class="fechar" data-fechar type="button" aria-label="Fechar">✕</button></div>
  <div class="painel-corpo">
    <h2 id="sacolaTit">Sua sacolinha</h2>
    <p class="sub">Consulte todas as peças de uma vez, numa única mensagem. Sem compromisso.</p>
    <div id="itensSacola"></div>
  </div>
  <div class="painel-pe"><a class="btn-wa" id="enviarSacola" href="#" target="_blank" rel="noopener">Consultar tudo no WhatsApp</a></div>
</div>
<div class="aviso" id="aviso" role="status" aria-live="polite"></div>`);

const geral = wa("Oi, Intimy! Vim pelo site e quero ver as peças.");
$("waTopo").href = $("waFlut").href = geral;
const setHref = (id, url) => { if ($(id)) $(id).href = url; };
setHref("waRodape", geral);
setHref("waGisele", wa("Oi, Gisele! Vim pelo site da Intimy."));
setHref("waVip", wa("Oi, Intimy! Quero entrar na lista VIP para receber as peças novas e as que voltaram."));
setHref("waProvador", porNome("Biquíni Cortininha Vinho") ? linkPeca(porNome("Biquíni Cortininha Vinho")) : geral);
setHref("waCategoria", wa(catPagina === MAIS18 ? "Oi, Intimy! Quero atendimento discreto da linha de bem-estar." : `Oi, Intimy! Quero ver as peças de ${catPagina || ""} disponíveis.`));

function avisar(t) {
  const a = $("aviso"); a.textContent = t; a.classList.add("on");
  clearTimeout(avisar.t); avisar.t = setTimeout(() => a.classList.remove("on"), 2200);
}

/* ---------- painéis (destaque e sacolinha) ---------- */
let painelAberto = null, voltarFoco = null;
function abrirPainel(id) {
  if (painelAberto && painelAberto.id !== id) fecharPainel(true);
  voltarFoco = document.activeElement;
  const el = $(id); el.hidden = false; $("fundoPainel").hidden = false;
  requestAnimationFrame(() => { el.classList.add("aberto"); $("fundoPainel").classList.add("on"); });
  document.body.classList.add("travado"); painelAberto = el;
  el.querySelector(".fechar").focus({ preventScroll: true });
  atualizarFlutuante();
}
function fecharPainel(semFoco) {
  const el = painelAberto; if (!el) return;
  el.classList.remove("aberto"); $("fundoPainel").classList.remove("on");
  el.style.transform = "";
  setTimeout(() => { if (!el.classList.contains("aberto")) { el.hidden = true; if (!painelAberto) $("fundoPainel").hidden = true; } }, reduzir ? 0 : 260);
  document.body.classList.remove("travado"); painelAberto = null;
  if (el.id === "destaque") { const v = el.querySelector("video"); if (v) v.pause(); if (location.hash.startsWith("#peca-")) history.replaceState(null, "", location.pathname + location.search); }
  if (!semFoco && voltarFoco) voltarFoco.focus({ preventScroll: true });
  atualizarFlutuante();
}
document.addEventListener("click", e => {
  if (e.target.closest("[data-fechar]") || e.target.id === "fundoPainel") fecharPainel();
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && painelAberto) fecharPainel(); });
/* arrastar para baixo fecha o painel */
document.querySelectorAll(".painel-topo").forEach(t => {
  let y0 = null, dy = 0;
  t.addEventListener("pointerdown", e => { if (innerWidth >= 760 || e.target.closest(".fechar")) return; y0 = e.clientY; dy = 0; t.setPointerCapture(e.pointerId); });
  t.addEventListener("pointermove", e => { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); painelAberto.style.transform = `translateY(${dy}px)`; });
  const fim = () => { if (y0 === null) return; y0 = null; if (dy > 90) fecharPainel(); else if (painelAberto) painelAberto.style.transform = ""; };
  t.addEventListener("pointerup", fim); t.addEventListener("pointercancel", fim);
});

/* ---------- sacolinha ---------- */
let sacolinha = [];
try { sacolinha = JSON.parse(localStorage.getItem("intimy-sacolinha") || "[]").filter(n => porNome(n)); } catch (e) { sacolinha = []; }
const naSacola = p => sacolinha.includes(p.nome);
function alternarSacola(p) {
  const tinha = naSacola(p);
  sacolinha = tinha ? sacolinha.filter(n => n !== p.nome) : [...sacolinha, p.nome];
  try { localStorage.setItem("intimy-sacolinha", JSON.stringify(sacolinha)); } catch (e) {}
  atualizarSacola();
  avisar(tinha ? "Peça tirada da sacolinha" : "Peça na sacolinha");
}
function atualizarSacola() {
  $("contSacola").textContent = sacolinha.length;
  $("abrirSacola").setAttribute("aria-label", `Abrir sacolinha, ${sacolinha.length} peça(s)`);
  document.querySelectorAll("[data-add]").forEach(b => {
    const p = porId(b.dataset.add); if (!p) return;
    const tem = naSacola(p);
    b.classList.toggle("adicionado", tem);
    b.setAttribute("aria-pressed", tem);
    if (b.classList.contains("btn-mais")) { b.textContent = tem ? "✓" : "+"; b.setAttribute("aria-label", tem ? "Tirar da sacolinha" : "Adicionar à sacolinha"); }
    else b.textContent = tem ? "Na sacolinha ✓" : "Adicionar à sacolinha";
  });
  $("itensSacola").innerHTML = sacolinha.length ? sacolinha.map(n => {
    const p = porNome(n);
    const img = p.foto && !e18(p) ? `<img src="imagens/${esc(p.foto)}" alt="" loading="lazy">` : `<span class="sem-foto">+18</span>`;
    return `<div class="item-sacola">${img}<div><b>${esc(e18(p) ? (p.nome + (p.codigo ? " · " + p.codigo : "")) : p.nome)}</b><small>${esc(p.categoria)} · sob consulta</small></div>
      <button type="button" class="remover" data-remover="${esc(p.id)}">Remover</button></div>`;
  }).join("") : '<p class="vazia">Sua sacolinha está vazia. Toque em + nas peças que você amou e consulte tudo de uma vez.</p>';
  $("enviarSacola").hidden = !sacolinha.length;
  $("enviarSacola").href = wa("Oi, Intimy! Montei minha sacolinha no site e quero saber preço, tamanhos e disponibilidade destas peças:\n" +
    sacolinha.map((n, i) => `${i + 1}. ${rotulo(porNome(n))}`).join("\n"));
}
$("abrirSacola").onclick = () => { atualizarSacola(); abrirPainel("sacola"); };
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]"); if (add) { e.stopPropagation(); alternarSacola(porId(add.dataset.add)); return; }
  const rem = e.target.closest("[data-remover]"); if (rem) { alternarSacola(porId(rem.dataset.remover)); return; }
  const ab = e.target.closest("[data-abrir]"); if (ab && !e.target.closest("a")) abrirDestaque(porId(ab.dataset.abrir));
});

/* ---------- destaque da peça ---------- */
function abrirDestaque(p) {
  if (!p) return;
  const combina = (p.combine || []).map(porNome).filter(Boolean);
  const midia = e18(p) ? `<div class="dest-18"><span>+18</span><p>Atendimento discreto no WhatsApp</p></div>`
    : p.video ? `<video controls playsinline preload="none" poster="imagens/${esc(p.foto)}" src="videos/${esc(p.video)}" aria-label="Provador: ${esc(p.nome)}"></video>`
    : `<img src="imagens/${esc(p.foto)}" alt="${esc(p.nome)}">`;
  $("destCorpo").innerHTML = `
    <div class="dest-midia">${midia}${selo(p)}</div>
    <p class="info-cat">${esc(p.categoria)}${p.codigo ? " · " + esc(p.codigo) : ""}</p>
    <h2 id="destNome">${esc(p.nome)}</h2>
    <p class="sob">Preço e tamanhos sob consulta</p>
    ${p.comoVeste ? `<details class="como-veste" open><summary>Como veste</summary><p>${esc(p.comoVeste)} Confirme seu tamanho no WhatsApp.</p></details>` : ""}
    ${combina.length ? `<div class="combine"><h3>Combine com</h3><div class="combine-lista">${combina.map(c =>
      `<button type="button" class="mini" data-abrir="${esc(c.id)}"><img src="imagens/${esc(c.foto)}" alt="" loading="lazy"><span>${esc(c.nome)}</span></button>`).join("")}</div>
      <a class="btn-sec" target="_blank" rel="noopener" href="${wa(`Oi, Intimy! Quero consultar o look completo: ${[p, ...combina].map(x => x.nome).join(" + ")}. Pode me passar preço e tamanhos?`)}">Consultar o look completo</a></div>` : ""}
    <div class="dest-links">
      <a target="_blank" rel="noopener" href="${wa(e18(p) ? `Oi, Intimy! Quero ser avisada quando o item ${p.codigo || ""} voltar.` : `Oi, Intimy! Quero ser avisada quando chegar reposição da peça *${p.nome}*.`)}">Avise-me quando voltar</a>
      ${e18(p) ? "" : `<button type="button" id="compartilhar">Compartilhar</button>`}
    </div>`;
  $("destWa").href = linkPeca(p);
  $("destAdd").dataset.add = p.id;
  atualizarSacola();
  if (!e18(p)) {
    history.replaceState(null, "", "#peca-" + p.id);
    $("compartilhar").onclick = async () => {
      const url = location.href.split("#")[0] + "#peca-" + p.id;
      try {
        if (navigator.share) await navigator.share({ title: p.nome + " | Intimy Sedução", url });
        else { await navigator.clipboard.writeText(url); avisar("Link copiado"); }
      } catch (e) { if (e.name !== "AbortError") avisar("Copie o endereço da página para compartilhar"); }
    };
  }
  $("destCorpo").scrollTop = 0;
  if (!$("destaque").classList.contains("aberto")) abrirPainel("destaque");
}

/* ---------- cartões de peça ---------- */
function cartao(p) {
  if (e18(p)) return `<article class="cartao c18">
    <div class="c18-capa"><span>+18</span></div>
    <h3>${esc(p.nome)}</h3><p class="sob">${p.codigo ? "Código " + esc(p.codigo) + " · " : ""}Sob consulta</p>
    <div class="cartao-acoes"><a class="btn-wa peq" href="${linkPeca(p)}" target="_blank" rel="noopener">${ICON_WA}Consultar</a>
    <button type="button" class="btn-mais" data-add="${esc(p.id)}" aria-label="Adicionar à sacolinha">+</button></div></article>`;
  return `<article class="cartao">
    <button type="button" class="cartao-foto" data-abrir="${esc(p.id)}" aria-label="Ver ${esc(p.nome)}">
      <img src="imagens/${esc(p.foto)}" alt="${esc(p.nome)}" loading="lazy" width="640" height="800">${selo(p)}</button>
    <h3><button type="button" data-abrir="${esc(p.id)}">${esc(p.nome)}</button></h3>
    <p class="sob">Sob consulta</p>
    <div class="cartao-acoes"><a class="btn-wa peq" href="${linkPeca(p)}" target="_blank" rel="noopener">${ICON_WA}Consultar</a>
    <button type="button" class="btn-mais" data-add="${esc(p.id)}" aria-label="Adicionar à sacolinha">+</button></div></article>`;
}
function vazio(cat) {
  return `<div class="vazio"><p>${cat === MAIS18 ? "Os itens da linha de bem-estar são apresentados no WhatsApp, com atendimento discreto."
    : `As peças novas de ${esc(cat)} aparecem aqui. Enquanto isso, chame no WhatsApp para ver o que tem na loja.`}</p>
    <a class="btn-wa" target="_blank" rel="noopener" href="${wa(cat === MAIS18 ? "Oi, Intimy! Quero atendimento discreto da linha de bem-estar." : `Oi, Intimy! Quero ver as peças de ${cat} disponíveis.`)}">Consultar no WhatsApp</a></div>`;
}

/* ---------- grade com filtro ---------- */
let filtro = "Todas";
function montarGrade() {
  if (!$("grade")) return;
  if ($("filtros")) {
    const ops = ["Todas", ...CATS.filter(c => !c.mais18).map(c => c.nome)];
    $("filtros").innerHTML = ops.map(c => `<button type="button" class="filtro" aria-pressed="${c === filtro}" data-filtro="${esc(c)}">${esc(c)}</button>`).join("");
  }
  const lista = ativos.filter(p => catPagina ? p.categoria === catPagina : (!e18(p) && (filtro === "Todas" || p.categoria === filtro))).sort(ordem);
  $("grade").innerHTML = lista.length ? lista.map(cartao).join("") : vazio(catPagina || filtro);
  atualizarSacola();
}
document.addEventListener("click", e => {
  const f = e.target.closest("[data-filtro]"); if (!f) return;
  filtro = f.dataset.filtro; montarGrade();
});

/* ---------- categorias (home) ---------- */
if ($("cats")) {
  $("cats").innerHTML = CATS.map(c => {
    const capa = !c.mais18 && ativos.filter(p => p.categoria === c.nome).sort(ordem)[0];
    return `<a class="cat${c.mais18 ? " cat18" : ""}${capa ? "" : " sem-capa"}" href="${c.url}">
      ${capa ? `<img src="imagens/${esc(capa.foto)}" alt="" loading="lazy">` : `<span class="cat-letra" aria-hidden="true">${c.mais18 ? "+18" : esc(c.nome[0])}</span>`}
      <span class="cat-txt"><b>${esc(c.nome)}${c.mais18 ? ' <i class="selo18">+18</i>' : ""}</b><small>${esc(c.frase)}</small></span></a>`;
  }).join("");
}

/* ---------- carrossel 3D (home) ---------- */
let lista3d = [], atual = 0, arrasto = 0;
function montarCarrossel() {
  if (!$("palco")) return;
  lista3d = ativos.filter(p => p.carrossel && p.recorte).sort((a, b) => (b.heroi ? 1 : 0) - (a.heroi ? 1 : 0));
  $("palco").innerHTML = lista3d.map((p, i) => `<div class="peca" data-i="${i}" role="group" aria-roledescription="peça" aria-label="${esc(p.nome)}">
    <img src="recortes/${esc(p.recorte)}" alt="${esc(p.nome)}" draggable="false" ${i > 2 ? 'loading="lazy"' : ""}></div>`).join("");
  $("pontos").innerHTML = lista3d.map((p, i) => `<button type="button" class="ponto" data-i="${i}" aria-label="Ver ${esc(p.nome)}"></button>`).join("");
  posicionar();
}
function posicionar() {
  const W = $("palco").clientWidth, larg = Math.min(W * .5, 260);
  document.querySelectorAll(".peca").forEach((el, i) => {
    const n = lista3d.length;
    let d = i - atual;
    if (n > 2) { if (d > n / 2) d -= n; if (d < -n / 2) d += n; }
    d += arrasto / larg;
    const ad = Math.abs(d);
    const salto = el._d !== undefined && Math.abs(d - el._d) > 2.5;
    el._d = d;
    if (salto) { el.style.transition = "none"; requestAnimationFrame(() => requestAnimationFrame(() => el.style.transition = "")); }
    el.style.transform = `translate(-50%,-50%) translateX(${d * larg * .82}px) rotateY(${Math.max(-50, Math.min(50, d * -28))}deg) scale(${Math.max(.6, 1 - ad * .2)})`;
    el.style.opacity = ad > 2.4 ? 0 : Math.max(.35, 1 - ad * .3);
    el.style.zIndex = 20 - Math.round(ad * 2);
    el.style.pointerEvents = ad > 2.4 ? "none" : "auto";
    el.classList.toggle("centro", ad < .5);
  });
  const p = lista3d[atual]; if (!p) return;
  $("infoCat").innerHTML = (p.heroi ? '<span class="selo-in heroi">Mais procurada</span>' : "") + (p.novidade ? '<span class="selo-in">Novidade</span>' : "") + esc(p.categoria);
  $("infoNome").textContent = p.nome;
  $("infoWa").href = linkPeca(p);
  $("infoAdd").dataset.add = p.id;
  document.querySelectorAll(".ponto").forEach((b, i) => b.setAttribute("aria-current", i === atual));
  atualizarSacola();
}
function irPara(i) { atual = (i + lista3d.length) % lista3d.length; arrasto = 0; posicionar(); }
if ($("palco")) {
  const palco = $("palco");
  let x0 = null, moveu = false, alvo = null;
  palco.addEventListener("pointerdown", e => { x0 = e.clientX; moveu = false; alvo = e.target.closest(".peca"); palco.setPointerCapture(e.pointerId); palco.classList.add("arrastando"); });
  palco.addEventListener("pointermove", e => {
    if (x0 === null) return; arrasto = e.clientX - x0;
    if (Math.abs(arrasto) > 6) moveu = true;
    if (moveu) posicionar();
  });
  const soltar = () => {
    if (x0 === null) return; x0 = null; palco.classList.remove("arrastando");
    const larg = Math.min(palco.clientWidth * .5, 260);
    if (moveu) { const passos = Math.round(-arrasto / (larg * .6)); irPara(atual + passos); }
    else if (alvo) { const i = +alvo.dataset.i; i === atual ? abrirDestaque(lista3d[i]) : irPara(i); }
    arrasto = 0; posicionar();
  };
  palco.addEventListener("pointerup", soltar);
  palco.addEventListener("pointercancel", () => { x0 = null; arrasto = 0; palco.classList.remove("arrastando"); posicionar(); });
  palco.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") irPara(atual - 1);
    if (e.key === "ArrowRight") irPara(atual + 1);
    if (e.key === "Enter") abrirDestaque(lista3d[atual]);
  });
  $("anterior").onclick = () => irPara(atual - 1);
  $("proxima").onclick = () => irPara(atual + 1);
  $("pontos").addEventListener("click", e => { const b = e.target.closest(".ponto"); if (b) irPara(+b.dataset.i); });
  addEventListener("resize", posicionar);
}

/* ---------- botão flutuante: some quando cobriria algo ---------- */
let heroVisivel = false, gradeVisivel = false;
function atualizarFlutuante() { $("waFlut").classList.toggle("off", heroVisivel || gradeVisivel || !!painelAberto); }
if ($("grade") && "IntersectionObserver" in window) {
  const obsGrade = new IntersectionObserver(([en]) => { gradeVisivel = en.isIntersecting; atualizarFlutuante(); }, { rootMargin: "0px 0px -80px 0px" });
  obsGrade.observe($("grade"));
}
if ($("infoWa") && "IntersectionObserver" in window) {
  const obsHero = new IntersectionObserver(([en]) => { heroVisivel = en.isIntersecting; atualizarFlutuante(); });
  obsHero.observe($("infoWa"));
}

/* ---------- aviso +18 ---------- */
if (catPagina === MAIS18) {
  let ok = false; try { ok = sessionStorage.getItem("intimy-18") === "sim"; } catch (e) {}
  if (!ok) {
    document.body.insertAdjacentHTML("beforeend", `<div class="porta18" id="porta18" role="dialog" aria-modal="true" aria-labelledby="porta18t">
      <div><p class="selo18 grande">+18</p><h2 id="porta18t">Esta seção é para maiores de 18 anos.</h2>
      <div class="acoes col"><button type="button" class="btn-claro" id="sou18">Tenho 18 anos ou mais</button><a class="btn-linha" href="index.html">Voltar</a></div></div></div>`);
    document.body.classList.add("travado");
    $("sou18").focus();
    $("sou18").onclick = () => { try { sessionStorage.setItem("intimy-18", "sim"); } catch (e) {} $("porta18").remove(); document.body.classList.remove("travado"); };
  }
}

/* ---------- início ---------- */
montarCarrossel();
montarGrade();
atualizarSacola();
const abrirPorLink = () => { const m = location.hash.match(/^#peca-(.+)$/); if (m && porId(m[1])) abrirDestaque(porId(m[1])); };
abrirPorLink();
addEventListener("hashchange", abrirPorLink);
}
