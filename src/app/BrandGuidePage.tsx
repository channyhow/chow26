import { useState } from "react";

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
  return <article className="brandGuide" lang="fr">
    <style>{` .brandGuide .brandGuide__nav { display: flex; flex-wrap: nowrap; overflow-x: auto; gap: 24px; padding-block: 12px; } .brandGuide .brandGuide__nav a { flex-shrink: 0; white-space: nowrap; } .brandGuide section { scroll-margin-top: 100px; } @media (max-width: 600px) { .brandGuide section > h2 { gap: 12px !important; } } `}</style>
    <header className="brandGuide__hero"><p>Charte de marque · Version 1.0 · Décembre 2026</p><h1 style={{ marginBlock: "24px" }}><img src="/assets/photos/brand/CHOWSTUDIO_Logo_Horizontal_Charcoal.svg" alt="CHOW STUDIO" style={{ display: "block", width: "min(100%, 680px)", height: "auto" }} /></h1><p>Identité visuelle | Design web</p></header>
    <nav aria-label="Sommaire de la charte" className="brandGuide__nav">{[["strategy","Stratégie"],["direction","Direction artistique"],["logotypes","Logotypes"],["palette","Couleurs"],["typography","Typographie"],["imagery","Photographie"],["applications","Applications"],["rhythm","Système graphique"],["rules","Règles"]].map(([id,label]) => <a key={id} href={"#" + id}>{label}</a>)}</nav>
    <section id="strategy"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>01</span><span>Stratégie de marque</span></h2>
      <p>Fondements de la marque</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "32px", marginTop: "32px" }}>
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
    <section id="direction"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>02</span><span>Direction artistique</span></h2><h3 style={{ marginBottom: "16px" }}>Structure et instinct</h3><p>Editorial, assertive, contemporary and warm. Précision with character: a balance between geometric discipline and organic expression, digital clarity and tangible materiality.</p><p>L’échelle, la typographie et la composition constituent la signature. Privilégier l’asymétrie, les espaces généreux et les images tactiles, tout en préservant la singularité de chaque client.</p><h3 style={{ marginTop: "32px", marginBottom: "12px" }}>Territoires photographiques</h3><p>Matière, lumière, vivant, fluidité et présence humaine. Explorer les surfaces tactiles, les formes naturelles, les reflets et les silhouettes à travers des cadrages rapprochés, des ombres profondes et un grain subtil.</p></section>
    <section id="logotypes"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>03</span><span>Logotypes et symboles</span></h2>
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
            <div className="brandGuide__markSurface" style={{ aspectRatio: "16 / 9", height: "auto", minHeight: 0, padding: "24px", boxSizing: "border-box", display: "grid", placeItems: "center" }}>
              <img style={{ width: "38%", maxWidth: "180px", height: "auto", maxHeight: "100px", objectFit: "contain" }} src={`/assets/photos/brand/CHOWSTUDIO_${asset}_Ivory.svg`} alt={`CHOW Studio ${label}`} />
            </div>
            <figcaption style={{ marginTop: "12px" }}>{label} / Ivoire sur charbon</figcaption>
          </figure>)}
        </div>
      </div>)}
      <p>Le symbole découle de la ligature H/T du logotype empilé. Préserver ses proportions. Réserver les formes géométriques aux usages fonctionnels et les formes texturées aux compositions expressives.</p></section>
    <section id="palette"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>04</span><span>Palette</span></h2><h3 style={{ marginBottom: "24px" }}>Couleurs signature</h3><div className="brandGuide__palette brandGuide__palette--primary">{[2,0,6].map(index => <Swatch key={colors[index]} name={colors[index]} index={index} />)}</div><p>L’orange brûlé, le charbon et l’ivoire définissent la signature du studio sur ses supports imprimés et numériques.</p><h3 style={{ marginTop: "32px", marginBottom: "24px" }}>Neutres fonctionnels</h3><div className="brandGuide__palette brandGuide__palette--secondary">{[1,3,4,5].map(index => <Swatch key={colors[index]} name={colors[index]} index={index} />)}</div><p>La craie sert de fond numérique, le sable de surface éditoriale, la pierre aux informations secondaires et la brume aux séparateurs.</p></section>
    <section id="typography"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>05</span><span>Typographie</span></h2><div className="brandGuide__families"><div><h3>OSWALD</h3><p>400 / 500 / 600 / 700</p></div><div><p className="brandGuide__plex">IBM Plex Sans</p><p>400 / 500 / 600 / 700</p></div></div><div className="brandGuide__samples">{sizes.map(([label,role,size]) => <div key={role}><small>{label} / {size}</small><p data-type={role}>{role === "body" || role === "caption" ? "Une identité claire et cohérente." : "CHOW STUDIO"}</p></div>)}</div><p>Titres : interligne 115 %, approche Adobe −10. Navigation : 120 %, +15. Actions : 115 %, +15. Texte courant : 150 %, approche normale. Légendes : 140 %. Navigation et logotype textuel : Oswald 500.</p></section>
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
    <section id="rules"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>09</span><span>Règles d’utilisation</span></h2><p>Privilégier les grandes typographies, les filets fins, les images à angles droits, la lumière naturelle et le grain subtil. Éviter les flèches décoratives, les polices supplémentaires, les dégradés et les conteneurs superflus. Les logotypes vectoriels existent en orange, charbon, ivoire, noir et blanc.</p><p><a href="https://app.notion.com/p/425c5c41a01181308fd3c42f1074be86?pvs=204">Charte complète dans Notion</a></p></section>
  </article>;
}
