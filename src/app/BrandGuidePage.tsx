import { useState, useLayoutEffect } from "react";
import { SmoothScroll } from "./SmoothScroll";

const colors = ["Charbon", "Craie", "Orange brûlé", "Sable", "Pierre", "Brume", "Ivoire chaud"];
const sizes = [["Display XL", "display-xl", "64–128px"], ["Display L", "display-lg", "52–96px"], ["Heading XL", "heading-xl", "44–72px"], ["Heading L", "heading-lg", "32–48px"], ["Heading M", "heading-md", "24–32px"], ["Heading S", "heading-sm", "20–24px"], ["Navigation", "nav", "20px"], ["Action", "action", "20px"], ["Body", "body", "18–22px"], ["Caption", "caption", "12–13px"]];
function Swatch({ name, index }: { name: string; index: number }) {
  const [status, setStatus] = useState("");
  const [hex, setHex] = useState("");
  return <button type="button" className="brandGuide__swatch" data-swatch={index} ref={(node) => {
    if (!node) return;
    const rgb = getComputedStyle(node).backgroundColor.match(/\d+/g);
    if (rgb && rgb.length >= 3) {
      const value = "#" + rgb.slice(0, 3).map((v) => Number(v).toString(16).padStart(2, "0")).join("").toUpperCase();
      if (value !== hex) setHex(value);
    }
  }} onClick={async () => { try { await navigator.clipboard.writeText(hex); setStatus("Copié"); } catch { setStatus("Copie indisponible"); } }}>
    <strong>{name}</strong><span>{hex}</span><small aria-live="polite">{status || "Copier HEX"}</small>
  </button>;
}
export function BrandGuidePage() {
  const chapters = ["cover","strategy","direction","logotypes","palette","typography","imagery","applications","rhythm","rules"];
  const labels = ["Couverture","Identité et intentions","Direction artistique","Logotypes","Couleurs","Typographies","Photographie","Applications","Système graphique","Règles"];
  const [chapter,setChapter] = useState(0);
  useLayoutEffect(() => {
    window.scrollTo({top:0,left:0,behavior:"instant"});
  },[chapter]);
  const goTo = (n:number) => setChapter(Math.max(0,Math.min(chapters.length-1,n)));
  const [ink,setInk] = useState("Ivory");
  const [sample,setSample] = useState("Structure et instinct.");
  const [size,setSize] = useState(56);
  const [weight,setWeight] = useState(500);
  const [guides,setGuides] = useState(false);
  const [family,setFamily] = useState("Oswald");
  return <article className="brandGuide bookFullscreen" lang="fr" data-chapter={chapters[chapter]}>
    <style>{` .brandGuide .brandGuide__nav { display: flex; flex-wrap: nowrap; overflow-x: auto; gap: 24px; padding-block: 12px; } .brandGuide .brandGuide__nav a { flex-shrink: 0; white-space: nowrap; } .brandGuide section { scroll-margin-top: 100px; } @media (max-width: 600px) { .brandGuide section > h2 { gap: 12px !important; } } `}</style>
    <style>{`
      .brandGuide .bookCover { background:#171717; color:#fff; min-height: min(78svh, 760px); padding:clamp(24px,5vw,72px); display:flex; flex-direction:column; justify-content:space-between; align-items:stretch; gap:24px; }
      .brandGuide .bookCover h1 { margin:auto 0 0; width:100%; }
      .brandGuide .bookCover h1 img { display:block; width:min(100%,760px); height:auto; margin:auto; }
      .brandGuide .bookCover > p { text-align:center; margin:0 auto auto; color:inherit; }
      .brandGuide .bookMeta { display:flex; justify-content:space-between; gap:16px; font-size:12px; text-transform:uppercase; }
      .brandGuide .bookContents { display:grid; gap:24px; padding-block:clamp(48px,9vw,120px); }
      .brandGuide .bookContents a { display:flex; gap:24px; padding:12px 0; border-bottom:1px solid currentColor; text-decoration:none; }
      .brandGuide .bookContents small { min-width:2em; }
      .brandGuide .bookInterlude { margin:0; background:#171717; display:grid; place-items:center; }
      .brandGuide .bookInterlude img { width:min(100%,800px); height:auto; display:block; }
      .brandGuide .bookStatement { font-size:clamp(48px,9vw,120px); line-height:1.05; max-width:12ch; margin-block:48px; }
      .brandGuide .bookControls { display:flex; flex-wrap:wrap; align-items:center; gap:16px; margin-block:24px; }
      .brandGuide .bookControls label { display:flex; flex-wrap:wrap; align-items:center; gap:8px; max-width:100%; }
      .brandGuide .bookControls input,.brandGuide .bookControls select { max-width:100%; font:inherit; color:inherit; background:transparent; border:1px solid currentColor; padding:6px; }
      .brandGuide .bookControls option { color:#171717; background:#fff; }
      .brandGuide .bookDownload { display:block; margin-top:8px; font-size:13px; text-decoration:underline; }
      .brandGuide .bookSample { background:#171717; color:#fff; min-height:240px; padding:clamp(20px,5vw,64px); display:grid; align-content:center; overflow-wrap:anywhere; line-height:1.2; }
      .brandGuide .bookSample--guides { background-image:repeating-linear-gradient(to bottom,transparent 0,transparent calc(1.2em - 1px),#ffffff55 calc(1.2em - 1px),#ffffff55 1.2em); }
      .brandGuide .bookEnd { padding-block:32px; border-top:1px solid currentColor; }
      @media(min-width:768px){ .brandGuide .bookContents { grid-template-columns:1fr 1fr; } }
    `}</style>
    <style>{`
      .brandGuide.bookFullscreen { position:fixed; inset:0; z-index:10000; width:100%; max-width:none; height:100dvh; margin:0; padding:0; display:flex; flex-direction:column; background:var(--book-bg,#171717); color:var(--book-fg,#f5f0e7); overflow:hidden; }
      .brandGuide.bookFullscreen .bookViewport { flex:1; min-height:0; overflow-y:auto; overscroll-behavior:contain; }
      .brandGuide.bookFullscreen .bookViewport > section,.brandGuide.bookFullscreen .bookViewport > header { display:none; }
      ${chapters.map(id=>`.brandGuide.bookFullscreen[data-chapter="${id}"] .bookViewport > ${id==="cover"?".bookCover":"#"+id}{display:${id==="cover"?"flex":"block"};}`).join("")}
      .brandGuide.bookFullscreen .bookViewport > section { width:100%; max-width:1440px; box-sizing:border-box; margin:auto; padding:clamp(24px,6vw,96px); border:0; min-height:100%; }
      .brandGuide.bookFullscreen .bookCover { min-height:100%; width:100%; box-sizing:border-box; margin:0; justify-content:center; }
      .brandGuide.bookFullscreen .bookCover h1,.brandGuide.bookFullscreen .bookCover > p { margin:0 auto; }
      .brandGuide.bookFullscreen .bookBar { display:flex; align-items:center; gap:12px; padding:12px clamp(16px,4vw,48px); border-top:1px solid #ffffff44; flex-shrink:0; }
      .brandGuide.bookFullscreen .bookBar button,.brandGuide.bookFullscreen .bookBar select,.brandGuide.bookFullscreen .bookBar a { font:inherit; font-size:14px; color:inherit; background:transparent; border:1px solid #ffffff66; padding:10px; text-decoration:none; }
      .brandGuide.bookFullscreen .bookBar select { flex:1; min-width:0; }
      .brandGuide.bookFullscreen .bookBar option { color:#171717; background:#fff; }
      .brandGuide.bookFullscreen .bookBar button:disabled { opacity:.35; }
      .brandGuide.bookFullscreen .bookBar span { font-size:12px; white-space:nowrap; }
      @media(max-width:600px){ .brandGuide.bookFullscreen .bookBar { gap:6px; padding:8px; } .brandGuide.bookFullscreen .bookBar button,.brandGuide.bookFullscreen .bookBar a { padding:8px; } }
    `}</style>
    <style>{`
      .brandGuide.bookFullscreen .bookViewport > section { display:block !important; min-height:0; max-width:1240px; padding:clamp(28px,5vw,72px) clamp(20px,5vw,64px); scroll-margin-top:0; }
      .brandGuide.bookFullscreen .bookViewport > header { display:flex !important; min-height:85dvh; }
      .brandGuide.bookFullscreen .bookViewport { scroll-behavior:smooth; }
      .brandGuide.bookFullscreen .bookViewport > section > h2 { font-size:clamp(26px,3vw,42px); margin-bottom:24px; }
      .brandGuide.bookFullscreen .bookStatement { font-size:clamp(44px,6vw,84px); margin-block:24px; }
      .brandGuide.bookFullscreen[data-chapter="direction"] #direction { display:grid !important; gap:16px; }
      .brandGuide.bookFullscreen #direction p { margin:0; max-width:65ch; }
      .brandGuide.bookFullscreen .brandGuide__markSurface { aspect-ratio: 2.5 / 1 !important; padding:16px !important; }
      .brandGuide.bookFullscreen .brandGuide__markSurface img { max-height:110px !important; max-width:240px !important; }
      .brandGuide.bookFullscreen .bookBar { position:absolute; bottom:max(12px,env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%); width:max-content; max-width:calc(100% - 24px); box-sizing:border-box; background:#171717ed; color:#f5f0e7; border:1px solid #ffffff44; padding:6px; gap:8px; }
      .brandGuide.bookFullscreen .bookBar select { width:clamp(120px,24vw,240px); }
      .brandGuide.bookFullscreen .bookBar button,.brandGuide.bookFullscreen .bookBar a,.brandGuide.bookFullscreen .bookBar select { border:0; }
      .brandGuide.bookFullscreen .bookViewport { padding-bottom:84px; }
      @media(min-width:900px){ .brandGuide.bookFullscreen #direction { grid-template-columns:1fr 1fr; align-items:start; column-gap:48px; } .brandGuide.bookFullscreen #direction > h2,.brandGuide.bookFullscreen #direction > h3:not(.bookStatement) { grid-column:1/-1; } .brandGuide.bookFullscreen #direction .bookStatement { grid-row:2 / span 2; } }
      @media(prefers-reduced-motion:reduce){ .brandGuide.bookFullscreen .bookViewport { scroll-behavior:auto; } }
    `}</style>
    <style>{`
      .brandGuide.bookFullscreen { background:#EFE8D7; color:#222224; }
      .brandGuide.bookFullscreen .bookViewport { padding-bottom:0; scroll-behavior:auto; }
      .brandGuide.bookFullscreen .bookViewport > section { max-width:none; padding:clamp(40px,6vw,88px) max(24px,calc((100% - 1120px)/2)); margin:0; color:#222224; background:#EFE8D7; }
      .brandGuide.bookFullscreen .bookViewport > section > h2 { font-size:clamp(24px,3vw,36px); margin:0 0 32px; font-weight:500; gap:16px !important; }
      .brandGuide.bookFullscreen .bookViewport > section h3:not(.bookStatement) { font-size:clamp(19px,2vw,24px); font-weight:500; }
      .brandGuide.bookFullscreen .bookViewport > section p { font-size:clamp(15px,1.3vw,18px); line-height:1.55; margin-block:16px 0; }
      .brandGuide.bookFullscreen #direction { background:#D85234; color:#222224; }
      .brandGuide.bookFullscreen #logotypes,.brandGuide.bookFullscreen #imagery { background:#222224; color:#EFE8D7; }
      .brandGuide.bookFullscreen #typography,.brandGuide.bookFullscreen #rhythm { background:#F6F5F3; }
      .brandGuide.bookFullscreen #palette .brandGuide__palette { gap:8px; }
      .brandGuide.bookFullscreen #palette .brandGuide__swatch { border:0; }
      .brandGuide.bookFullscreen #palette .brandGuide__palette + p { margin-top:20px; margin-bottom:40px; }
      .brandGuide.bookFullscreen #imagery .brandGuide__imageryGrid { gap:12px; }
      .brandGuide.bookFullscreen #imagery figcaption { font-size:13px; }
      .brandGuide.bookFullscreen #applications figure { max-width:900px; margin-inline:auto !important; }
      .brandGuide.bookFullscreen .bookBar { position:relative; bottom:auto; left:auto; transform:none; width:100%; max-width:none; justify-content:center; background:#222224; color:#EFE8D7; border:0; padding:8px 16px; }
      .brandGuide.bookFullscreen .bookBar select { flex:0 1 240px; }
      .brandGuide.bookFullscreen .bookBar button,.brandGuide.bookFullscreen .bookBar a { min-height:44px; min-width:44px; text-align:center; }
      .brandGuide.bookFullscreen .bookCover { background:#222224; color:#EFE8D7; }
      .brandGuide.bookFullscreen .bookControls option { background:#EFE8D7; color:#222224; }
      @media(min-width:768px){ .brandGuide.bookFullscreen #imagery .brandGuide__imageryGrid { grid-template-columns:repeat(5,minmax(0,1fr)); } .brandGuide.bookFullscreen #imagery .brandGuide__imageryGrid figure { grid-column:span 1 !important; } }
      @media(max-width:600px){ .brandGuide.bookFullscreen .bookBar { padding:4px; gap:2px; } .brandGuide.bookFullscreen .bookBar select { min-width:0; width:auto; } }
    `}</style>
    <style>{`
      .brandGuide.bookFullscreen .bookViewport > section,.brandGuide.bookFullscreen .bookViewport > header { display:none !important; }
      ${chapters.map(id=>`.brandGuide.bookFullscreen[data-chapter="${id}"] .bookViewport > ${id==="cover"?".bookCover":"#"+id}{display:${id==="cover"?"flex":id==="direction"?"grid":"block"} !important; animation:bookEnter 220ms ease-out both;}`).join("")}
      .brandGuide.bookFullscreen .bookViewport > section { min-height:100%; box-sizing:border-box; }
      .brandGuide.bookFullscreen .bookViewport > header { min-height:100%; }
      .brandGuide.bookFullscreen .bookViewport { scroll-behavior:auto; }
      .brandGuide.bookFullscreen .bookStrategy { display:grid; grid-template-columns:minmax(0,1fr); gap:28px; margin-top:32px; }
      .brandGuide.bookFullscreen .bookStrategy > div:first-child { border-top:0 !important; padding-top:0 !important; }
      .brandGuide.bookFullscreen .bookStrategy > div:first-child p:first-of-type { font-size:clamp(22px,3vw,36px); line-height:1.3; max-width:32ch; }
      .brandGuide.bookFullscreen .bookStrategy > div:first-child p:last-child { max-width:60ch; }
      @media(min-width:768px){ 
        .brandGuide.bookFullscreen .bookStrategy { grid-template-columns:repeat(2,minmax(0,1fr)); gap:32px 48px; }
        .brandGuide.bookFullscreen .bookStrategy > div:first-child { grid-column:1/-1; margin-bottom:16px; }
        .brandGuide.bookFullscreen #imagery .brandGuide__imageryGrid { grid-template-columns:repeat(6,minmax(0,1fr)); }
        .brandGuide.bookFullscreen #imagery .brandGuide__imageryGrid figure { grid-column:span 2 !important; }
        .brandGuide.bookFullscreen #imagery .brandGuide__imageryGrid figure:nth-child(-n+2) { grid-column:span 3 !important; }
      }
      @keyframes bookEnter { from {opacity:0; transform:translateY(6px);} to {opacity:1; transform:translateY(0);} }
      @media(prefers-reduced-motion:reduce){ .brandGuide.bookFullscreen .bookViewport > section,.brandGuide.bookFullscreen .bookViewport > header { animation:none !important; } }
    `}</style>
    <style>{`
      .brandGuide.bookFullscreen { position:static; inset:auto; z-index:auto; height:auto; min-height:100dvh; overflow:visible; display:block; font-family:"IBM Plex Sans",sans-serif; --font-heading:"Oswald",sans-serif; --font-body:"IBM Plex Sans",sans-serif; }
      .brandGuide.bookFullscreen .bookViewport { overflow:visible; padding:0; min-height:calc(100dvh - 60px); }
      .brandGuide.bookFullscreen .bookViewport > section { min-height:calc(100dvh - 60px); padding-bottom:100px; animation:none !important; }
      .brandGuide.bookFullscreen .bookViewport > header { min-height:calc(100dvh - 60px); animation:none !important; }
      .brandGuide.bookFullscreen .bookBar { position:fixed; inset:auto 0 0; width:100%; z-index:20; padding-bottom:max(8px,env(safe-area-inset-bottom)); }
      .brandGuide.bookFullscreen h1,.brandGuide.bookFullscreen h2,.brandGuide.bookFullscreen h3 { font-family:"Oswald",sans-serif; }
      .brandGuide.bookFullscreen .brandGuide__swatch[data-swatch="0"]{background:#222224;color:#EFE8D7}
      .brandGuide.bookFullscreen .brandGuide__swatch[data-swatch="1"]{background:#F6F5F3;color:#222224}
      .brandGuide.bookFullscreen .brandGuide__swatch[data-swatch="2"]{background:#D85234;color:#222224}
      .brandGuide.bookFullscreen .brandGuide__swatch[data-swatch="3"]{background:#E9D9CE;color:#222224}
      .brandGuide.bookFullscreen .brandGuide__swatch[data-swatch="4"]{background:#6E6E69;color:white}
      .brandGuide.bookFullscreen .brandGuide__swatch[data-swatch="5"]{background:#D7D7D2;color:#222224}
      .brandGuide.bookFullscreen .brandGuide__swatch[data-swatch="6"]{background:#EFE8D7;color:#222224}
    `}</style>
    <style>{`
      .brandGuide.bookFullscreen #direction { align-content:start; grid-template-rows:auto; row-gap:20px; }
      .brandGuide.bookFullscreen #direction .bookStatement { grid-row:auto; margin:0; max-width:12ch; }
      .brandGuide.bookFullscreen #direction .bookDirectionCopy { display:grid; gap:16px; align-content:start; }
      .brandGuide.bookFullscreen #direction .bookDirectionTerritories { grid-column:1/-1; margin-top:24px; }
      .brandGuide.bookFullscreen #direction .bookDirectionTerritories h3 { margin:0 0 12px; }
      .brandGuide.bookFullscreen #direction > h2 { margin-bottom:12px; }
    `}</style>
    <style>{`
      .brandGuide.bookFullscreen .bookViewport > section:not([id="${chapters[chapter]}"]) { display:none !important; }
      .brandGuide.bookFullscreen:not([data-chapter="cover"]) .bookViewport > header { display:none !important; }
    `}</style>
    <SmoothScroll key={chapter} />
    <div className="bookViewport">
    <header className="brandGuide__hero bookCover">

      <h1><img src="/assets/photos/brand/CHOWSTUDIO_Logo_Horizontal_Ivory.svg" alt="CHOW STUDIO" /></h1>
      <p>Identité visuelle · Design web</p>

    </header>


    <section id="strategy"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>01</span><span>Stratégie de marque</span></h2>
      <p>Fondements de la marque</p>
      <div className="bookStrategy">
      {[
        ["Positionnement", "Studio créatif indépendant à la croisée de l’identité visuelle, du design web et du développement front-end. Une approche artistique et éditoriale soutenue par la rigueur technique.", "Création de sites internet, identité visuelle et communication digitale."],
        ["Vision", "Un paysage visuel et numérique où les entreprises indépendantes peuvent exprimer leur singularité à travers un design réfléchi, distinctif et cohérent.", ""],
        ["Mission", "Traduire le caractère et les besoins de chaque entreprise en une identité visuelle et une présence numérique authentiques, efficaces et cohérentes.", ""],
        ["Public cible", "Entreprises indépendantes, TPE, entrepreneurs et projets créatifs souhaitant une présence visuelle et numérique sur mesure, notamment en France et à La Réunion.", ""],
        ["Différenciation", "Direction artistique et développement front-end sur mesure au sein d’une même pratique indépendante. La création et la réalisation technique se nourrissent mutuellement.", ""]
      ].map(([label, description, note]) => <div key={label} style={{ borderTop: "1px solid currentColor", paddingTop: "16px" }}><h3 style={{ marginBottom: "12px" }}>{label}</h3><p>{description}</p>{note && <p lang="fr">{note}</p>}</div>)}
      </div>
      <style>{`
        .brandGuide .brandGuide__strategyGrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px 24px; }
        .brandGuide .brandGuide__strategyGrid > div { min-width: 0; border-top: 1px solid currentColor; padding-top: 16px; }
        .brandGuide .brandGuide__strategyGrid h4 { font-family: inherit; font-size: 1.125rem; font-weight: 600; line-height: 1.3; margin: 0 0 12px; }
        .brandGuide .brandGuide__strategyGrid p { margin: 0; }
        @media (max-width: 900px) { .brandGuide .brandGuide__strategyGrid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 600px) { .brandGuide .brandGuide__strategyGrid { grid-template-columns: minmax(0, 1fr); } }
      `}</style>
      <h3 style={{ marginTop: "48px", marginBottom: "24px" }}>Valeurs</h3>
      <div className="brandGuide__strategyGrid">
        {[
          ["Intention", "Chaque décision graphique répond à une intention."],
          ["Authenticité", "Révéler le caractère de chaque projet plutôt qu’imposer une esthétique."],
          ["Précision", "Soigner la composition, la typographie, les détails et la réalisation technique."],
          ["Curiosité", "Explorer les matières, les cultures, les formes et de nouvelles perspectives."],
          ["Indépendance", "Préserver un regard créatif singulier et une liberté d’approche."],
          ["Simplicité", "Retirer ce qui ne sert pas l’idée sans lui enlever son caractère."]
        ].map(([label, description]) => <div key={label}><h4>{label}</h4>{label === "Simplicité" && <small style={{ display: "block", marginBottom: "8px" }}>Principe de travail</small>}<p>{description}</p></div>)}
      </div>
      <h3 style={{ marginTop: "48px", marginBottom: "24px" }}>Personnalité</h3>
      <div className="brandGuide__strategyGrid">
        {["Structure / Organicité", "Technique / Sensibilité", "Audace / Retenue", "Numérique / Matière", "Maîtrise / Spontanéité", "Contemporain / Intemporel"].map(pair => <div key={pair}><h4 style={{ marginBottom: 0 }}>{pair}</h4></div>)}
      </div>
      <h3 style={{ marginTop: "48px", marginBottom: "12px" }}>Ton éditorial</h3><p>Clair, direct, réfléchi et accessible. Privilégier un langage concret, sans jargon technique, promesses excessives ni discours générique.</p>
    </section>

    <section id="direction"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>02</span><span>Direction artistique</span></h2><h3 className="bookStatement">Structure et instinct.</h3><div className="bookDirectionCopy"><p>Une esthétique éditoriale, affirmée, contemporaine et chaleureuse. Un équilibre entre rigueur géométrique et expression organique, clarté numérique et matérialité.</p><p>L’échelle, la typographie et la composition constituent la signature. Privilégier l’asymétrie, les espaces généreux et les images tactiles, tout en préservant la singularité de chaque client.</p></div><div className="bookDirectionTerritories"><h3>Territoires photographiques</h3><p>Matière, lumière, vivant, fluidité et présence humaine. Explorer les surfaces tactiles, les formes naturelles, les reflets et les silhouettes à travers des cadrages rapprochés, des ombres profondes et un grain subtil.</p></div></section>
    <section id="logotypes"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>03</span><span>Logotypes et symboles</span></h2>
      <div className="bookControls"><label htmlFor="bookInk">Couleur du symbole</label><select id="bookInk" value={ink} onChange={e=>setInk(e.target.value)}>{[["Ivory","Ivoire"],["Orange","Orange"],["Charcoal","Charbon"],["Black","Noir"],["White","Blanc"]].map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div>
      {[
        { heading: "Logotypes", marks: [
          { asset: "Logo_Horizontal", label: "Logotype horizontal" },
          { asset: "Logo_Stacked", label: "Logotype empilé" }
        ] },
        { heading: "Symboles", marks: [
          { asset: "Brandmark_Horizontal", label: "Symbole géométrique horizontal" },
          { asset: "Brandmark_Vertical", label: "Symbole géométrique vertical" },
          { asset: "Brandmark_Horizontal_Textured", label: "Symbole texturé horizontal" }
        ] }
      ].map(({ heading, marks }) => <div key={heading} style={{ marginBlock: "32px 48px" }}>
        <h3 style={{ marginBottom: "24px" }}>{heading}</h3>
        <div className="brandGuide__marks" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "24px" }}>
          {marks.map(({ asset, label }) => <figure key={asset} style={{ margin: 0, minWidth: 0 }}>
            <div className="brandGuide__markSurface" style={{ aspectRatio: "16 / 9", height: "auto", minHeight: 0, padding: "24px", boxSizing: "border-box", display: "grid", placeItems: "center", background: ink === "Charcoal" || ink === "Black" ? "#fff" : "#171717" }}>
              <img style={{ width: "68%", maxWidth: "320px", height: "auto", maxHeight: "180px", objectFit: "contain" }} src={`/assets/photos/brand/CHOWSTUDIO_${asset}_${ink}.svg`} alt={`CHOW Studio ${label}`} />
            </div>
            <figcaption style={{ marginTop: "12px" }}>{label} <a className="bookDownload" href={`/assets/photos/brand/CHOWSTUDIO_${asset}_${ink}.svg`} download>Télécharger SVG</a></figcaption>
          </figure>)}
        </div>
      </div>)}
      <p>Le symbole découle de la ligature H/T du logotype empilé. Préserver ses proportions. Réserver les formes géométriques aux usages fonctionnels et les formes texturées aux compositions expressives.</p></section>
    <section id="palette"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>04</span><span>Palette</span></h2><h3 style={{ marginBottom: "24px" }}>Couleurs signature</h3><div className="brandGuide__palette brandGuide__palette--primary">{[2,0,6].map(index => <Swatch key={colors[index]} name={colors[index]} index={index} />)}</div><p>L’orange brûlé, le charbon et l’ivoire définissent la signature du studio sur ses supports imprimés et numériques.</p><h3 style={{ marginTop: "32px", marginBottom: "24px" }}>Neutres fonctionnels</h3><div className="brandGuide__palette brandGuide__palette--secondary">{[1,3,4,5].map(index => <Swatch key={colors[index]} name={colors[index]} index={index} />)}</div><p>La craie sert de fond numérique, le sable de surface éditoriale, la pierre aux informations secondaires et la brume aux séparateurs.</p></section>
    <section id="typography"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>05</span><span>Typographie</span></h2><div className="brandGuide__families"><div><h3>OSWALD</h3><p>400 / 500 / 600 / 700</p></div><div><p className="brandGuide__plex">IBM Plex Sans</p><p>400 / 500 / 600 / 700</p></div></div><div className="bookSpecimen">
      <div className={"bookSample"+(guides?" bookSample--guides":"")} style={{fontFamily: family+", sans-serif",fontSize:`clamp(20px, 8vw, ${size}px)`,fontWeight:weight}}>{sample}</div>
      <div className="bookControls"><label>Texte <input value={sample} onChange={e=>setSample(e.target.value)} maxLength={160}/></label><label>Police <select value={family} onChange={e=>setFamily(e.target.value)}><option>Oswald</option><option>IBM Plex Sans</option></select></label><label>Taille : {size} px <input type="range" min={20} max={96} value={size} onChange={e=>setSize(Number(e.target.value))}/></label><label>Graisse <select value={weight} onChange={e=>setWeight(Number(e.target.value))}>{[400,500,600,700].map(w=><option key={w}>{w}</option>)}</select></label><label><input type="checkbox" checked={guides} onChange={e=>setGuides(e.target.checked)}/> Afficher les repères</label></div>
    </div><div className="brandGuide__samples">{sizes.map(([label,role,size]) => <div key={role}><small>{label} / {size}</small><p data-type={role}>{role === "body" || role === "caption" ? "Une identité claire et cohérente." : "CHOW STUDIO"}</p></div>)}</div><p>Titres : interligne 115 %, approche Adobe −10. Navigation : 120 %, +15. Actions : 115 %, +15. Texte courant : 150 %, approche normale. Légendes : 140 %. Navigation et logotype textuel : Oswald 500.</p></section>
    <section id="imagery"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>06</span><span>Photographie et textures</span></h2>
      <p>La géométrie rencontre la matière. Le symbole reste constant tandis que les images évoluent. Deux traitements structurent le système : la photographie immersive avec un symbole uni, et la photographie contenue dans le symbole sur un fond de couleur.</p>
      <style>{`
        .brandGuide .brandGuide__imageryGrid { display: grid; grid-auto-flow: column; grid-auto-columns: 82%; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; margin-top: 24px; padding-bottom: 12px; }
        .brandGuide .brandGuide__imageryGrid figure { margin: 0; min-width: 0; scroll-snap-align: start; }
        .brandGuide .brandGuide__imageryGrid img { display: block; width: 100%; height: auto; }
        @media (min-width: 768px) { .brandGuide .brandGuide__imageryGrid { grid-auto-flow: row; grid-auto-columns: auto; grid-template-columns: repeat(6,minmax(0,1fr)); gap: 24px; overflow: visible; } .brandGuide .brandGuide__imageryGrid figure { grid-column: span 2; } .brandGuide .brandGuide__imageryGrid figure:nth-child(-n+2) { grid-column: span 3; } }
      `}</style>
      <div className="brandGuide__imageryGrid" tabIndex={0} role="region" aria-label="Compositions photographiques">
        {[
          ["Paper_Brandmark", "Matière / Contenu"],
          ["Sunset_Background", "Lumière / Immersif"],
          ["Mineral_Brandmark", "Minéral / Contenu"],
          ["Botanical_Background", "Vivant / Immersif"],
          ["Silhouettes_Background", "Présence / Immersif"]
        ].map(([asset, label]) => <figure key={asset}>
          <img src={`/assets/photos/brand/Web/CHOWSTUDIO_Visual_${asset}.jpg`} alt={`CHOW Studio imagery study: ${label}`} loading="lazy" width={800} height={800} />
          <figcaption style={{ marginTop: "12px" }}>{label}</figcaption>
        </figure>)}
      </div>
      <p style={{ marginTop: "24px" }}>Conserver les proportions et le placement du symbole. Choisir l’orange, le charbon ou l’ivoire selon le contraste photographique. Les couleurs des images ne font pas partie de la palette signature.</p>
    </section>
    <section id="applications"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>07</span><span>Applications</span></h2><h3 style={{ marginBottom: "24px" }}>Papeterie</h3>
      <figure style={{ margin: 0 }}><img src="/assets/photos/brand/chow-studio_cdv.jpg" alt="CHOW Studio Signature business cards, orange recto and charcoal verso" loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} /><figcaption style={{ marginTop: "12px" }}>Cartes de visite signature / Orange et charbon</figcaption></figure>
      <p>Papeterie mate et tactile. Le papier, les couleurs imprimées et les finitions restent soumis à validation sur épreuve.</p>
    </section>
    <section id="rhythm"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>08</span><span>Système graphique</span></h2><div className="brandGuide__rhythm">{[8,16,32,64,96,128].map((n,i) => <div key={n}><span>{n}px</span><i data-space={i}/></div>)}</div><p>Grille : 4 colonnes sur mobile, 8 sur tablette, 12 sur ordinateur. Gouttières : 16 à 64 px. Animation : décalage 60 ms, survol 180 ms, interface 360 ms, apparition 640 ms.</p></section>
    <section id="rules"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>09</span><span>Règles d’utilisation</span></h2><p>Privilégier les grandes typographies, les filets fins, les images à angles droits, la lumière naturelle et le grain subtil. Éviter les flèches décoratives, les polices supplémentaires, les dégradés et les conteneurs superflus. Les logotypes vectoriels existent en orange, charbon, ivoire, noir et blanc.</p></section>

    </div>
    <nav className="bookBar" aria-label="Navigation de la charte">
      <a href="/" aria-label="Quitter la charte">×</a>
      <button type="button" disabled={chapter===0} onClick={()=>goTo(chapter-1)} aria-label="Chapitre précédent">←</button>
      <select aria-label="Choisir un chapitre" value={chapter} onChange={e=>goTo(Number(e.target.value))}>{labels.map((label,i)=><option key={label} value={i}>{String(i).padStart(2,"0")} · {label}</option>)}</select>
      <span aria-live="polite">{String(chapter).padStart(2,"0")} / 09</span>
      <button type="button" disabled={chapter===chapters.length-1} onClick={()=>goTo(chapter+1)} aria-label="Chapitre suivant">→</button>
    </nav>
  </article>;
}
