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
    <header className="brandGuide__hero"><p>Visual identity / Version 1.0</p><h1 style={{ marginBlock: "24px" }}><img src="/assets/photos/brand/CHOWSTUDIO_Logo_Horizontal_Charcoal.svg" alt="CHOW STUDIO" style={{ display: "block", width: "min(100%, 680px)", height: "auto" }} /></h1><p>Identité visuelle | Design web</p></header>
    <nav aria-label="Brand guide sections" className="brandGuide__nav">{["Strategy", "Direction", "Logotypes", "Palette", "Typography", "Imagery", "Applications", "Rhythm", "Rules"].map((s) => <a key={s} href={"#" + s.toLowerCase()}>{s}</a>)}</nav>
    <section id="strategy"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>01</span><span>Brand strategy</span></h2>
      <p>Strategic foundations / Working framework</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "32px", marginTop: "32px" }}>
      {[
        ["Positioning", "An independent creative studio working at the intersection of visual identity, web design and front-end development. An artistic and editorial approach supported by technical discipline.", "Création de sites internet, identité visuelle et communication digitale."],
        ["Vision", "A digital and visual landscape where independent businesses can express their own character through thoughtful, distinctive and coherent design.", ""],
        ["Mission", "Translate the character and needs of each business into a visual identity and digital presence that feel authentic, work effectively and remain coherent across touchpoints.", ""],
        ["Audience", "Independent businesses, small companies, entrepreneurs and creative projects seeking a personalised visual and digital presence, particularly in France and La Réunion.", ""],
        ["Differentiation", "Art direction and custom front-end development within one independent practice. Creative expression and technical execution inform each other, rather than being treated as separate disciplines.", ""]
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
      <h3 style={{ marginTop: "48px", marginBottom: "24px" }}>Core values</h3>
      <div className="brandGuide__strategyGrid">
        {[
          ["Intention", "Every design decision has a purpose."],
          ["Authenticity", "Reveal the character of each project rather than impose a studio aesthetic."],
          ["Precision", "Care for composition, typography, detail and technical execution."],
          ["Curiosity", "Explore materials, culture, forms and unfamiliar perspectives."],
          ["Independence", "Maintain a distinct creative point of view and freedom of approach."],
          ["Simplicity", "Remove what does not serve the idea, without removing its character."]
        ].map(([label, description]) => <div key={label}><h4>{label}</h4>{label === "Simplicity" && <small style={{ display: "block", marginBottom: "8px" }}>Working principle</small>}<p>{description}</p></div>)}
      </div>
      <h3 style={{ marginTop: "48px", marginBottom: "24px" }}>Brand personality</h3>
      <div className="brandGuide__strategyGrid">
        {["Structured / Organic", "Technical / Artistic", "Bold / Understated", "Digital / Tactile", "Controlled / Spontaneous", "Contemporary / Timeless"].map(pair => <div key={pair}><h4 style={{ marginBottom: 0 }}>{pair}</h4></div>)}
      </div>
      <h3 style={{ marginTop: "48px", marginBottom: "12px" }}>Voice</h3><p>Clear, direct, considered and approachable. Communicate outcomes in accessible language rather than technical jargon. Avoid exaggerated promises and generic agency language.</p>
    </section>
    <section id="direction"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>02</span><span>Creative direction</span></h2><h3 style={{ marginBottom: "16px" }}>Structure and instinct</h3><p>Editorial, assertive, contemporary and warm. Precision with character: a balance between geometric discipline and organic expression, digital clarity and tangible materiality.</p><p>Scale, typography and composition are the signature. Use asymmetry, generous negative space and tactile imagery; preserve each client's own identity.</p><h3 style={{ marginTop: "32px", marginBottom: "12px" }}>Imagery territories</h3><p>Matter, light, life, fluidity and human presence. Explore tactile surfaces, natural forms, reflections, silhouettes and atmospheric light through close crops, rich shadows and subtle grain. These territories remain open to exploration.</p></section>
    <section id="logotypes"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>03</span><span>Logotypes &amp; Brandmarks</span></h2>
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
    <section id="palette"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>04</span><span>Palette</span></h2><h3 style={{ marginBottom: "24px" }}>Primary palette</h3><div className="brandGuide__palette brandGuide__palette--primary">{[2,0,6].map(index => <Swatch key={colors[index]} name={colors[index]} index={index} />)}</div><p>Burnt orange, charcoal and warm ivory define the studio identity across stationery, social media and communication.</p><h3 style={{ marginTop: "32px", marginBottom: "24px" }}>Secondary palette</h3><div className="brandGuide__palette brandGuide__palette--secondary">{[1,3,4,5].map(index => <Swatch key={colors[index]} name={colors[index]} index={index} />)}</div><p>Chalk is the primary digital background, sand supports editorial surfaces, stone is for secondary information and mist for borders and separators.</p></section>
    <section id="typography"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>05</span><span>Typography</span></h2><div className="brandGuide__families"><div><h3>OSWALD</h3><p>400 / 500 / 600 / 700</p></div><div><p className="brandGuide__plex">IBM Plex Sans</p><p>400 / 500 / 600 / 700</p></div></div><div className="brandGuide__samples">{sizes.map(([label,role,size]) => <div key={role}><small>{label} / {size}</small><p data-type={role}>{role === "body" || role === "caption" ? "Une identité claire et cohérente." : "CHOW STUDIO"}</p></div>)}</div><p>Headings: 115% leading, −10 Adobe tracking. Navigation: 120%, +15. Actions: 115%, +15. Body: 150%, normal tracking. Caption: 140%. Header wordmark and navigation share Oswald 500.</p></section>
    <section id="imagery"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>06</span><span>Imagery &amp; Texture</span></h2>
      <p>Geometric forms meet tactile surfaces. The brandmark remains constant while the imagery changes. Two treatments define the system: immersive photography with a solid mark, and photography contained within the mark on a solid brand colour.</p>
      <style>{`
        .brandGuide .brandGuide__imageryGrid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 24px; margin-top: 32px; }
        .brandGuide .brandGuide__imageryGrid figure { grid-column: span 2; margin: 0; min-width: 0; }
        .brandGuide .brandGuide__imageryGrid figure:nth-child(-n+2) { grid-column: span 3; }
        .brandGuide .brandGuide__imageryGrid img { display: block; width: 100%; height: auto; }
        @media (max-width: 600px) { .brandGuide .brandGuide__imageryGrid { grid-template-columns: minmax(0, 1fr); } .brandGuide .brandGuide__imageryGrid figure, .brandGuide .brandGuide__imageryGrid figure:nth-child(-n+2) { grid-column: 1; } }
      `}</style>
      <div className="brandGuide__imageryGrid">
        {[
          ["Paper_Brandmark", "Matter / Contained"],
          ["Sunset_Background", "Light / Immersive"],
          ["Mineral_Brandmark", "Mineral / Contained"],
          ["Botanical_Background", "Life / Immersive"],
          ["Silhouettes_Background", "Presence / Immersive"]
        ].map(([asset, label]) => <figure key={asset}>
          <img src={`/assets/photos/brand/Web/CHOWSTUDIO_Visual_${asset}.jpg`} alt={`CHOW Studio imagery study: ${label}`} loading="lazy" width={800} height={800} />
          <figcaption style={{ marginTop: "12px" }}>{label}</figcaption>
        </figure>)}
      </div>
      <p style={{ marginTop: "24px" }}>Keep the mark consistent in proportion and placement. Select orange, charcoal or ivory according to photographic contrast. Colours introduced by photography do not extend the core brand palette.</p>
    </section>
    <section id="applications"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>07</span><span>Applications</span></h2><h3 style={{ marginBottom: "24px" }}>Stationery</h3>
      <figure style={{ margin: 0 }}><img src="/assets/photos/brand/chow-studio_cdv.jpg" alt="CHOW Studio Signature business cards, orange recto and charcoal verso" loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} /><figcaption style={{ marginTop: "12px" }}>Signature business cards / Orange and charcoal</figcaption></figure>
      <p>Matte, tactile stationery. Final paper, print colours and finishing remain subject to printer proofing.</p>
    </section>
    <section id="rhythm"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>08</span><span>Rhythm</span></h2><div className="brandGuide__rhythm">{[8,16,32,64,96,128].map((n,i) => <div key={n}><span>{n}px</span><i data-space={i}/></div>)}</div><p>Grid: 4 mobile / 8 tablet / 12 desktop. Gutters 16–64px. Motion: 60ms stagger, 180ms hover, 360ms interface, 640ms reveal.</p></section>
    <section id="rules"><h2 style={{ display: "flex", alignItems: "baseline", gap: "24px" }}><span style={{ fontVariantNumeric: "tabular-nums" }}>09</span><span>Rules</span></h2><p>Use oversized typography, fine rules, square-edged imagery, natural light and subtle grain. Avoid decorative arrows, extra fonts, gradients and unnecessary containers. Master vector logotypes are available in five colours: orange, charcoal, ivory, black and white.</p><p><a href="https://app.notion.com/p/425c5c41a01181308fd3c42f1074be86?pvs=204">Full guidelines in Notion</a></p></section>
  </article>;
}
