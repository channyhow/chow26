import { useState } from "react";

const colors = ["Charcoal", "Chalk", "Burnt orange", "Sand", "Stone", "Mist", "Warm ivory"];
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
  }} onClick={async () => { try { await navigator.clipboard.writeText(hex); setStatus("Copied"); } catch { setStatus("Copy unavailable"); } }}>
    <strong>{name}</strong><span>{hex}</span><small aria-live="polite">{status || "Copy HEX"}</small>
  </button>;
}
export function BrandGuidePage() {
  return <article className="brandGuide">
    <header className="brandGuide__hero"><p>Visual identity / Version 1.0</p><h1>CHOW STUDIO</h1><p>Identité visuelle | Design web</p></header>
    <nav aria-label="Brand guide sections" className="brandGuide__nav">{["Direction", "Logotypes", "Palette", "Typography", "Rhythm", "Imagery", "Applications", "Rules"].map((s) => <a key={s} href={"#" + s.toLowerCase()}>{s}</a>)}</nav>
    <section id="direction"><h2>01 / Direction</h2><p>Editorial, assertive, contemporary and warm. Scale, typography and composition are the signature. Use asymmetry, generous negative space and tactile imagery; preserve each client's own identity.</p></section>
    <section id="logotypes"><h2>02 / Logotypes &amp; Brandmarks</h2>
      {[
        { heading: "Logotypes", marks: [
          { asset: "Logo_Horizontal", label: "Horizontal logotype" },
          { asset: "Logo_Stacked", label: "Stacked logotype" }
        ] },
        { heading: "Brandmarks", marks: [
          { asset: "Brandmark_Horizontal", label: "Horizontal geometric brandmark" },
          { asset: "Brandmark_Vertical", label: "Vertical geometric brandmark" },
          { asset: "Brandmark_Horizontal_Textured", label: "Horizontal textured brandmark" }
        ] }
      ].map(({ heading, marks }) => <div key={heading} style={{ marginBlock: "32px 48px" }}>
        <h3 style={{ marginBottom: "24px" }}>{heading}</h3>
        <div className="brandGuide__marks" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "24px" }}>
          {marks.map(({ asset, label }) => <figure key={asset} style={{ margin: 0, minWidth: 0 }}>
            <div className="brandGuide__markSurface" style={{ aspectRatio: "16 / 9", height: "auto", minHeight: 0, padding: "24px", boxSizing: "border-box", display: "grid", placeItems: "center" }}>
              <img style={{ width: "38%", maxWidth: "180px", height: "auto", maxHeight: "100px", objectFit: "contain" }} src={`/assets/photos/brand/CHOWSTUDIO_${asset}_Ivory.svg`} alt={`CHOW Studio ${label}`} />
            </div>
            <figcaption style={{ marginTop: "12px" }}>{label} / Ivory on charcoal</figcaption>
          </figure>)}
        </div>
      </div>)}
      <p>The brandmark derives from the custom H/T ligature in the stacked wordmark. Preserve its proportions. Use geometric marks for functional digital applications and textured marks for expressive compositions.</p></section>
    <section id="palette"><h2>03 / Palette</h2><h3>Primary palette</h3><div className="brandGuide__palette brandGuide__palette--primary">{[2,0,6].map(index => <Swatch key={colors[index]} name={colors[index]} index={index} />)}</div><p>Burnt orange, charcoal and warm ivory define the studio identity across stationery, social media and communication.</p><h3>Secondary palette</h3><div className="brandGuide__palette brandGuide__palette--secondary">{[1,3,4,5].map(index => <Swatch key={colors[index]} name={colors[index]} index={index} />)}</div><p>Chalk is the primary digital background, sand supports editorial surfaces, stone is for secondary information and mist for borders and separators.</p></section>
    <section id="typography"><h2>04 / Typography</h2><div className="brandGuide__families"><div><h3>OSWALD</h3><p>400 / 500 / 600 / 700</p></div><div><p className="brandGuide__plex">IBM Plex Sans</p><p>400 / 500 / 600 / 700</p></div></div><div className="brandGuide__samples">{sizes.map(([label,role,size]) => <div key={role}><small>{label} / {size}</small><p data-type={role}>{role === "body" || role === "caption" ? "Une identité claire et cohérente." : "CHOW STUDIO"}</p></div>)}</div><p>Headings: 115% leading, −10 Adobe tracking. Navigation: 120%, +15. Actions: 115%, +15. Body: 150%, normal tracking. Caption: 140%. Header wordmark and navigation share Oswald 500.</p></section>
    <section id="rhythm"><h2>05 / Rhythm</h2><div className="brandGuide__rhythm">{[8,16,32,64,96,128].map((n,i) => <div key={n}><span>{n}px</span><i data-space={i}/></div>)}</div><p>Grid: 4 mobile / 8 tablet / 12 desktop. Gutters 16–64px. Motion: 60ms stagger, 180ms hover, 360ms interface, 640ms reveal.</p></section>
    <section id="imagery"><h2>06 / Imagery &amp; Texture</h2>
      <p>Geometric forms meet tactile surfaces. Grain and irregular edges introduce materiality without altering the underlying structure of the brandmark.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "24px", marginTop: "24px" }}>
        {["CHARCOAL", "ORANGE"].map(color => <figure key={color} style={{ margin: 0, minWidth: 0 }}>
          <img src={`/assets/photos/brand/chow-studio_visuals_CHOWSTUDIO_${color}.jpg`} alt={`CHOW Studio textured brand composition in ${color.toLowerCase()}`} loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} />
          <figcaption style={{ marginTop: "12px" }}>Texture study / {color === "CHARCOAL" ? "Charcoal" : "Orange"}</figcaption>
        </figure>)}
      </div>
    </section>
    <section id="applications"><h2>07 / Applications</h2><h3 style={{ marginBottom: "24px" }}>Stationery</h3>
      <figure style={{ margin: 0 }}><img src="/assets/photos/brand/chow-studio_cdv.jpg" alt="CHOW Studio Signature business cards, orange recto and charcoal verso" loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} /><figcaption style={{ marginTop: "12px" }}>Signature business cards / Orange and charcoal</figcaption></figure>
      <p>Matte, tactile stationery. Final paper, print colours and finishing remain subject to printer proofing.</p>
    </section>
    <section id="rules"><h2>08 / Rules</h2><p>Use oversized typography, fine rules, square-edged imagery, natural light and subtle grain. Avoid decorative arrows, extra fonts, gradients and unnecessary containers. Master vector logotypes are available in five colours: orange, charcoal, ivory, black and white.</p><p><a href="https://app.notion.com/p/425c5c41a01181308fd3c42f1074be86?pvs=204">Full guidelines in Notion</a></p></section>
  </article>;
}
