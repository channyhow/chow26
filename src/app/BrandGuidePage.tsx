import { useState, useLayoutEffect } from "react";
import { SmoothScroll } from "./SmoothScroll";
import { useEffect, useRef } from "react";
import type { VideoMediaItem } from "@/types/media";

const brandMotion: VideoMediaItem[] = [
  { id: "logotype-motion", type: "video", src: "/assets/videos/CHOWSTUDIO_Logotype_Motion_Web.mp4", poster: "/assets/photos/brand/Textured_Visuals/CHOWSTUDIO_Visual_Paper_Background_2.jpg", alt: "Logotype CHOW STUDIO en mouvement", ratio: "square" },
  { id: "brandmark-motion", type: "video", src: "/assets/videos/CHOWSTUDIO_Brandmard_Motion_Web.mp4", poster: "/assets/photos/brand/Textured_Visuals/CHOWSTUDIO_Visual_Mineral_Brandmark.jpg", alt: "Symbole CHOW STUDIO en mouvement", ratio: "square" },
];

function BookMotion({ item }: { item: VideoMediaItem }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => undefined);
      else video.pause();
    }, { threshold: 0.15 });
    observer.observe(video);
    return () => { observer.disconnect(); video.pause(); };
  }, []);
  return <video ref={ref} className="bookMotionAsset" src={item.src} poster={item.poster} aria-label={item.alt} muted playsInline loop preload="none" />;
}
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
  const chapters = ["cover","strategy","direction","logotypes","palette","typography","imagery","applications","rhythm","rules","contact"];
  const labels = ["Couverture","Identité et intentions","Direction artistique","Logotypes","Couleurs","Typographies","Photographie","Applications","Système graphique","Règles","Contact"];
  const [chapter,setChapter] = useState(0);
  useLayoutEffect(() => {
    window.scrollTo({top:0,left:0,behavior:"instant"});
  },[chapter]);
  const goTo = (n:number) => setChapter(Math.max(0,Math.min(chapters.length-1,n)));
  const [ink,setInk] = useState("Orange");
  const [sample,setSample] = useState("Structure et instinct.");
  const [size,setSize] = useState(56);
  const [weight,setWeight] = useState(500);
  const [guides,setGuides] = useState(false);
  const [family,setFamily] = useState("Oswald");
  return <article className="editorialBook" lang="fr" data-chapter={chapters[chapter]}>
    
    
    
    
    
    
    
    
    
    <SmoothScroll key={chapter} />
    <style>{`
.editorialBook { --ink:#EFE8D7; --paper:#222224; --gutter:clamp(16px,2.4vw,48px); background:var(--paper); color:var(--ink); min-height:100dvh; font:400 16px/1.5 "IBM Plex Sans",sans-serif; width:100%; max-width:none; }
.editorialBook *, .editorialBook *::before,.editorialBook *::after {box-sizing:border-box}
.editorialBook h2,.editorialBook h3,.editorialBook h4,.editorialBook p {font:inherit;color:inherit;text-transform:none;margin:0;letter-spacing:normal}
.editorialBook p + p {margin-top:16px}
.editorialBook a {color:inherit}
.editorialBook section {padding:clamp(32px,5vw,80px) var(--gutter) 110px;min-height:100dvh;max-width:none;margin:0;display:grid;grid-template-columns:minmax(0,1fr);align-content:start;gap:24px}
.editorialBook section > h2 {display:flex;gap:12px;font-size:18px;font-weight:500;align-items:baseline}
.editorialBook section > p {max-width:70ch}
.editorialBook .bookCover {background:#222224;color:#EFE8D7;min-height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;padding:24px 24px 100px}
.editorialBook .bookCover h1 {width:min(64vw,420px);margin:0}
.editorialBook .bookCover img {width:100%;display:block}
.editorialBook .bookCover p {font-family:Oswald,sans-serif;color:#EFE8D7;opacity:1;filter:none;text-transform:uppercase;font-weight:500}
.editorialBook .bookStrategy,.editorialBook .brandGuide__strategyGrid {display:grid;gap:0}
.editorialBook .bookStrategy > div,.editorialBook .brandGuide__strategyGrid > div {display:grid;grid-template-columns:minmax(100px,1fr) minmax(0,3fr);gap:12px 20px;border-top:1px solid #efe8d766;padding:20px 0!important;min-width:0}
.editorialBook .bookStrategy > div > p,.editorialBook .brandGuide__strategyGrid > div > p {grid-column:2;margin:0}
.editorialBook .bookStrategy h3,.editorialBook .brandGuide__strategyGrid h4 {margin:0!important;font-weight:400}
.editorialBook .brandGuide__strategyGrid small {grid-column:1}
.editorialBook .bookStatement {background:#D2573B;color:#222224;padding:clamp(24px,5vw,80px);display:flex;align-items:center;min-height:240px}
.editorialBook .bookStatement h3 {font:600 clamp(48px,8vw,130px)/1.02 Oswald,sans-serif;text-transform:uppercase;max-width:12ch}
.editorialBook .bookDirectionCopy,.editorialBook .bookDirectionTerritories {max-width:65ch}
.editorialBook .bookDirectionTerritories h3 {margin-bottom:12px}
.editorialBook .bookControls {display:flex;flex-wrap:wrap;gap:16px;align-items:center}
.editorialBook .bookControls label {display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.editorialBook input,.editorialBook select,.editorialBook button {font:inherit;color:inherit;background:transparent;border:1px solid currentColor;padding:8px;max-width:100%}
.editorialBook option {background:#222224;color:#EFE8D7}
.editorialBook .bookDownload {display:block;font-size:13px;margin-top:4px}
.editorialBook figcaption {font-size:13px}
.editorialBook .brandGuide__palette {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.editorialBook .brandGuide__swatch {min-height:140px;display:flex;flex-direction:column;justify-content:end;align-items:start;border:0;text-align:left;padding:16px}
.editorialBook .brandGuide__swatch[data-swatch="0"]{background:#222224;color:#EFE8D7;outline:1px solid #efe8d766;outline-offset:-1px}
.editorialBook .brandGuide__swatch[data-swatch="1"]{background:#F6F5F3;color:#222224}
.editorialBook .brandGuide__swatch[data-swatch="2"]{background:#D2573B;color:#222224}
.editorialBook .brandGuide__swatch[data-swatch="3"]{background:#E9D9CE;color:#222224}
.editorialBook .brandGuide__swatch[data-swatch="4"]{background:#6E6E69;color:white}
.editorialBook .brandGuide__swatch[data-swatch="5"]{background:#D7D7D2;color:#222224}
.editorialBook .brandGuide__swatch[data-swatch="6"]{background:#EFE8D7;color:#222224}
.editorialBook .bookSample {padding:32px;background:#EFE8D7;color:#222224;min-height:200px;overflow-wrap:anywhere;line-height:1.2}
.editorialBook .bookSample--guides {background-image:repeating-linear-gradient(transparent 0,transparent calc(1.2em - 1px),#22222444 calc(1.2em - 1px),#22222444 1.2em)}
.editorialBook .brandGuide__families,.editorialBook .brandGuide__samples {display:grid;gap:20px}
.editorialBook .brandGuide__families h3 {font:500 clamp(40px,7vw,100px)/1 Oswald,sans-serif}
.editorialBook .brandGuide__plex {font-size:clamp(32px,5vw,72px)}
.editorialBook .brandGuide__samples > div {border-top:1px solid #efe8d766;padding:16px 0}
.editorialBook [data-type] {font-family:Oswald,sans-serif;font-size:clamp(24px,5vw,72px);line-height:1.15;overflow-wrap:anywhere}
.editorialBook [data-type="body"],.editorialBook [data-type="caption"] {font:inherit}
.editorialBook .brandGuide__imageryGrid {display:grid;gap:16px;grid-template-columns:minmax(0,1fr)}
.editorialBook figure {margin:0;min-width:0}
.editorialBook .brandGuide__imageryGrid img {display:block;width:100%;height:auto}
.editorialBook .brandGuide__rhythm {display:grid;gap:12px}
.editorialBook .brandGuide__rhythm i {display:block;background:#D2573B;height:16px}
${[8,16,32,64,96,128].map((n,i)=>'.editorialBook [data-space="'+i+'"]{width:'+n+'px}').join("")}
.editorialBook .bookBar {position:fixed;z-index:20;bottom:calc(16px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:0;padding:6px 8px;background:#39393B;color:#EFE8D7;border:1px solid #ffffff20;border-radius:36px;width:max-content;max-width:calc(100% - 24px);box-sizing:border-box;font-size:15px;box-shadow:0 4px 20px #0003}
.editorialBook .bookBar .bookBarExit {border-right:1px solid #ffffff26;border-radius:0;margin-right:4px}
.editorialBook .bookBar .bookBarChapter {display:flex;flex-direction:column;justify-content:center;min-width:0;width:clamp(110px,36vw,220px);gap:2px;align-items:center;text-align:center}
.editorialBook .bookBar .bookBarProgress {font-family:"IBM Plex Sans",sans-serif;font-size:10px;line-height:1.2;opacity:.72;font-variant-numeric:tabular-nums;padding:0}
.editorialBook .bookBar svg {width:24px;height:24px;display:block;flex-shrink:0}
.editorialBook .bookBar :is(button,a,select):focus-visible {outline:2px solid #D85234;outline-offset:-2px}
.editorialBook .bookBar :is(button,a):not(:disabled):hover {color:#D85234;background:#ffffff0b}
.editorialBook .bookBar select option {background:#39393B;color:#EFE8D7}
.editorialBook .bookBar button,.editorialBook .bookBar a {display:grid;place-items:center;flex:0 0 44px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:inherit;text-decoration:none;cursor:pointer}
.editorialBook .bookBar button:disabled {cursor:default}
.editorialBook .bookBar select {min-width:0;width:100%;height:24px;padding:0 4px;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;text-align:center;text-align-last:center}
.editorialBook .bookBar span {white-space:nowrap}
.editorialBook .bookBar button:disabled {opacity:.35}
@media(min-width:768px){
.editorialBook section {grid-template-columns:repeat(12,minmax(0,1fr));gap:24px 16px}
.editorialBook section > * {grid-column:1/-1}
.editorialBook #strategy > h2 {grid-column:1/7;grid-row:1}
.editorialBook #strategy > .bookStrategy {grid-column:7/-1;grid-row:1}
.editorialBook #strategy > h3 {grid-column:1/7;margin:24px 0 0!important}
.editorialBook #strategy > .brandGuide__strategyGrid,.editorialBook #strategy > p {grid-column:7/-1}
.editorialBook #strategy > h3 + * {margin-top:0; }
.editorialBook #direction .bookStatement {grid-column:1/8}
.editorialBook #direction .bookDirectionCopy {grid-column:9/-1;align-self:end}
.editorialBook #direction .bookDirectionTerritories {grid-column:9/-1}
.editorialBook #imagery > p:first-of-type {grid-column:7/-1;grid-row:1}
.editorialBook #imagery > h2 {grid-column:1/7;grid-row:1}
.editorialBook .brandGuide__imageryGrid {grid-template-columns:repeat(12,minmax(0,1fr));align-items:start}
.editorialBook .brandGuide__imageryGrid figure {grid-column:span 4}
.editorialBook .brandGuide__imageryGrid figure:first-child {grid-column:span 7}
.editorialBook .brandGuide__imageryGrid figure:nth-child(2) {grid-column:span 5}
.editorialBook #applications figure {grid-column:1/9}
.editorialBook #applications > p {grid-column:9/-1;align-self:start;margin:0}
.editorialBook .brandGuide__palette--primary {grid-template-columns:repeat(3,minmax(0,1fr))}
.editorialBook .brandGuide__palette--secondary {grid-template-columns:repeat(4,minmax(0,1fr))}
.editorialBook .brandGuide__families {grid-template-columns:1fr 1fr}
}
@media(max-width:480px){.editorialBook .bookStrategy > div,.editorialBook .brandGuide__strategyGrid > div{grid-template-columns:1fr}.editorialBook .bookStrategy > div > p,.editorialBook .brandGuide__strategyGrid > div > p{grid-column:1}}

.editorialBook {--rule:color-mix(in srgb,currentColor 30%,transparent);--gutter:clamp(20px,3vw,64px)}
.editorialBook[data-chapter="strategy"],.editorialBook[data-chapter="palette"],.editorialBook[data-chapter="rules"]{--paper:#EFE8D7;--ink:#222224}
.editorialBook section {padding-top:clamp(24px,3vw,56px);gap:clamp(20px,3vw,40px);max-width:1800px;margin-inline:auto}
.editorialBook section > h2 {grid-column:1/-1!important;grid-row:auto!important;border-block:1px solid var(--rule);padding:12px 0;font:500 clamp(30px,5vw,76px)/1.1 Oswald,sans-serif;text-transform:uppercase;gap:clamp(12px,2vw,32px)}
.editorialBook section > h2 span:first-child{opacity:.5}
.editorialBook section > h3 {font-weight:500;margin:0!important}
.editorialBook #strategy > .bookStrategy,.editorialBook #imagery > p:first-of-type {grid-row:auto}
.editorialBook .bookStrategy > div,.editorialBook .brandGuide__strategyGrid > div {border-color:var(--rule)!important}
.editorialBook .brandGuide__palette {grid-template-columns:1fr;gap:0}
.editorialBook .brandGuide__swatch {min-height:84px;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) auto;align-items:center;gap:8px;padding:clamp(12px,2vw,28px)}
.editorialBook .brandGuide__swatch strong{font:500 clamp(20px,3vw,42px)/1.1 Oswald,sans-serif}
.editorialBook .brandGuide__swatch small{font-size:12px}
.editorialBook .brandGuide__families {grid-template-columns:1fr;gap:32px}
.editorialBook .typeSpread{display:grid;grid-template-columns:1fr;gap:24px;align-items:stretch}
.editorialBook .typeGlyph{display:grid;place-items:center;min-height:220px;aspect-ratio:4/3;background:#D2573B;color:#222224;font-size:clamp(100px,20vw,300px);line-height:1;font-weight:500}
.editorialBook .typeSpread--secondary .typeGlyph{background:#EFE8D7}
.editorialBook .typeDetails{display:flex;flex-direction:column;gap:16px;min-width:0}
.editorialBook .typeDetails h3{font:500 24px/1.2 "IBM Plex Sans",sans-serif}
.editorialBook .typeAlphabet{overflow-wrap:anywhere;letter-spacing:.04em}
.editorialBook .typeWeights{margin-top:auto}
.editorialBook .typeWeights > div{display:grid;grid-template-columns:50px 1fr;align-items:baseline;border-top:1px solid var(--rule);padding:8px 0}
.editorialBook .typeWeights span{font-size:clamp(18px,2vw,28px)}
.editorialBook .bookSpecimen h3{margin-bottom:16px}
.editorialBook .bookSpecimen .bookControls{padding:16px 0;border-bottom:1px solid var(--rule);font-size:13px}
.editorialBook .bookSample{min-height:160px;padding:clamp(16px,3vw,48px)}
.editorialBook input[type="range"],.editorialBook input[type="checkbox"]{accent-color:#D2573B}
.editorialBook .brandGuide__samples{gap:0}
.editorialBook .brandGuide__samples > div{display:grid;grid-template-columns:minmax(100px,1fr) minmax(0,3fr);align-items:baseline;gap:16px;border-top:1px solid var(--rule);padding:14px 0}
.editorialBook .brandGuide__samples [data-type]{margin:0;font-weight:500}
.editorialBook .brandGuide__samples [data-type="display-xl"]{font-size:clamp(64px,8vw,128px)}
.editorialBook .brandGuide__samples [data-type="display-lg"]{font-size:clamp(52px,6vw,96px)}
.editorialBook .brandGuide__samples [data-type="heading-xl"]{font-size:clamp(44px,5vw,72px)}
.editorialBook .brandGuide__samples [data-type="heading-lg"]{font-size:clamp(32px,3.5vw,48px)}
.editorialBook .brandGuide__samples [data-type="heading-md"]{font-size:clamp(24px,2.5vw,32px)}
.editorialBook .brandGuide__samples [data-type="heading-sm"]{font-size:clamp(20px,2vw,24px)}
.editorialBook .brandGuide__samples [data-type="nav"],.editorialBook .brandGuide__samples [data-type="action"]{font-size:20px;letter-spacing:.015em}
.editorialBook .brandGuide__samples [data-type="body"]{font:400 clamp(18px,1.5vw,22px)/1.5 "IBM Plex Sans",sans-serif}
.editorialBook .brandGuide__samples [data-type="caption"]{font:400 13px/1.4 "IBM Plex Sans",sans-serif}
@media(min-width:768px){
.editorialBook .typeSpread{grid-template-columns:1fr 1fr;gap:clamp(24px,4vw,64px)}
.editorialBook .typeSpread--secondary .typeGlyph{grid-column:2;grid-row:1}
.editorialBook .typeSpread--secondary .typeDetails{grid-column:1;grid-row:1}
.editorialBook #strategy > .bookStrategy{grid-column:7/-1}
.editorialBook #imagery > p:first-of-type{grid-column:7/-1}
.editorialBook #applications > h3{grid-column:1/-1}
}
@media(max-width:600px){.editorialBook .brandGuide__samples > div{grid-template-columns:1fr;gap:6px}.editorialBook .brandGuide__swatch{grid-template-columns:1fr auto}.editorialBook .brandGuide__swatch small{grid-column:1/-1}}

/* Keep intrinsic specimen sizes inside the editorial grid. */
.editorialBook,.editorialBook .bookViewport,.editorialBook section{min-width:0;max-width:100%}
.editorialBook section > *{min-width:0;max-width:100%}
.editorialBook #typography .brandGuide__families{display:grid;grid-template-columns:minmax(0,1fr);width:100%;min-width:0}
.editorialBook #typography .typeSpread{grid-template-columns:minmax(0,1fr);width:100%;min-width:0;max-width:100%}
.editorialBook #typography .typeGlyph{width:100%;min-width:0;max-width:100%;height:auto;min-height:0;aspect-ratio:4/3;font-size:clamp(88px,15vw,240px)}
.editorialBook #typography .typeDetails{min-width:0;max-width:100%;overflow-wrap:anywhere}
.editorialBook #typography .typeWeights > div{grid-template-columns:50px minmax(0,1fr)}
.editorialBook #typography .bookControls label{min-width:0;max-width:100%}
.editorialBook #typography .bookControls input,.editorialBook #typography .bookControls select{min-width:0;max-width:100%}
@media(min-width:768px){
.editorialBook #typography .typeSpread{grid-template-columns:repeat(2,minmax(0,1fr))}
}

.editorialBook #rules{display:flex;flex-direction:column;box-sizing:border-box}
.editorialBook #rules .bookContact{margin-top:auto;align-self:flex-end;text-align:right;font-style:normal;display:flex;flex-direction:column;gap:4px;padding-top:48px;font-size:14px}
.editorialBook .bookContactLogo{display:block;width:132px;max-width:100%;height:auto;align-self:flex-end;margin-bottom:12px}
.editorialBook .bookContact a{color:inherit;text-decoration:none}
.editorialBook .bookContact a:hover{color:#D85234;text-decoration:none}
.editorialBook .bookMotionPair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.editorialBook .bookMotionPair .media__frame{aspect-ratio:1;overflow:hidden}
.editorialBook .bookStrategyImage .media__frame{aspect-ratio:1;overflow:hidden}
.editorialBook .bookStrategyImage video{display:block;width:100%;height:100%;object-fit:cover}
.editorialBook .bookMotionPair video{width:100%;height:100%;object-fit:cover}
.editorialBook .bookMotionPair figcaption{margin-top:12px}
.editorialBook .bookMotionAsset{display:block;width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;border-radius:0;box-shadow:none;background:none}
.editorialBook :is(.bookStrategyImage,.bookMotionPair figure,.brandGuide__imageryGrid figure,.bookApplications figure) :is(img,video){border-radius:0;box-shadow:none}
.editorialBook :is(.bookStrategyImage,.bookMotionPair figure) .bookMotionAsset{height:auto;aspect-ratio:1/1}

@media(max-width:600px){.editorialBook .bookMotionPair{grid-template-columns:minmax(0,1fr)}}
@media(max-width:767px){.editorialBook #applications > p{grid-column:1/-1}.editorialBook #rules .bookContact{overflow-wrap:anywhere}}
/* Oswald for editorial headings, labels and interface; Plex for descriptive copy. */
.editorialBook h3,.editorialBook h4,.editorialBook .typeDetails h3{font-family:Oswald,sans-serif;font-weight:500;text-transform:uppercase}
.editorialBook .bookStrategy h3,.editorialBook .brandGuide__strategyGrid h4{font-family:Oswald,sans-serif;font-weight:500;font-size:20px;text-transform:uppercase}
.editorialBook #strategy > h3{font-size:24px;text-transform:uppercase}
.editorialBook figcaption,.editorialBook .bookControls label,.editorialBook .bookControls select,.editorialBook .bookBar,.editorialBook .brandGuide__samples small,.editorialBook .brandGuide__swatch span,.editorialBook .brandGuide__swatch small,.editorialBook .brandGuide__strategyGrid small,.editorialBook .typeWeights small,.editorialBook .brandGuide__rhythm span{font-family:Oswald,sans-serif}
.editorialBook .bookControls input:not([type="range"]):not([type="checkbox"]){font-family:"IBM Plex Sans",sans-serif}
 .editorialBook #strategy .bookPersonalityRow{grid-template-columns:minmax(0,1fr);padding:16px 0!important}
.editorialBook #strategy .bookPersonalityRow h4{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:clamp(8px,1.5vw,24px);align-items:baseline;font-size:clamp(16px,1.65vw,26px);line-height:1.2}
.editorialBook .bookPersonalityRow h4 span:nth-child(2){opacity:.45}
.editorialBook .bookPersonalityRow h4 span{min-width:0;overflow-wrap:anywhere}
 .editorialBook .bookUsageGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(24px,5vw,80px)}
.editorialBook .bookUsageGrid h3{font-size:clamp(22px,2.5vw,36px);margin-bottom:20px}
.editorialBook .bookUsageGrid ul{list-style:none;padding:0;margin:0}
.editorialBook .bookUsageGrid li{border-top:1px solid var(--rule);padding:12px 0}
@media(max-width:600px){.editorialBook .bookUsageGrid{grid-template-columns:minmax(0,1fr)}}

.editorialBook .bookRuleExamples{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px 32px}
.editorialBook .bookRuleExample h3{font-size:24px;margin-bottom:12px;border-top:1px solid var(--rule);padding-top:12px}
.editorialBook .bookRulePair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.editorialBook .bookRuleVisual{aspect-ratio:4/3;background:#222224;color:#EFE8D7;display:grid;place-items:center;overflow:hidden;padding:16px;min-width:0}
.editorialBook .bookRuleVisual img{width:45%;height:auto;max-height:80%;object-fit:contain}
.editorialBook .bookRuleVisual[data-kind="color"][data-wrong="true"] img{filter:hue-rotate(135deg)}
.editorialBook .bookRuleVisual[data-kind="shape"][data-wrong="true"] img{transform:scaleX(1.7) scaleY(.65)}
.editorialBook .bookRuleVisual[data-kind="space"][data-wrong="true"]{padding:0;place-items:start}
.editorialBook .bookRuleVisual[data-kind="space"][data-wrong="true"] img{width:75%}
.editorialBook .bookRuleVisual[data-kind="contrast"][data-wrong="true"]{background:#D2573B}
.editorialBook .bookRuleType{display:grid;gap:8px}
.editorialBook .bookRuleType strong{font:500 clamp(18px,2.4vw,36px)/1.1 Oswald,sans-serif;text-transform:uppercase}
.editorialBook .bookRuleType span{font-size:12px}
.editorialBook [data-kind="type"][data-wrong="true"] strong{font-family:Georgia,serif;text-transform:none}
.editorialBook [data-kind="type"][data-wrong="true"] span{font-family:cursive}
.editorialBook .bookRuleLayout{display:grid;place-items:center;width:100%;gap:4px}
.editorialBook [data-kind="layout"][data-wrong="true"] .bookRuleLayout{grid-template-columns:1fr 1fr;gap:0}
.editorialBook [data-kind="layout"][data-wrong="true"] img{width:90%}
.editorialBook [data-kind="layout"][data-wrong="true"] span{font:500 14px Oswald,sans-serif}
.editorialBook .bookRulePair figcaption{display:grid;gap:4px;padding-top:10px}
.editorialBook .bookRulePair figcaption strong{font:500 16px Oswald,sans-serif;text-transform:uppercase}
.editorialBook .bookRulePair figcaption span{font-family:"IBM Plex Sans",sans-serif}
.editorialBook .bookClosing{display:flex;flex-direction:column}
.editorialBook .bookClosingStatement{font:500 clamp(48px,10vw,160px)/1 Oswald,sans-serif;text-transform:uppercase;max-width:12ch;color:#D2573B}
.editorialBook .bookClosing .bookContact{margin-top:auto;align-self:flex-end;text-align:right;font-style:normal;display:flex;flex-direction:column;gap:4px;padding-top:48px;overflow-wrap:anywhere}
@media(max-width:767px){.editorialBook .bookRuleExamples{grid-template-columns:minmax(0,1fr)}}

/* Strategy: distinct editorial spreads, separated by existing brand imagery. */
.editorialBook #strategy .bookStrategySpread{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;align-items:start;padding-block:clamp(16px,3vw,48px)}
.editorialBook #strategy .bookStrategySpread > h3{font:500 24px/1.2 Oswald,sans-serif;margin:0!important}
.editorialBook #strategy .bookStrategySpread > p{max-width:65ch}
.editorialBook #strategy .bookStrategy > div:first-child,.editorialBook #strategy .brandGuide__strategyGrid > div:first-child{border-top:0!important;padding-top:0!important}
.editorialBook #strategy .bookStrategyImage{width:100%;margin:0}
.editorialBook #strategy .bookStrategyVisualPair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-block:clamp(24px,5vw,80px)}
.editorialBook #strategy .bookStrategyImage img{display:block;width:100%;height:auto}
@media(min-width:768px){
.editorialBook #strategy .bookStrategySpread{grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(24px,4vw,64px)}
.editorialBook #strategy .bookStrategySpread > .bookStrategy,.editorialBook #strategy .bookStrategySpread > .brandGuide__strategyGrid{grid-column:2}
}
@media(max-width:767px){.editorialBook #strategy .bookStrategyVisualPair{grid-template-columns:minmax(0,1fr)}}
 .editorialBook #applications > p{grid-column:1/-1;max-width:70ch}
.editorialBook .bookApplications{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(20px,3vw,40px)}
.editorialBook #applications .bookApplications figure{grid-column:auto}
.editorialBook .bookApplications img{display:block;width:100%;height:auto}
.editorialBook .bookApplications figcaption{margin-top:12px}
@media(min-width:768px){.editorialBook .bookApplications{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}.editorialBook #applications .bookApplications figure:first-child{grid-column:1/-1}}
 
.editorialBook #strategy .bookStrategyVisualPair{margin-block:clamp(12px,3vw,48px);align-items:start}
.editorialBook #strategy .bookStrategyClosingVisual{display:grid;grid-template-columns:minmax(0,1fr);margin-block:clamp(16px,4vw,64px)}
@media(min-width:768px){
.editorialBook #strategy .bookStrategyVisualPair{grid-template-columns:repeat(12,minmax(0,1fr));gap:clamp(16px,2vw,32px)}
.editorialBook #strategy .bookStrategyVisualPair > figure:first-child{grid-column:1/8}
.editorialBook #strategy .bookStrategyVisualPair > figure:nth-child(2){grid-column:8/-1;margin-top:clamp(24px,6vw,112px)}
.editorialBook #strategy .bookStrategyVisualPair--detail > figure:first-child{grid-column:2/7;margin-top:clamp(24px,5vw,80px)}
.editorialBook #strategy .bookStrategyVisualPair--detail > figure:nth-child(2){grid-column:7/-1;margin-top:0}
.editorialBook #strategy .bookStrategyVisualPair--expressive > figure:first-child{grid-column:1/9}
.editorialBook #strategy .bookStrategyVisualPair--expressive > figure:nth-child(2){grid-column:9/-1;margin-top:clamp(24px,8vw,144px)}
.editorialBook #strategy .bookStrategyClosingVisual{grid-template-columns:repeat(12,minmax(0,1fr))}
.editorialBook #strategy .bookStrategyClosingVisual > figure{grid-column:5/-1}
}
    `}</style>
    <div className="bookViewport">
    {chapter === 0 && (<header className="brandGuide__hero bookCover">

      <h1><img src="/assets/photos/brand/CHOWSTUDIO_Logo_Stacked_Orange.svg" alt="CHOW STUDIO" /></h1>
      <p>IDENTITÉ VISUELLE · DESIGN WEB</p>

    </header>)}


    {chapter === 1 && (<section id="strategy"><h2><span style={{ fontVariantNumeric: "tabular-nums" }}>01</span><span>Stratégie de marque</span></h2>

      <div className="bookStrategySpread"><h3>Identité et intentions</h3><div className="bookStrategy">
      {[
        ["Positionnement", "Studio créatif indépendant à la croisée de l’identité visuelle, du design web et du développement front-end. Une approche artistique et éditoriale soutenue par la rigueur technique.", "Création de sites internet, identité visuelle et communication digitale."],
        ["Vision", "Un paysage visuel et numérique où les entreprises indépendantes peuvent exprimer leur singularité à travers un design réfléchi, distinctif et cohérent.", ""],
        ["Mission", "Traduire le caractère et les besoins de chaque entreprise en une identité visuelle et une présence numérique authentiques, efficaces et cohérentes.", ""],
        ["Public cible", "Entreprises indépendantes, TPE, entrepreneurs et projets créatifs souhaitant une présence visuelle et numérique sur mesure, partout en France, avec un ancrage en Île-de-France et à la Réunion.", ""],
        ["Différenciation", "Direction artistique et développement front-end sur mesure au sein d’une même pratique indépendante. La création et la réalisation technique se nourrissent mutuellement.", ""]
      ].map(([label, description, note]) => <div key={label} ><h3 style={{ marginBottom: "12px" }}>{label}</h3><p>{description}</p>{note && <p lang="fr">{note}</p>}</div>)}
      </div></div>
      <div className="bookStrategyVisualPair"><figure className="bookStrategyImage"><BookMotion item={brandMotion[0]} /></figure><figure className="bookStrategyImage"><BookMotion item={brandMotion[1]} /></figure></div>
      <div className="bookStrategySpread"><h3 style={{ marginTop: "48px", marginBottom: "24px", fontFamily: '"Oswald", sans-serif', fontWeight: 500, fontSize: "24px", textTransform: "uppercase" }}>Valeurs</h3>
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
      </div><div className="bookStrategyVisualPair bookStrategyVisualPair--detail"><figure className="bookStrategyImage"><img src="/assets/photos/brand/chow-studio_embossed-detail-logotype.jpg" alt="Logotype orange en relief sur papier charbon" loading="lazy" /></figure><figure className="bookStrategyImage"><img src="/assets/photos/brand/chow-studio_embossed-detail.jpg" alt="Symbole charbon en relief sur papier orange" loading="lazy" /></figure></div><div className="bookStrategySpread"><h3 style={{ marginTop: "48px", marginBottom: "24px", fontFamily: '"Oswald", sans-serif', fontWeight: 500, fontSize: "24px", textTransform: "uppercase" }}>Personnalité</h3>
      <div className="brandGuide__strategyGrid">
        {["Structure / Organicité", "Technique / Sensibilité", "Audace / Retenue", "Numérique / Matière", "Maîtrise / Spontanéité", "Contemporain / Intemporel"].map(pair => <div key={pair} className="bookPersonalityRow"><h4><span>{pair.split(" / ")[0]}</span><span aria-hidden="true">/</span><span>{pair.split(" / ")[1]}</span></h4></div>)}
      </div>
      </div><div className="bookStrategyVisualPair bookStrategyVisualPair--expressive"><figure className="bookStrategyImage"><img src="/assets/photos/brand/chow-studio_magazine.jpg" alt="Composition éditoriale CHOW STUDIO" loading="lazy" /></figure><figure className="bookStrategyImage"><img src="/assets/photos/brand/chow-studio_totebag.jpg" alt="Symbole CHOW STUDIO sur textile" loading="lazy" /></figure></div><div className="bookStrategySpread"><h3>Ton éditorial</h3><p>Clair, direct, réfléchi et accessible. Privilégier un langage concret, sans jargon technique, promesses excessives ni discours générique.</p></div>
    <div className="bookStrategyClosingVisual"><figure className="bookStrategyImage"><img src="/assets/photos/brand/chow-studio_cdv.jpg" alt="Cartes de visite signature CHOW STUDIO" loading="lazy" /></figure></div></section>)}

    {chapter === 2 && (<section id="direction"><h2><span style={{ fontVariantNumeric: "tabular-nums" }}>02</span><span>Direction artistique</span></h2><div className="bookStatement"><h3>Structure et instinct.</h3></div><div className="bookDirectionCopy"><p>Une esthétique éditoriale, affirmée, contemporaine et chaleureuse. Un équilibre entre rigueur géométrique et expression organique, clarté numérique et matérialité.</p><p>L’échelle, la typographie et la composition constituent la signature. Privilégier l’asymétrie, les espaces généreux et les images tactiles, tout en préservant la singularité de chaque client.</p></div><div className="bookDirectionTerritories"><h3>Territoires photographiques</h3><p>Matière, lumière, vivant, fluidité et présence humaine. Explorer les surfaces tactiles, les formes naturelles, les reflets et les silhouettes à travers des cadrages rapprochés, des ombres profondes et un grain subtil.</p></div></section>)}
    {chapter === 3 && (<section id="logotypes"><h2><span style={{ fontVariantNumeric: "tabular-nums" }}>03</span><span>Logotypes et symboles</span></h2>
      <div className="bookMotionPair">{brandMotion.map(item => <figure key={item.id}><BookMotion item={item} /><figcaption>{item.alt}</figcaption></figure>)}</div>
      <div className="bookControls"><label htmlFor="bookInk">Couleur du logo</label><select id="bookInk" value={ink} onChange={e=>setInk(e.target.value)}>{[["Ivory","Ivoire"],["Orange","Orange"],["Charcoal","Charbon"],["Black","Noir"],["White","Blanc"]].map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div>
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
            <div className="brandGuide__markSurface" style={{ aspectRatio: "16 / 9", height: "auto", minHeight: 0, padding: "24px", boxSizing: "border-box", display: "grid", placeItems: "center", background: ink === "Charcoal" || ink === "Black" ? "#EFE8D7" : "#222224" }}>
              <img style={{ width: "68%", maxWidth: "320px", height: "auto", maxHeight: "180px", objectFit: "contain" }} src={`/assets/photos/brand/CHOWSTUDIO_${asset}_${ink}.svg`} alt={`CHOW STUDIO ${label}`} />
            </div>
            <figcaption style={{ marginTop: "12px" }}>{label} <a className="bookDownload" href={`/assets/photos/brand/CHOWSTUDIO_${asset}_${ink}.svg`} download>Télécharger SVG</a></figcaption>
          </figure>)}
        </div>
      </div>)}
      <p>Le symbole découle de la ligature H/T du logotype empilé. Préserver ses proportions. Réserver les formes géométriques aux usages fonctionnels et les formes texturées aux compositions expressives.</p></section>)}
    {chapter === 4 && (<section id="palette"><h2><span style={{ fontVariantNumeric: "tabular-nums" }}>04</span><span>Palette</span></h2><h3 style={{ marginBottom: "24px" }}>Couleurs signature</h3><div className="brandGuide__palette brandGuide__palette--primary">{[2,0,6].map(index => <Swatch key={colors[index]} name={colors[index]} index={index} />)}</div><p>L’orange brûlé, le charbon et l’ivoire définissent la signature du studio sur ses supports imprimés et numériques.</p><h3 style={{ marginTop: "32px", marginBottom: "24px" }}>Neutres fonctionnels</h3><div className="brandGuide__palette brandGuide__palette--secondary">{[1,3,4,5].map(index => <Swatch key={colors[index]} name={colors[index]} index={index} />)}</div><p>La craie sert de fond numérique, le sable de surface éditoriale, la pierre aux informations secondaires et la brume aux séparateurs.</p></section>)}
    {chapter === 5 && (<section id="typography"><h2><span style={{ fontVariantNumeric: "tabular-nums" }}>05</span><span>Typographie</span></h2><div className="brandGuide__families">{[["Oswald","Titres, navigation et compositions expressives.","primary"],["IBM Plex Sans","Texte courant, informations et légendes.","secondary"]].map(([font,description,kind])=><div className={"typeSpread typeSpread--"+kind} key={font}><div className="typeGlyph" style={{fontFamily:font+", sans-serif"}}>Aa</div><div className="typeDetails"><h3>{font}</h3><p>{description}</p><p className="typeAlphabet" style={{fontFamily:font+", sans-serif"}}>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br/>abcdefghijklmnopqrstuvwxyz<br/>0123456789</p><div className="typeWeights">{[400,500,600,700].map(w=><div key={w}><small>{w}</small><span style={{fontFamily:font+", sans-serif",fontWeight:w}}>Structure et instinct.</span></div>)}</div></div></div>)}</div><div className="bookSpecimen"><h3>Tester les typographies</h3>
      <div className={"bookSample"+(guides?" bookSample--guides":"")} style={{fontFamily: family+", sans-serif",fontSize:`${size}px`,fontWeight:weight}}>{sample}</div>
      <div className="bookControls"><label>Texte <input value={sample} onChange={e=>setSample(e.target.value)} maxLength={160}/></label><label>Police <select value={family} onChange={e=>setFamily(e.target.value)}><option>Oswald</option><option>IBM Plex Sans</option></select></label><label>Taille : {size} px <input type="range" min={20} max={96} value={size} onChange={e=>setSize(Number(e.target.value))}/></label><label>Graisse <select value={weight} onChange={e=>setWeight(Number(e.target.value))}>{[400,500,600,700].map(w=><option key={w}>{w}</option>)}</select></label><label><input type="checkbox" checked={guides} onChange={e=>setGuides(e.target.checked)}/> Afficher les repères</label></div>
    </div><h3>Hiérarchie typographique</h3><div className="brandGuide__samples">{sizes.map(([label,role,size]) => <div key={role}><small>{label} / {size}</small><p data-type={role}>{role === "body" || role === "caption" ? "Une identité claire et cohérente." : "CHOW STUDIO"}</p></div>)}</div><p>Titres : interligne 115 %, approche Adobe −10. Navigation : 120 %, +15. Actions : 115 %, +15. Texte courant : 150 %, approche normale. Légendes : 140 %. Navigation et logotype textuel : Oswald 500.</p></section>)}
    {chapter === 6 && (<section id="imagery"><h2><span style={{ fontVariantNumeric: "tabular-nums" }}>06</span><span>Photographie et textures</span></h2>
      <p>La géométrie rencontre la matière. Le symbole et le logotype alternent tandis que les images évoluent. Deux traitements structurent le système : la photographie immersive avec un signe uni, et la photographie contenue dans le symbole ou le logotype sur un fond de couleur.</p>
      
      <div className="brandGuide__imageryGrid" role="region" aria-label="Compositions photographiques">
        {[
          ["Paper_Brandmark", "Matière / Contenu"],
          ["Sunset_Background_2", "Lumière / Immersif"],
          ["Mineral_Brandmark", "Minéral / Contenu"],
          ["Botanical_Background_2", "Vivant / Immersif"],
          ["Silhouettes_Background", "Présence / Immersif"]
        ].map(([asset, label]) => <figure key={asset}>
          <img src={`/assets/photos/brand/Textured_Visuals/CHOWSTUDIO_Visual_${asset}.jpg`} alt={`Composition photographique CHOW STUDIO : ${label}`} loading="lazy" />
          <figcaption style={{ marginTop: "12px" }}>{label}</figcaption>
        </figure>)}
      </div>
      <p style={{ marginTop: "24px" }}>Conserver les proportions et le placement du symbole ou du logotype. Choisir l’orange, le charbon ou l’ivoire selon le contraste photographique. Les couleurs des images ne font pas partie de la palette signature.</p>
    </section>)}
    {chapter === 7 && (<section id="applications"><h2><span style={{ fontVariantNumeric: "tabular-nums" }}>07</span><span>Applications</span></h2>
      <p>Du papier au textile, l’identité s’exprime à travers la matière, les contrastes et les variations d’échelle.</p>
      <div className="bookApplications">
        {[
          ["magazine", "Édition", "Magazine Structure & Instinct, composition orange et charbon"],
          ["embossed-detail-logotype", "Matière / Logotype", "Logotype orange en relief sur papier charbon"],
          ["embossed-detail", "Matière / Symbole", "Symbole charbon en relief sur papier orange"],
          ["cdv", "Papeterie", "Cartes de visite orange et charbon"],
          ["totebag", "Textile", "Tote bag ivoire avec symbole charbon surdimensionné"]
        ].map(([asset,label,alt]) => <figure key={asset}><img src={`/assets/photos/brand/chow-studio_${asset}.jpg`} alt={alt} loading="lazy" /><figcaption>{label}</figcaption></figure>)}
      </div>
      <p>Les mises en situation explorent les possibilités de l’identité. Les matières, couleurs et finitions imprimées restent à valider sur épreuve.</p>
    </section>)}
    {chapter === 8 && (<section id="rhythm"><h2><span style={{ fontVariantNumeric: "tabular-nums" }}>08</span><span>Système graphique</span></h2><div className="brandGuide__rhythm">{[8,16,32,64,96,128].map((n,i) => <div key={n}><span>{n}px</span><i data-space={i}/></div>)}</div><p>Grille : 4 colonnes sur mobile, 8 sur tablette, 12 sur ordinateur. Gouttières : 16 à 64 px. Animation : décalage 60 ms, survol 180 ms, interface 360 ms, apparition 640 ms.</p></section>)}
    {chapter === 9 && (<section id="rules"><h2><span>09</span><span>Règles d’utilisation</span></h2><p>Des repères pour préserver la cohérence de l’identité sans limiter son expression.</p>
      <div className="bookRuleExamples">{[
        ["Couleurs", "Les associations orange et charbon", "Les couleurs hors palette pour les logos", "color"],
        ["Proportions", "Les proportions originales", "La déformation des logotypes", "shape"],
        ["Respiration", "Un espace libre autour du symbole", "Un symbole trop proche des bords", "space"],
        ["Lisibilité", "Un contraste suffisant", "Un fond nuisant à la lisibilité", "contrast"],
        ["Typographie", "Une hiérarchie claire", "Les polices supplémentaires", "type"],
        ["Composition", "Une composition aérée", "La surcharge graphique", "layout"]
      ].map(([title,good,bad,kind])=><div className="bookRuleExample" key={kind}><h3>{title}</h3><div className="bookRulePair">{[false,true].map(wrong=><figure key={String(wrong)}><div className="bookRuleVisual" data-kind={kind} data-wrong={wrong}>{kind==="type"?<div className="bookRuleType"><strong>Structure et instinct.</strong><span>Identité visuelle · Design web</span></div>:kind==="layout"?<div className="bookRuleLayout"><img src="/assets/photos/brand/CHOWSTUDIO_Logo_Stacked_Orange.svg" alt="" />{wrong&&<><img src="/assets/photos/brand/CHOWSTUDIO_Brandmark_Horizontal_Orange.svg" alt=""/><span>CHOW STUDIO</span><span>IDENTITÉ VISUELLE</span></>}</div>:<img src="/assets/photos/brand/CHOWSTUDIO_Brandmark_Horizontal_Orange.svg" alt="" />}</div><figcaption><strong>{wrong?"À éviter":"À privilégier"}</strong><span>{wrong?bad:good}</span></figcaption></figure>)}</div></div>)}</div>
      <p>Privilégier les images à angles droits, les textures naturelles et le grain subtil. Éviter les ombres et effets décoratifs superflus ainsi que les textures excessives.</p><p>Les proportions, la palette, la typographie et la lisibilité sont des règles de cohérence. L’asymétrie, le grain et les choix de composition restent des préférences créatives.</p></section>)}
    {chapter === 10 && (<section id="contact" className="bookClosing"><h2><span>10</span><span>Contact</span></h2><div className="bookClosingStatement">Structure et instinct.</div><address className="bookContact"><img className="bookContactLogo" src="/assets/photos/brand/CHOWSTUDIO_Logo_Stacked_Orange.svg" alt="CHOW STUDIO" /><span>Channy How</span><a href="mailto:channy@chow-studio.com">channy@chow-studio.com</a><a href="https://chow-studio.com">chow-studio.com</a><a href="https://www.instagram.com/hellochowstudio/">@hellochowstudio</a></address></section>)}

    </div>
    <nav className="bookBar" aria-label="Navigation de la charte">
      <a className="bookBarExit" href="/" aria-label="Quitter la charte"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></a>
      <button type="button" disabled={chapter===0} onClick={()=>goTo(chapter-1)} aria-label="Chapitre précédent"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6"/></svg></button>
      <div className="bookBarChapter"><span className="bookBarProgress" aria-live="polite">{String(chapter).padStart(2,"0")} / {String(chapters.length-1).padStart(2,"0")}</span><select aria-label="Choisir un chapitre" value={chapter} onChange={e=>goTo(Number(e.target.value))}>{labels.map((label,i)=><option key={label} value={i}>{label}</option>)}</select></div>
      <button type="button" disabled={chapter===chapters.length-1} onClick={()=>goTo(chapter+1)} aria-label="Chapitre suivant"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></button>
    </nav>
  </article>;
}
