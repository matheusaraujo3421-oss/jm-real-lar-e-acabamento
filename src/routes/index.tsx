import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import jmCss from "../jm.css?url";

const TITLE = "JM Real Construção & Decoração | Reformas e Construção em Ferraz de Vasconcelos";
const DESC =
  "Piso vinílico, piso laminado, persianas, papel de parede e painel ripado em Ferraz de Vasconcelos e região. Peça seu orçamento com a JM Real.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: jmCss }],
  }),
  component: Index,
});

const F = ["/fotos/01-piso-vinilico-em-placa.jpg", "/fotos/02-piso-vinilico-em-placa.jpg", "/fotos/03-piso-vinilico-em-regua.jpg", "/fotos/04-piso-vinilico-em-regua.jpg", "/fotos/05-piso-laminado.jpg", "/fotos/06-piso-laminado.jpg", "/fotos/07-persianas.jpg", "/fotos/08-persianas.jpg", "/fotos/09-persianas.jpg", "/fotos/10-persianas.jpg", "/fotos/11-persianas.jpg", "/fotos/12-papel-de-parede.jpg", "/fotos/13-papel-de-parede.jpg", "/fotos/14-papel-de-parede.jpg", "/fotos/15-piso-laminado.jpg", "/fotos/16-piso-laminado.jpg", "/fotos/17-piso-vinilico-em-regua.jpg", "/fotos/18-piso-vinilico-em-regua.jpg", "/fotos/19-piso-vinilico-em-regua.jpg", "/fotos/20-papel-de-parede.jpg", "/fotos/21-papel-de-parede.jpg", "/fotos/22-persianas.jpg", "/fotos/23-escadas.jpg", "/fotos/24-escadas.jpg", "/fotos/25-piso-laminado.jpg", "/fotos/26-piso-laminado.jpg", "/fotos/27-piso-laminado.jpg", "/fotos/28-persianas.jpg", "/fotos/29-persianas.jpg", "/fotos/30-painel-ripado.jpg", "/fotos/31-painel-ripado.jpg", "/fotos/32-persiana-motorizada.mp4", "/fotos/33-escadas.jpg", "/fotos/34-escadas.jpg", "/fotos/35-escadas.jpg"];
const FOTOS = { topo: F[11]!, sobre: F[0]! };
const WA = "https://wa.me/5511934532573?text=" + encodeURIComponent("Olá! Vim pelo site e gostaria de fazer um orçamento");
const IG = "https://www.instagram.com/jmrealconstrucao";
const MAPS = "https://www.google.com/maps/dir/?api=1&destination=R.+Gilda,+153+-+Vila+do+Americano,+Ferraz+de+Vasconcelos+-+SP";
const REVIEW = "https://search.google.com/local/writereview?placeid=ChIJBf5PxBRlzpQR6rd2o0lRYXA";
const services: [string, string, string][] = [
  ["Piso vinílico em placa", "Placas com visual de cimento queimado, confortáveis, silenciosas e fáceis de limpar.", F[1]!],
  ["Piso vinílico em régua", "Réguas com textura de madeira natural: aconchego sem a manutenção da madeira.", F[2]!],
  ["Piso laminado", "Beleza da madeira com ótimo custo-benefício e instalação rápida, sem quebradeira.", F[5]!],
  ["Persianas", "Horizontais, verticais, rolô e motorizadas, sob medida para controlar a luz com elegância.", F[6]!],
  ["Papel de parede", "Texturas e brilho que renovam a sala ou o quarto em pouco tempo.", F[12]!],
  ["Painel ripado", "Ripados em madeira que dão aconchego e sofisticação a paredes e divisórias.", F[29]!],
];
const cats = ["Piso vinílico em placa", "Piso vinílico em placa", "Piso vinílico em régua", "Piso vinílico em régua", "Piso laminado", "Piso laminado", "Persianas", "Persianas", "Persianas", "Persianas", "Persianas", "Papel de parede", "Papel de parede", "Papel de parede", "Piso laminado", "Piso laminado", "Piso vinílico em régua", "Piso vinílico em régua", "Piso vinílico em régua", "Papel de parede", "Papel de parede", "Persianas", "Escadas", "Escadas", "Piso laminado", "Piso laminado", "Piso laminado", "Persianas", "Persianas", "Painel ripado", "Painel ripado", "Persianas", "Escadas", "Escadas", "Escadas"];
const leg: Record<number, string> = { 31: "Persiana motorizada" };
const nome = (i: number) => leg[i] ?? cats[i] ?? "";
const isV = (i: number) => (F[i] ?? "").endsWith(".mp4");
const ordem = ["Piso vinílico em placa", "Piso vinílico em régua", "Piso laminado", "Escadas", "Persianas", "Papel de parede", "Painel ripado"];
const PIX = "28385401000126";

const Ic = ({ id }: { id: string }) => (
  <svg className="i"><use href={`#${id}`} /></svg>
);
const ext = { target: "_blank", rel: "noopener" } as const;

function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <symbol id="i-wa" viewBox="0 0 24 24"><path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.3z" /><path d="M9 8.2c.3-.6.9-.7 1.2 0l.6 1.5c.1.3 0 .6-.2.8l-.5.5c.6 1.2 1.6 2.2 2.8 2.8l.5-.5c.2-.2.5-.3.8-.2l1.5.6c.7.3.6.9 0 1.2-1.5.9-3.4.3-5.2-1.5S8.1 9.7 9 8.2z" /></symbol>
        <symbol id="i-ig" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" /></symbol>
        <symbol id="i-estrela" viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" /></symbol>
        <symbol id="i-pix" viewBox="0 0 24 24"><path d="M12 2.5l9.5 9.5-9.5 9.5L2.5 12zM7 12l2.5-2.5h1L12 11l1.5-1.5h1L17 12l-2.5 2.5h-1L12 13l-1.5 1.5h-1z" /></symbol>
        <symbol id="i-mapa" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></symbol>
      </defs>
    </svg>
  );
}

function Index() {
  const [filtro, setFiltro] = useState("Todos");
  const [lbI, setLbI] = useState<number | null>(null);
  const [status, setStatus] = useState({ topo: "", base: "" });
  const vidRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.on)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("on"));
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") fecha(); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, []);

  useEffect(() => {
    if (lbI !== null && isV(lbI)) vidRef.current?.play().catch(() => {});
  }, [lbI]);

  const fecha = () => { vidRef.current?.pause(); setLbI(null); };

  const copiar = async (which: "topo" | "base") => {
    let msg: string;
    try { await navigator.clipboard.writeText(PIX); msg = "Chave copiada!"; }
    catch {
      const t = document.createElement("textarea"); t.value = PIX; document.body.append(t); t.select();
      const ok = document.execCommand("copy"); t.remove();
      msg = ok ? "Chave copiada!" : "Copie manualmente: " + PIX;
    }
    setStatus((s) => ({ ...s, [which]: msg }));
  };

  const itens = F.map((f, i) => [f, cats[i] ?? "", i] as const)
    .sort((a, b) => ordem.indexOf(a[1]) - ordem.indexOf(b[1]) || a[2] - b[2])
    .filter((x) => x[2] !== 30 && (filtro === "Todos" || x[1] === filtro));

  return (
    <>
      <Sprite />
      <header><nav>
        <a className="brand" href="#inicio"><img className="logo" src="/logo.png" alt="Logo JM Real Construção & Decoração" /><span className="nome"><b>JM REAL</b><br /><small>CONSTRUÇÃO & DECORAÇÃO</small></span></a>
        <div className="navlinks"><a href="#sobre">Sobre</a><a href="#servicos">Serviços</a><a href="#trabalhos">Trabalhos</a><a href="#avaliacoes">Avaliações</a><a href="#contato">Contato</a></div>
        <a className="btn wa" href={WA} {...ext}>Pedir orçamento</a>
      </nav></header>
      <main>
        <section className="hero com-foto" id="inicio" style={{ "--foto": `url('${FOTOS.topo}')` } as CSSProperties}><div className="wrap">
          <div className="eyebrow">Construção • Reformas • Decoração</div>
          <h1>Construímos confiança.<br /><span className="gold">Transformamos espaços.</span></h1>
          <p className="muted">Pisos vinílicos e laminados, persianas, papel de parede e painéis ripados com acabamento de alto padrão. Atendimento em Ferraz de Vasconcelos e região.</p>
          <div className="tiles" aria-label="Contatos rápidos">
            <a className="tile primary wa" href={WA} {...ext}><Ic id="i-wa" /><b>WhatsApp</b><small>Pedir orçamento</small></a>
            <a className="tile" href={IG} {...ext}><Ic id="i-ig" /><b>Instagram</b><small>Ver nossas obras</small></a>
            <a className="tile" href={MAPS} {...ext}><Ic id="i-mapa" /><b>Google Maps</b><small>Como chegar</small></a>
            <a className="tile" href={REVIEW} {...ext}><Ic id="i-estrela" /><b>Avaliações</b><small>Avalie no Google</small></a>
            <button className="tile" type="button" id="copy-topo" onClick={() => copiar("topo")}><Ic id="i-pix" /><b>Pix</b><small>Copiar chave CNPJ</small></button>
          </div>
          <div id="status-topo" className="status-topo" role="status">{status.topo}</div>
        </div></section>

        <section className="light" id="sobre"><div className="wrap split">
          <div className="reveal"><div className="eyebrow">Sobre a JM Real</div><h2>Seu projeto, nosso compromisso.</h2>
            <p>A JM Real Construção & Decoração transforma casas, apartamentos e empresas com pisos, persianas e papel de parede instalados com capricho nos detalhes e compromisso com o prazo. Do orçamento à entrega, você acompanha tudo de perto.</p>
            <div className="features"><div className="feature">Qualidade no acabamento</div><div className="feature">Compromisso com prazo</div><div className="feature">Atendimento próximo</div></div>
          </div>
          <div className="visual reveal" id="sobre-visual"><img src={FOTOS.sobre} alt="Obra da JM Real" /></div>
        </div></section>

        <section id="servicos"><div className="wrap"><div className="eyebrow">O que fazemos</div><h2>Acabamento que transforma o ambiente.</h2>
          <div className="grid" id="services">
            {services.map(([n, d, f]) => (
              <article className="service reveal" key={n}>
                <div className="foto" style={{ backgroundImage: `url('${f}')` }} role="img" aria-label={`${n} instalado pela JM Real`} />
                <div className="body"><h3>{n}</h3><p>{d}</p><a className="wa" href={WA} {...ext}>Fazer orçamento ↗</a></div>
              </article>
            ))}
          </div>
        </div></section>

        <section className="light" id="trabalhos"><div className="wrap"><div className="eyebrow">Nossos trabalhos</div><h2>Obras entregues pela JM Real.</h2>
          <div className="filtros" id="filtros">
            {["Todos", ...ordem].map((c) => (
              <button type="button" key={c} className={c === filtro ? "ativo" : undefined} onClick={() => setFiltro(c)}>{c}</button>
            ))}
          </div>
          <div className="galeria" id="galeria">
            {itens.map(([f, , i]) => (
              <figure key={i} data-i={i} onClick={() => setLbI(i)}>
                {isV(i) ? (<><video src={f} muted loop autoPlay playsInline aria-label={nome(i)} /><span className="play">▶ vídeo</span></>)
                  : <img src={f} alt={`${nome(i)} - obra da JM Real`} />}
                <figcaption>{nome(i)}</figcaption>
              </figure>
            ))}
          </div>
        </div></section>

        <section className="light center" id="avaliacoes" style={{ borderTop: "1px solid #eee" }}><div className="wrap reveal">
          <div className="stars" aria-hidden="true">★★★★★</div><h2>Já é nosso cliente?</h2>
          <p>Sua opinião é importante para nós. Compartilhe sua experiência com a JM Real no Google.</p>
          <a className="btn" href={REVIEW} {...ext}>Avaliar no Google ↗</a>
        </div></section>

        <section id="contato"><div className="wrap split">
          <div className="reveal"><div className="eyebrow">Localização</div><h2>Encontre a JM Real.</h2>
            <p>R. Gilda, 153 - Vila do Americano<br />Ferraz de Vasconcelos - SP, 08533-210</p>
            <a className="btn" href={MAPS} {...ext}><Ic id="i-mapa" />Como chegar</a>
          </div>
          <iframe className="map" title="Localização da JM Real" loading="lazy" src="https://www.google.com/maps?q=R.+Gilda,+153+-+Vila+do+Americano,+Ferraz+de+Vasconcelos+-+SP,+08533-210&output=embed" />
        </div></section>

        <section className="light center"><div className="wrap reveal"><div className="eyebrow">Instagram</div><h2>Acompanhe nossas obras.</h2>
          <p>Conheça nosso trabalho e acompanhe as novidades da JM Real.</p>
          <a className="btn" href={IG} {...ext}><Ic id="i-ig" />@jmrealconstrucao</a>
        </div></section>

        <section><div className="wrap"><div className="pix reveal">
          <div><div className="eyebrow">Pagamento</div><h3>Aceitamos Pix</h3><div className="muted">Chave CNPJ: 28.385.401/0001-26</div></div>
          <div><button id="copy" type="button" onClick={() => copiar("base")}>Copiar chave Pix</button><div id="status" role="status">{status.base}</div></div>
        </div></div></section>
      </main>
      <footer><div className="wrap">
        <div className="brand"><img className="logo" src="/logo.png" alt="" /><b>JM REAL CONSTRUÇÃO & DECORAÇÃO</b></div>
        <p><a className="wa" href={WA} {...ext}>WhatsApp: (11) 93453-2573</a><br /><a href={IG} {...ext}>@jmrealconstrucao</a><br />R. Gilda, 153 - Vila do Americano, Ferraz de Vasconcelos - SP<br />CNPJ: 28.385.401/0001-26</p>
        <hr style={{ border: 0, borderTop: "1px solid #ffffff22" }} />
        <p>© 2026 JM Real Construção & Decoração</p>
      </div></footer>
      <div className={lbI !== null ? "lb on" : "lb"} id="lb" role="dialog" aria-modal="true" aria-label="Foto ampliada" onClick={(e) => { if (e.target === e.currentTarget) fecha(); }}>
        <button className="lb-x" id="lb-x" type="button" aria-label="Fechar" onClick={fecha}>✕</button>
        <img id="lb-img" alt={lbI !== null ? nome(lbI) : ""} src={lbI !== null && !isV(lbI) ? F[lbI] : undefined} hidden={lbI === null || isV(lbI)} />
        <video id="lb-vid" ref={vidRef} controls playsInline hidden={lbI === null || !isV(lbI)} src={lbI !== null && isV(lbI) ? F[lbI] : undefined} />
        <div className="lb-cap" id="lb-cap">{lbI !== null ? nome(lbI) : ""}</div>
      </div>
      <a className="floating wa" href={WA} {...ext} aria-label="Chamar no WhatsApp"><Ic id="i-wa" /></a>
    </>
  );
}
