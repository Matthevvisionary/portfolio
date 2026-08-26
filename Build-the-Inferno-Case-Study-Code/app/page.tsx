"use client";

import { useEffect, useState } from "react";

const iterations = [
  { id: "01", image: `${import.meta.env.BASE_URL}assets/V1.png`, title: "The structure", note: "The composition was there, but the metal still felt cold. It lacked the heated-metal appearance the concept needed.", temp: "Cold steel", level: 10 },
  { id: "02", image: `${import.meta.env.BASE_URL}assets/V2.png`, title: "Finding orange", note: "The second pass introduced warmth, but the hue didn't match the heated metal look I was going for.", temp: "Warm", level: 28 },
  { id: "03", image: `${import.meta.env.BASE_URL}assets/V3.png`, title: "The color was right. The heat wasn’t.", note: "The third iteration achieved the vibrant orange I had been aiming for, but it still read as colored metal rather than metal radiating intense heat. The hue was right; the glow was still missing.", temp: "Heating", level: 44 },
  { id: "04", image: `${import.meta.env.BASE_URL}assets/V4.png`, title: "Pushing the glow", note: "The glow finally became visible, but its edges were too hard. The effect felt drawn on instead of emitted.", temp: "Bright", level: 63 },
  { id: "05", image: `${import.meta.env.BASE_URL}assets/V5.png`, title: "Solving the bloom", note: "The glow felt right. The remaining problem was the black text, which interrupted the hot, continuous effect.", temp: "Near final", level: 82 },
  { id: "06", image: `${import.meta.env.BASE_URL}assets/V6.png`, title: "One temperature", note: "Warm type, softened bloom, and a tempered frame finally read as one system: theatrical, legible, and hot.", temp: "Inferno", level: 100 },
];

const researchReferences = [
  {
    src: `${import.meta.env.BASE_URL}assets/DMC.jpg`,
    title: "Devil May Cry 2",
    description: "Guide / menu reference",
    alt: "Devil May Cry 2 guide showing its character-select and game-screen interface",
  },
  {
    src: `${import.meta.env.BASE_URL}assets/SCIV.jpg`,
    title: "Soulcalibur IV",
    description: "Menu reference",
    alt: "Soulcalibur IV mode-select menu",
  },
  {
    src: `${import.meta.env.BASE_URL}assets/SCV.jpg`,
    title: "Soulcalibur V",
    description: "Menu reference",
    alt: "Soulcalibur V Astral Home menu",
  },
];

const inspirationReferences = [
  {
    src: `${import.meta.env.BASE_URL}assets/Build the Inferno Inspiration 1.png`,
    title: "Theatrical Rock Styling",
    description: "Face paint, black leather, and fire",
    alt: "Theatrical rock performers in leather and face paint surrounded by fire",
  },
  {
    src: `${import.meta.env.BASE_URL}assets/Build the Inferno Inspiration 2.jpg`,
    title: "Arena-Rock Performance",
    description: "Armor, spikes, stage fire, and high-contrast makeup",
    alt: "Rock musician performing in armor and face paint beside a stage flame",
  },
];

function InfernoMark({ compact = false }: { compact?: boolean }) {
  return <div className={`inferno-mark ${compact ? "compact" : ""}`} aria-label="Build the Inferno"><span>BUILD THE</span><strong>INFERNO</strong></div>;
}

function MenuStudy({ level = 100, label = "Final direction" }: { level?: number; label?: string }) {
  const heat = level / 100;
  return (
    <div className="menu-shell" style={{ "--heat": heat } as React.CSSProperties}>
      <div className="menu-noise" />
      <div className="menu-topline"><span>{label}</span><span>UI / 01</span></div>
      <div className="menu-stage"><InfernoMark compact /><div className="menu-list" aria-hidden="true"><span>BEGIN SET</span><span>SELECT TRACK</span><span>SETTINGS</span></div></div>
      <div className="heat-rail"><span /></div>
      <div className="ember e1" /><div className="ember e2" /><div className="ember e3" />
    </div>
  );
}

export default function Home() {
  const [active, setActive] = useState(0);
  const [activeReference, setActiveReference] = useState<number | null>(null);
  const [activeGallery, setActiveGallery] = useState<"inspiration" | "research" | null>(null);
  const current = iterations[active];
  const activeReferences = activeGallery === "inspiration" ? inspirationReferences : researchReferences;
  const selectedReference = activeReference === null ? null : activeReferences[activeReference];

  const openGallery = (gallery: "inspiration" | "research", index: number) => {
    setActiveGallery(gallery);
    setActiveReference(index);
  };

  const closeGallery = () => {
    setActiveReference(null);
    setActiveGallery(null);
  };

  const showPreviousReference = () => {
    setActiveReference((index) => index === null ? 0 : (index - 1 + activeReferences.length) % activeReferences.length);
  };

  const showNextReference = () => {
    setActiveReference((index) => index === null ? 0 : (index + 1) % activeReferences.length);
  };

  useEffect(() => {
    if (activeReference === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveReference(null);
        setActiveGallery(null);
      }
      if (event.key === "ArrowLeft") {
        setActiveReference((index) => index === null ? 0 : (index - 1 + activeReferences.length) % activeReferences.length);
      }
      if (event.key === "ArrowRight") {
        setActiveReference((index) => index === null ? 0 : (index + 1) % activeReferences.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeReference === null]);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Build the Inferno case study home">BTI<span>®</span></a>
        <nav aria-label="Case study sections"><a href="#menu-direction">Final menu</a><a href="#research">Research</a><a href="#iterations">Iterations</a><a href="#final">Resolution</a></nav>
        <span className="header-meta">UX / UI CASE STUDY</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Rhythm game menu design</p>
          <h1>FORGING<br />THE <em>INFERNO.</em></h1>
          <p className="lede">How research, visual references, and six deliberate iterations turned a functional menu into a theatrical rock performance.</p>
          <a className="scroll-link" href="#challenge">View the process <span>↓</span></a>
        </div>
        <div className="hero-visual"><div className="hero-index">CASE / 001</div><MenuStudy /><div className="hero-caption"><span>01</span> Final menu direction</div></div>
      </section>

      <section className="challenge" id="challenge">
        <div className="section-label">01 / THE CHALLENGE</div>
        <div className="challenge-copy">
          <h2>A menu shouldn’t just hold options. It should <em>open the show.</em></h2>
          <div className="challenge-grid">
            <p>The goal was to design a clear rhythm-game menu that felt inseparable from <strong>Build the Inferno</strong>: aggressive, theatrical, and built from the visual language of live rock.</p>
            <p>The tension was simple: push the atmosphere hard without sacrificing selection clarity. The answer came through research, then controlled iteration—not decoration for decoration’s sake.</p>
          </div>
          <dl className="project-facts"><div><dt>Scope</dt><dd>Main menu</dd></div><div><dt>Focus</dt><dd>UX + visual direction</dd></div><div><dt>Process</dt><dd>Research → 6 iterations</dd></div><div><dt>Outcome</dt><dd>Final direction locked</dd></div></dl>
        </div>
      </section>

      <section className="menu-direction" id="menu-direction">
        <div className="section-head">
          <div className="section-label">02 / FINAL MENU DIRECTION</div>
          <p>The selected direction brings the heated-metal visual system into the game menu, using fiery orange to make the active selection immediately clear.</p>
        </div>
        <figure className="menu-direction-frame">
          <img
            src={`${import.meta.env.BASE_URL}assets/Build the Inferno Final Menu Direction.png`}
            alt="Final Build the Inferno game menu with an orange active selection and metallic menu buttons"
          />
          <figcaption><span>FINAL / 01</span> Build the Inferno final menu direction</figcaption>
        </figure>
      </section>

      <section className="inspiration" id="research">
        <div className="section-head"><div className="section-label">03 / INSPIRATION</div><p>Before designing screens, I defined the world they had to belong to.</p></div>
        <div className="mood-grid">
          <article className="mood-card mood-fire">
            <span className="card-number">A / 01</span>
            <div className="mood-art inspiration-collage">
              {inspirationReferences.map((reference, index) => (
                <button key={reference.src} type="button" className={`inspiration-image${index === 0 ? " is-cropped" : ""}`} onClick={() => openGallery("inspiration", index)} aria-label={`Enlarge ${reference.title} inspiration image`}>
                  <img src={reference.src} alt={reference.alt} />
                </button>
              ))}
            </div>
            <h3>THEATRICAL ROCK</h3>
            <p>Face paint, armor, spikes, black leather, and fire. The menu needed the energy of a stage entrance—not a utility screen.</p>
          </article>
          <article className="mood-card mood-metal"><span className="card-number">A / 02</span><div className="mood-art chrome"><span>LOUD</span></div><h3>METAL + HEAT</h3><p>Chrome lettering, directional light, worn surfaces, and orange flame established the material system.</p></article>
        </div>
      </section>

      <section className="research">
        <div className="section-head"><div className="section-label">04 / RESEARCH</div><p>I studied how established action games make menus dramatic while keeping the active choice obvious.</p></div>
        <div className="reference-strip">
          {researchReferences.map((reference, index) => (
            <article key={reference.title}>
              <button type="button" className="reference-visual" onClick={() => openGallery("research", index)} aria-label={`Enlarge ${reference.title} reference`}>
                <img src={reference.src} alt={reference.alt} />
              </button>
              <h3>{reference.title}</h3>
              <p>{reference.description}</p>
            </article>
          ))}
        </div>
        <div className="findings">
          <article><span>01</span><h3>Contrast creates focus</h3><p>A dramatic interface still needs one unmistakable active state. Contrast does the navigation work.</p></article>
          <article><span>02</span><h3>Light defines material</h3><p>Metal only feels aggressive when lighting gives it weight, direction, and surface variation.</p></article>
          <article><span>03</span><h3>Atmosphere needs restraint</h3><p>Fire is most effective as a system of heat, bloom, and color—not as noise covering every surface.</p></article>
        </div>
      </section>

      {selectedReference ? (
        <div className="reference-lightbox" role="presentation" onMouseDown={closeGallery}>
          <section className="reference-lightbox-dialog" role="dialog" aria-modal="true" aria-labelledby="reference-lightbox-title" onMouseDown={(event) => event.stopPropagation()}>
            <button type="button" className="reference-lightbox-close" onClick={closeGallery} aria-label="Close enlarged gallery image" autoFocus>×</button>
            <div className="reference-lightbox-stage">
              <button type="button" className="reference-lightbox-arrow is-previous" onClick={showPreviousReference} aria-label="View previous research image">←</button>
              <img src={selectedReference.src} alt={selectedReference.alt} />
              <button type="button" className="reference-lightbox-arrow is-next" onClick={showNextReference} aria-label="View next research image">→</button>
            </div>
            <div className="reference-lightbox-caption">
              <span>{String(activeReference! + 1).padStart(2, "0")} / {String(activeReferences.length).padStart(2, "0")}</span>
              <div>
                <h2 id="reference-lightbox-title">{selectedReference.title}</h2>
                <p>{selectedReference.description}</p>
              </div>
            </div>
          </section>
        </div>
      ) : null}

      <section className="iteration-section" id="iterations">
        <div className="iteration-intro"><div className="section-label">05 / ITERATIONS</div><h2>SIX PASSES.<br />ONE <em>TEMPERATURE.</em></h2><p>Each version answered one specific visual problem. Select a pass to see what changed.</p></div>
        <div className="iteration-lab">
          <div className="iteration-visual">
            <img key={current.id} src={current.image} alt={`Build the Inferno menu iteration ${current.id}: ${current.title}`} />
          </div>
          <div className="iteration-copy" aria-live="polite"><div className="iteration-status"><span>{current.temp}</span><b>{current.level}% HEAT</b></div><span className="giant-number">{current.id}</span><h3>{current.title}</h3><p>{current.note}</p></div>
        </div>
        <div className="iteration-tabs" role="tablist" aria-label="Menu iterations">
          {iterations.map((item, index) => <button key={item.id} role="tab" aria-selected={active === index} onClick={() => setActive(index)}><span>{item.id}</span><b>{item.temp}</b></button>)}
        </div>
      </section>

      <section className="final-section" id="final">
        <div className="final-visual">
          <div className="final-menu-image" style={{ "--heat": 1 } as React.CSSProperties}>
            <img src={`${import.meta.env.BASE_URL}assets/V6.png`} alt="Final Build the Inferno menu iteration with a glowing orange active selection" />
            <div className="ember e1" aria-hidden="true" />
            <div className="ember e2" aria-hidden="true" />
            <div className="ember e3" aria-hidden="true" />
          </div>
        </div>
        <div className="final-copy"><div className="section-label">06 / RESOLUTION</div><h2>THE MENU<br />NOW <em>BURNS.</em></h2><p>The final direction unifies the type, frame, and glow into a single heated-metal system. Orange is no longer an accent added on top—it is the material’s temperature.</p><ul><li><span>01</span>Soft bloom replaces hard glow lines</li><li><span>02</span>Warm typography keeps the effect continuous</li><li><span>03</span>High contrast preserves selection clarity</li></ul><blockquote>“The interface feels like the moment before the first chord hits.”</blockquote></div>
      </section>

      <footer>
        <InfernoMark compact />
        <p>Build the Inferno<br />UX / UI case study</p>
        <a href="#top">Back to top ↑</a>
        <a className="portfolio-return" href={import.meta.env.BASE_URL}>EXPLORE MY PORTFOLIO →</a>
      </footer>
    </main>
  );
}
