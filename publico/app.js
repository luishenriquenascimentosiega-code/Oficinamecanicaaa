/* Borracharia e Oficina Móvel do GG 24h · comportamento do site
   - Os dados da empresa abaixo (PADRAO) são os mesmos de src/worker.js.
     No ar, o servidor coloca em window.GG_SERVIDOR o que o dono salvou no painel.
   - Sem servidor (prévia ou arquivo aberto no computador), o pedido de socorro
     só monta a mensagem e abre o WhatsApp. Nada é salvo. */
"use strict";
(() => {
document.documentElement.classList.add("js");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const PADRAO = {
  contato: {
    telefone: "(67) 98105-0751", whatsapp: "5567981050751",
    endereco: "Geny Martins Reinaldth", cidade: "Nova Andradina – MS", cep: "79756-078",
    instagram: "", facebook: ""
  },
  nota: "4,9", totalAvaliacoes: 56,
  aviso: { ativo: false, texto: "" },
  servicos: {
    furo: { nome: "Pneu furado", resumo: "Conserto do pneu no próprio local, quando o furo permite reparo.", preco: "", ativo: true },
    troca: { nome: "Troca de pneu e estepe", resumo: "Troca do pneu danificado pelo estepe, com a roda bem apertada para você seguir viagem.", preco: "", ativo: true },
    calibragem: { nome: "Calibragem", resumo: "Pneus na pressão certa, inclusive o estepe, para rodar com segurança.", preco: "", ativo: true },
    socorro: { nome: "Socorro mecânico", resumo: "Carro parou e não sabe o motivo? O GG vai até você para ver o problema.", preco: "", ativo: true }
  }
};
const FOTOS_GALERIA = ["g1", "g2", "g3", "g4", "g5", "g6"];
const FUSO = "America/Campo_Grande"; // horário de Mato Grosso do Sul

const S = window.GG_SERVIDOR || { servidor: false, conteudo: null, fotos: {} };
const C = mescla(PADRAO, S.conteudo || {});

function mescla(base, extra) {
  const r = Array.isArray(base) ? base.slice() : { ...base };
  for (const k of Object.keys(extra || {})) {
    const v = extra[k];
    r[k] = v && typeof v === "object" && !Array.isArray(v) && base[k] && typeof base[k] === "object" ? mescla(base[k], v) : v;
  }
  return r;
}
const zapLink = (texto) => "https://wa.me/" + C.contato.whatsapp + (texto ? "?text=" + encodeURIComponent(texto) : "");

/* ---------- conteúdo editado no painel ---------- */
function aplicaConteudo() {
  const k = C.contato;
  const telDigitos = k.telefone.replace(/\D/g, "");
  const telLink = "tel:+" + (telDigitos.length <= 11 ? "55" + telDigitos : telDigitos);
  $$("[data-tel]").forEach((a) => a.setAttribute("href", telLink));
  $$("[data-tel-txt]").forEach((e) => { e.textContent = k.telefone; });
  $$("[data-zap]").forEach((a) => a.setAttribute("href", zapLink("Olá, GG! Vi o seu site e preciso de atendimento.")));
  $$("[data-nota]").forEach((e) => { e.textContent = C.nota; });
  $$("[data-total]").forEach((e) => { e.textContent = String(C.totalAvaliacoes); });
  $$("[data-end]").forEach((e) => { e.textContent = k.endereco; });
  $$("[data-cidade]").forEach((e) => { e.textContent = k.cidade; });
  $$("[data-cep]").forEach((e) => { e.textContent = k.cep; });
  $$("[data-cep-bloco]").forEach((e) => { e.hidden = !k.cep; });

  for (const art of $$("[data-serv]")) {
    const s = C.servicos[art.dataset.serv];
    if (!s) continue;
    art.hidden = s.ativo === false;
    $('[data-c="nome"]', art).textContent = s.nome;
    $('[data-c="resumo"]', art).textContent = s.resumo;
    const p = $('[data-c="preco"]', art);
    p.textContent = s.preco || ""; p.hidden = !s.preco;
  }

  const av = $("#aviso-topo");
  if (C.aviso && C.aviso.ativo && C.aviso.texto) { $("span", av).textContent = C.aviso.texto; av.hidden = false; }

  let redes = 0;
  for (const a of $$("[data-rede]")) {
    const url = k[a.dataset.rede];
    if (url && /^https:\/\//.test(url)) { a.href = url; a.hidden = false; redes++; }
  }
  $("#rod-redes").hidden = !redes;

  // fotos enviadas pelo painel
  const f = S.fotos || {};
  if (f.hero) {
    const fig = $("#hero-foto"), img = $("img", fig);
    img.src = "/img/hero?v=" + f.hero; img.alt = "Foto da Borracharia do GG";
    fig.hidden = false; $(".hero-arte").classList.add("com-foto");
  }
  const grade = $("#grade-fotos");
  for (const g of FOTOS_GALERIA) {
    if (!f[g]) continue;
    const fig = document.createElement("figure"), img = document.createElement("img");
    img.src = "/img/" + g + "?v=" + f[g]; img.alt = "Foto do trabalho do GG"; img.loading = "lazy"; img.decoding = "async";
    fig.append(img); grade.append(fig);
  }
  $("#fotos").hidden = !grade.children.length;

  if (S.servidor) {
    $$(".so-servidor").forEach((e) => { e.hidden = false; });
    $("#aviso-privado span").textContent = "Com a sua autorização, o chamado fica guardado por até 90 dias só para o GG atender você. Depois é apagado sozinho.";
  }
}

/* ---------- relógio "atendendo agora" ---------- */
function relogio() {
  const hora = new Intl.DateTimeFormat("pt-BR", { timeZone: FUSO, hour: "2-digit", minute: "2-digit" }).format(new Date());
  $("#relogio").textContent = `Agora são ${hora} em Nova Andradina · atendendo 24h`;
}

/* ---------- menu do celular ---------- */
function menu() {
  const b = $("#menu-btn"), m = $("#menu");
  const fecha = () => { m.classList.remove("aberto"); b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-label", "Abrir menu"); };
  b.addEventListener("click", () => {
    const abre = !m.classList.contains("aberto");
    m.classList.toggle("aberto", abre); b.setAttribute("aria-expanded", String(abre)); b.setAttribute("aria-label", abre ? "Fechar menu" : "Abrir menu");
  });
  $$("a", m).forEach((a) => a.addEventListener("click", fecha));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecha(); });
}

/* ---------- pedido de socorro ---------- */
function socorro() {
  const form = $("#form-socorro"), erro = $("#erro-socorro"), st = $("#local-status");
  let local = null;

  $("#btn-local").addEventListener("click", () => {
    if (!("geolocation" in navigator)) { st.textContent = "Este celular não deixou pegar a localização. Escreva um ponto de referência abaixo."; st.className = "local-status ruim"; return; }
    st.textContent = "Procurando a sua localização..."; st.className = "local-status";
    navigator.geolocation.getCurrentPosition((p) => {
      local = { lat: +p.coords.latitude.toFixed(5), lng: +p.coords.longitude.toFixed(5) };
      st.textContent = "Localização pronta. Ela vai junto na mensagem."; st.className = "local-status ok";
    }, (e) => {
      local = null;
      st.textContent = e.code === 1
        ? "Você não liberou a localização. Escreva a rua ou um ponto de referência abaixo."
        : "Não deu para achar a localização agora. Escreva a rua ou um ponto de referência abaixo.";
      st.className = "local-status ruim";
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
  });

  const mostraErro = (msg) => { erro.textContent = msg; erro.hidden = !msg; if (msg) erro.scrollIntoView({ block: "center", behavior: "smooth" }); };

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    mostraErro("");
    const d = new FormData(form);
    const problema = d.get("problema");
    const veiculo = String(d.get("veiculo") || "").trim();
    const referencia = String(d.get("referencia") || "").trim();
    if (!problema) return mostraErro("Escolha o que aconteceu.");
    if (!local && !referencia) return mostraErro("Mande a sua localização ou escreva onde você está.");

    let codigo = "", nome = "";
    if (S.servidor) {
      nome = String(d.get("nome") || "").trim();
      const telefone = String(d.get("telefone") || "").trim();
      if (nome.length < 2) return mostraErro("Escreva o seu nome.");
      if (telefone.replace(/\D/g, "").length < 10) return mostraErro("Escreva o seu telefone com DDD.");
      if (!d.get("consentimento")) return mostraErro("Marque a caixa que autoriza o GG a guardar o chamado.");
      const b = $('button[type="submit"]', form); b.disabled = true;
      try {
        const r = await fetch("/api/chamados", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ problema, veiculo, referencia, lat: local && local.lat, lng: local && local.lng, nome, telefone, consentimento: true, site: d.get("site") || "" })
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) { b.disabled = false; return mostraErro((j.erro || "Não deu para registrar agora.") + " Você ainda pode ligar ou chamar no WhatsApp."); }
        codigo = j.codigo || "";
      } catch (e) {
        b.disabled = false;
        return mostraErro("Sem conexão com o site agora. Ligue ou chame no WhatsApp pelos botões.");
      }
      b.disabled = false;
    }

    const linhas = ["Olá, GG! Preciso de socorro.", "", "*O que aconteceu:* " + problema];
    if (veiculo) linhas.push("*Veículo:* " + veiculo);
    if (local) linhas.push("*Onde estou:* https://maps.google.com/?q=" + local.lat + "," + local.lng);
    if (referencia) linhas.push("*Referência:* " + referencia);
    if (nome) linhas.push("*Nome:* " + nome);
    if (codigo) linhas.push("*Chamado:* " + codigo);
    const link = zapLink(linhas.join("\n"));

    // fica na tela um botão para abrir de novo, caso o WhatsApp não abra sozinho
    $("#enviado-tit").textContent = codigo ? "Chamado registrado" : "Mensagem pronta";
    $("#enviado-txt").textContent = codigo
      ? "Número do chamado: " + codigo + ". Agora é só enviar a mensagem que abriu no WhatsApp."
      : "A mensagem abriu no WhatsApp. É só enviar. Se não abriu, toque no botão abaixo.";
    $("#enviado-zap").href = link;
    $("#enviado").hidden = false;
    window.location.href = link;
  });
}

/* ---------- aparecer ao rolar ---------- */
function revela() {
  const alvos = $$(".secao h2, .serv, .passos li, .dicas li, .lista-duv details, .aval-nota, .cartao-socorro");
  if (!("IntersectionObserver" in window)) return;
  alvos.forEach((e) => e.classList.add("revela"));
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("visivel"); io.unobserve(en.target); }
  }), { threshold: 0, rootMargin: "0px 0px -8% 0px" });
  alvos.forEach((e) => io.observe(e));
}

aplicaConteudo();
relogio(); setInterval(relogio, 20000);
menu();
socorro();
revela();
$("#ano").textContent = new Date().getFullYear();
})();
