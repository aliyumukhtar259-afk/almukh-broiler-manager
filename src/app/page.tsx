"use client";

import { useMemo, useState } from "react";

type MortalityRecord = { id: number; count: number; note: string; date: string };

export default function Home() {
  const [opening, setOpening] = useState(50);
  const [mortality, setMortality] = useState<MortalityRecord[]>([]);
  const [count, setCount] = useState("1");
  const [note, setNote] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [language, setLanguage] = useState<"en" | "ha">("en");
  const dead = useMemo(() => mortality.reduce((sum, item) => sum + item.count, 0), [mortality]);
  const alive = Math.max(0, opening - dead);
  const t = language === "en"
    ? { overview: "Farm overview", welcome: "Welcome to Almukh Broiler Manager", subtitle: "Keep your flock, farm activities and business performance in one place.", summary: "Farm summary", birds: "Live birds", feed: "Feed recorded", expenses: "Expenses", sales: "Sales", batch: "Current batch", flock: "FLOCK MANAGEMENT", record: "Record mortality", opening: "Opening population", dead: "Total mortality", remaining: "Birds remaining", empty: "No mortality has been recorded.", count: "Number of birds", reason: "Note (optional)", reasonHint: "e.g. Found dead in the morning", save: "Save record", cancel: "Cancel", activity: "Mortality record", planned: "PLANNED", ai: "AI Farm Assistant", aiText: "AI-powered farm insights will be added after core farm records and the AWS backend are connected.", initial: "Initial farm setup", setup: "Starter data", ready: "Population tracking", current: "Current count", workspace: "FARM WORKSPACE", nav: ["Overview", "Bird batches", "Feed management", "Health records", "Finance & sales", "AI assistant"] }
    : { overview: "Dubawar gona", welcome: "Barka da zuwa Almukh Broiler Manager", subtitle: "Ka kula da kaji, ayyukan gona da kasuwancinka a wuri guda.", summary: "Takaitaccen bayanin gona", birds: "Kajin da suke raye", feed: "Abincin kaji", expenses: "Kashe-kashe", sales: "Tallace-tallace", batch: "Rukunin kaji na yanzu", flock: "KULA DA KAJI", record: "Rubuta mutuwar kaza", opening: "Adadin kaji na farko", dead: "Jimillar wadanda suka mutu", remaining: "Kajin da suka rage", empty: "Ba a rubuta mutuwar kaza ba tukuna.", count: "Adadin kaji", reason: "Bayani (ba dole ba)", reasonHint: "Misali: An same ta mutu da safe", save: "Ajiye bayanin", cancel: "Soke", activity: "Bayanan mutuwa", planned: "ANA SHIRYA", ai: "Mataimakin AI na gona", aiText: "Za a haɗa AI bayan an kammala muhimman bayanan gona da AWS backend.", initial: "Fara tsarin gona", setup: "Bayanan farko", ready: "Bibiyar yawan kaji", current: "Adadin yanzu", workspace: "SHAFIN GONA", nav: ["Dubawa", "Rukunin kaji", "Abincin kaji", "Lafiyar kaji", "Kuɗi da sayarwa", "Mataimakin AI"] };

  function saveMortality() {
    const value = Number(count);
    if (!Number.isInteger(value) || value < 1 || value > alive) return;
    setMortality((items) => [{ id: Date.now(), count: value, note: note.trim(), date: new Date().toLocaleDateString() }, ...items]);
    setCount("1");
    setNote("");
    setShowForm(false);
  }

  return <main className="shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark">A</span><span>Almukh<br/>Broiler Manager</span></a>
      <p className="nav-label">{t.workspace}</p>
      {t.nav.map((item, i) => <a className={"nav-item " + (i === 0 ? "active" : "")} href={["#overview","#batches","#feed","#health","#finance","#ai"][i]} key={item}><span className="nav-symbol">{["▦","◉","♧","♡","₦","✧"][i]}</span><span>{item}</span></a>)}
      <div className="sidebar-bottom"><span className="status-dot"/> Project foundation</div>
    </aside>
    <section className="main-panel" id="overview">
      <header className="topbar"><div><p className="eyebrow">{t.workspace}</p><h1>{t.overview}</h1></div><div className="top-actions"><button className="language language-button" onClick={() => setLanguage(language === "en" ? "ha" : "en")}>{language === "en" ? "EN / HA" : "HA / EN"}</button><span className="avatar">AM</span></div></header>
      <section className="welcome"><div><p className="eyebrow light">YOUR FARM, BETTER MANAGED</p><h2>{t.welcome}</h2><p>{t.subtitle}</p></div><div className="welcome-icon">✦</div></section>
      <div className="section-heading"><div><p className="eyebrow">AT A GLANCE</p><h2>{t.summary}</h2></div><span className="date-chip">{t.initial}</span></div>
      <section className="metrics">
        {[{label:t.birds,value:String(alive),note:`${dead} ${language === "en" ? "deaths recorded" : "sun mutu"}`},{label:t.feed,value:"—",note:language === "en" ? "Add your first feed record" : "Shigar da bayanin abinci"},{label:t.expenses,value:"₦163,200",note:language === "en" ? "Initial business records" : "Kashe-kashen farko"},{label:t.sales,value:"₦0",note:language === "en" ? "No sales recorded yet" : "Ba a yi ciniki ba tukuna"}].map(m=><article className="metric-card" key={m.label}><p>{m.label}</p><strong>{m.value}</strong><small>{m.note}</small></article>)}
      </section>
      <section className="content-grid">
        <article className="panel" id="batches">
          <div className="panel-heading"><div><p className="eyebrow">{t.flock}</p><h3>{t.batch}</h3></div><span className="pill">{t.setup}</span></div>
          <div className="batch-number">{alive} <span>{t.birds.toLowerCase()}</span></div>
          <div className="bird-stats"><div><span>{t.opening}</span><strong>{opening}</strong></div><div><span>{t.dead}</span><strong>{dead}</strong></div><div><span>{t.remaining}</span><strong>{alive}</strong></div></div>
          <div className="progress-track"><span style={{width: opening ? `${(alive / opening) * 100}%` : "0%"}}/></div>
          <div className="progress-caption"><span>{t.ready}</span><span>{alive} / {opening}</span></div>
          <button className="primary-button" onClick={() => setShowForm(!showForm)} disabled={alive === 0}>{showForm ? t.cancel : "+ " + t.record}</button>
          {showForm && <div className="mortality-form"><label>{t.count}<input type="number" min="1" max={alive} value={count} onChange={e=>setCount(e.target.value)}/></label><label>{t.reason}<input value={note} onChange={e=>setNote(e.target.value)} placeholder={t.reasonHint}/></label><button className="primary-button" onClick={saveMortality}>{t.save}</button>{Number(count) > alive && <small className="form-error">Cannot record more than {alive} remaining birds.</small>}</div>}
        </article>
        <article className="panel" id="finance"><div className="panel-heading"><div><p className="eyebrow">RECENT ACTIVITY</p><h3>{t.activity}</h3></div></div>
          {mortality.length === 0 ? <p className="empty-state">{t.empty}</p> : mortality.map(item=><div className="activity" key={item.id}><span className="activity-dot"/><div><strong>{item.count} {language === "en" ? "bird(s) recorded dead" : "sun mutu"}</strong><p>{item.note || (language === "en" ? "No additional note" : "Babu karin bayani")}</p></div><small>{item.date}</small></div>)}
        </article>
      </section>
      <section className="next-step" id="ai"><div><span className="sparkle">✧</span><div><strong>{t.ai}</strong><p>{t.aiText}</p></div></div><span className="coming-soon">{t.planned}</span></section>
      <footer>Almukh Broiler Manager <span>•</span> NDE Cloud & AI Solutions Capstone</footer>
    </section>
  </main>;
}
