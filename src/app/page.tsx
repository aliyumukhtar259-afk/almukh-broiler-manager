"use client";

import { useEffect, useMemo, useState } from "react";

type MortalityRecord = { id: number; count: number; note: string; date: string };
type FeedRecord = { id: number; type: string; kg: number; note: string; date: string };
type FinanceRecord = { id: number; kind: "expense" | "sale"; amount: number; description: string; date: string };
type HealthRecord = { id: number; category: string; product: string; note: string; date: string };
type WeightRecord = { id: number; averageKg: number; note: string; date: string };

export default function Home() {
  const [opening, setOpening] = useState(50);
  const [mortality, setMortality] = useState<MortalityRecord[]>([]);
  const [count, setCount] = useState("1");
  const [note, setNote] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [language, setLanguage] = useState<"en" | "ha">("en");
  const [feedRecords, setFeedRecords] = useState<FeedRecord[]>([]);
  const [feedType, setFeedType] = useState("Starter");
  const [feedKg, setFeedKg] = useState("1");
  const [feedNote, setFeedNote] = useState("");
  const [showFeedForm, setShowFeedForm] = useState(false);
  const [financeRecords, setFinanceRecords] = useState<FinanceRecord[]>([]);
  const [financeKind, setFinanceKind] = useState<"expense" | "sale">("expense");
  const [financeAmount, setFinanceAmount] = useState("");
  const [financeDescription, setFinanceDescription] = useState("");
  const [showFinanceForm, setShowFinanceForm] = useState(false);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [healthCategory, setHealthCategory] = useState("Vaccination");
  const [healthProduct, setHealthProduct] = useState("");
  const [healthNote, setHealthNote] = useState("");
  const [showHealthForm, setShowHealthForm] = useState(false);
  const [weightRecords, setWeightRecords] = useState<WeightRecord[]>([]);
  const [weightKg, setWeightKg] = useState("");
  const [weightNote, setWeightNote] = useState("");
  const [showWeightForm, setShowWeightForm] = useState(false);
  const [storageReady, setStorageReady] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("almukh-broiler-manager-v1");
      if (saved) {
        const data = JSON.parse(saved);
        if (Array.isArray(data.mortality)) setMortality(data.mortality);
        if (Array.isArray(data.feedRecords)) setFeedRecords(data.feedRecords);
        if (Array.isArray(data.financeRecords)) setFinanceRecords(data.financeRecords);
        if (Array.isArray(data.healthRecords)) setHealthRecords(data.healthRecords);
        if (Array.isArray(data.weightRecords)) setWeightRecords(data.weightRecords);
      }
    } catch { console.warn("Saved farm records could not be loaded."); }
    setStorageReady(true);
  }, []);
  useEffect(() => {
    if (!storageReady) return;
    try { localStorage.setItem("almukh-broiler-manager-v1", JSON.stringify({ mortality, feedRecords, financeRecords, healthRecords, weightRecords })); }
    catch { console.warn("Farm records could not be saved on this device."); }
  }, [mortality, feedRecords, financeRecords, healthRecords, weightRecords, storageReady]);
  const totalFeedKg = useMemo(() => feedRecords.reduce((sum, item) => sum + item.kg, 0), [feedRecords]);
  const dead = useMemo(() => mortality.reduce((sum, item) => sum + item.count, 0), [mortality]);
  const alive = Math.max(0, opening - dead);
  const extraExpenses = financeRecords.filter((r) => r.kind === "expense").reduce((sum, r) => sum + r.amount, 0);
  const totalExpenses = 163200 + extraExpenses;
  const totalSales = financeRecords.filter((r) => r.kind === "sale").reduce((sum, r) => sum + r.amount, 0);
  const netResult = totalSales - totalExpenses;
  const latestWeight = weightRecords[0]?.averageKg;
  const previousWeight = weightRecords[1]?.averageKg;
  const weightChange = latestWeight !== undefined && previousWeight !== undefined ? latestWeight - previousWeight : null;
  const t = language === "en"
    ? { overview: "Farm overview", welcome: "Welcome to Almukh Broiler Manager", subtitle: "Keep your flock, farm activities and business performance in one place.", summary: "Farm summary", birds: "Live birds", feed: "Feed recorded", expenses: "Expenses", sales: "Sales", batch: "Current batch", flock: "FLOCK MANAGEMENT", record: "Record mortality", opening: "Opening population", dead: "Total mortality", remaining: "Birds remaining", empty: "No mortality has been recorded.", count: "Number of birds", reason: "Note (optional)", reasonHint: "e.g. Found dead in the morning", save: "Save record", cancel: "Cancel", activity: "Mortality record", planned: "PLANNED", ai: "AI Farm Assistant", aiText: "AI-powered farm insights will be added after core farm records and the AWS backend are connected.", initial: "Initial farm setup", setup: "Starter data", ready: "Population tracking", current: "Current count", workspace: "FARM WORKSPACE", nav: ["Overview", "Bird batches", "Feed management", "Health records", "Weight tracking", "Finance & sales", "AI assistant"], feedTitle: "Feed management", feedDesc: "Record the feed given to your flock.", feedType: "Feed type", feedKg: "Quantity (kg)", feedNote: "Note (optional)", feedHint: "e.g. Morning feeding", addFeed: "Add feed record", feedTotal: "Total feed recorded", noFeed: "No feed records yet.", saveFeed: "Save feed record", financeTitle: "Expenses & sales", financeDesc: "Record farm spending and money received from sales.", addFinance: "Add transaction", kind: "Transaction type", expense: "Expense", sale: "Sale income", amount: "Amount (₦)", description: "Description", descriptionHint: "e.g. Feed purchase or chicken sale", saveFinance: "Save transaction", totalExpenses: "Total expenses", totalSales: "Total sales", net: "Net profit / loss", noFinance: "No extra transactions recorded yet.", baseCost: "Initial setup costs included: ₦163,200", saved: "Saved on this device" }
    : { overview: "Dubawar gona", welcome: "Barka da zuwa Almukh Broiler Manager", subtitle: "Ka kula da kaji, ayyukan gona da kasuwancinka a wuri guda.", summary: "Takaitaccen bayanin gona", birds: "Kajin da suke raye", feed: "Abincin kaji", expenses: "Kashe-kashe", sales: "Tallace-tallace", batch: "Rukunin kaji na yanzu", flock: "KULA DA KAJI", record: "Rubuta mutuwar kaza", opening: "Adadin kaji na farko", dead: "Jimillar wadanda suka mutu", remaining: "Kajin da suka rage", empty: "Ba a rubuta mutuwar kaza ba tukuna.", count: "Adadin kaji", reason: "Bayani (ba dole ba)", reasonHint: "Misali: An same ta mutu da safe", save: "Ajiye bayanin", cancel: "Soke", activity: "Bayanan mutuwa", planned: "ANA SHIRYA", ai: "Mataimakin AI na gona", aiText: "Za a haɗa AI bayan an kammala muhimman bayanan gona da AWS backend.", initial: "Fara tsarin gona", setup: "Bayanan farko", ready: "Bibiyar yawan kaji", current: "Adadin yanzu", workspace: "SHAFIN GONA", nav: ["Dubawa", "Rukunin kaji", "Abincin kaji", "Lafiyar kaji", "Auna nauyi", "Kuɗi da sayarwa", "Mataimakin AI"], feedTitle: "Kula da abincin kaji", feedDesc: "Rubuta abincin da ka ba kajinka.", feedType: "Nau’in abinci", feedKg: "Adadi (kg)", feedNote: "Bayani (ba dole ba)", feedHint: "Misali: Abincin safe", addFeed: "Ƙara bayanin abinci", feedTotal: "Jimillar abincin da aka rubuta", noFeed: "Ba a rubuta abinci ba tukuna.", saveFeed: "Ajiye bayanin abinci", financeTitle: "Kuɗin kashewa da shiga", financeDesc: "Rubuta kuɗin da aka kashe da kuɗin da aka samu daga sayarwa.", addFinance: "Ƙara ciniki", kind: "Nau’in ciniki", expense: "Kuɗin kashewa", sale: "Kuɗin sayarwa", amount: "Adadi (₦)", description: "Bayani", descriptionHint: "Misali: Sayen abinci ko sayar da kaji", saveFinance: "Ajiye ciniki", totalExpenses: "Jimillar kashewa", totalSales: "Jimillar sayarwa", net: "Riba / asara", noFinance: "Babu ƙarin ciniki da aka rubuta tukuna.", baseCost: "An haɗa kuɗin fara gona: ₦163,200", saved: "An ajiye a wannan na’ura" };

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
      {t.nav.map((item, i) => <a className={"nav-item " + (i === 0 ? "active" : "")} href={["#overview","#batches","#feed","#health","#weight","#finance","#ai"][i]} key={item}><span className="nav-symbol">{["▦","◉","♧","♡","⚖","₦","✧"][i]}</span><span>{item}</span></a>)}
      <div className="sidebar-bottom"><span className="status-dot"/> Project foundation</div>
    </aside>
    <section className="main-panel" id="overview">
      <header className="topbar"><div><p className="eyebrow">{t.workspace}</p><h1>{t.overview}</h1></div><div className="top-actions"><button className="language language-button" onClick={() => setLanguage(language === "en" ? "ha" : "en")}>{language === "en" ? "EN / HA" : "HA / EN"}</button><span className="avatar">AM</span></div></header>
      <section className="welcome"><div><p className="eyebrow light">YOUR FARM, BETTER MANAGED</p><h2>{t.welcome}</h2><p>{t.subtitle}</p></div><div className="welcome-icon">✦</div></section>
      <div className="section-heading"><div><p className="eyebrow">AT A GLANCE</p><h2>{t.summary}</h2></div><span className="date-chip">{t.initial}</span></div>
      <section className="metrics">
        {[{label:t.birds,value:String(alive),note:`${dead} ${language === "en" ? "deaths recorded" : "sun mutu"}`},{label:t.feed,value:`${totalFeedKg} kg`,note:language === "en" ? "Total feed recorded" : "Jimillar abincin da aka rubuta"},{label:t.expenses,value:`₦${totalExpenses.toLocaleString()}`,note:language === "en" ? "Includes initial setup costs" : "Ya haɗa da kuɗin fara gona"},{label:t.sales,value:`₦${totalSales.toLocaleString()}`,note:language === "en" ? "Recorded sales income" : "Kuɗin sayarwar da aka rubuta"}].map(m=><article className="metric-card" key={m.label}><p>{m.label}</p><strong>{m.value}</strong><small>{m.note}</small></article>)}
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
        <article className="panel" id="mortality-history"><div className="panel-heading"><div><p className="eyebrow">RECENT ACTIVITY</p><h3>{t.activity}</h3></div></div>
          {mortality.length === 0 ? <p className="empty-state">{t.empty}</p> : mortality.map(item=><div className="activity" key={item.id}><span className="activity-dot"/><div><strong>{item.count} {language === "en" ? "bird(s) recorded dead" : "sun mutu"}</strong><p>{item.note || (language === "en" ? "No additional note" : "Babu karin bayani")}</p></div><small>{item.date}</small></div>)}
        </article>
      </section>
      <section className="panel feed-panel" id="feed"><div className="panel-heading"><div><p className="eyebrow">{language === "en" ? "FEED TRACKING" : "BIBIYAR ABINCI"}</p><h3>{t.feedTitle}</h3></div><span className="pill">{totalFeedKg} kg</span></div><p className="feed-description">{t.feedDesc}</p><button className="primary-button" onClick={() => setShowFeedForm(!showFeedForm)}>{showFeedForm ? t.cancel : "+ " + t.addFeed}</button>{showFeedForm && <div className="feed-form"><label>{t.feedType}<select value={feedType} onChange={e=>setFeedType(e.target.value)}><option value="Starter">Starter</option><option value="Grower">Grower</option><option value="Finisher">Finisher</option><option value="Other">Other</option></select></label><label>{t.feedKg}<input type="number" min="0.1" step="0.1" value={feedKg} onChange={e=>setFeedKg(e.target.value)}/></label><label>{t.feedNote}<input value={feedNote} onChange={e=>setFeedNote(e.target.value)} placeholder={t.feedHint}/></label><button className="primary-button" onClick={()=>{const kg=Number(feedKg);if(!Number.isFinite(kg)||kg<=0)return;setFeedRecords(items=>[{id:Date.now(),type:feedType,kg,note:feedNote.trim(),date:new Date().toLocaleDateString()},...items]);setFeedKg("1");setFeedNote("");setShowFeedForm(false);}}>{t.saveFeed}</button></div>}{feedRecords.length===0?<p className="empty-state">{t.noFeed}</p>:feedRecords.map(item=><div className="activity" key={item.id}><span className="activity-dot"/><div><strong>{item.type} — {item.kg} kg</strong><p>{item.note||"—"}</p></div><small>{item.date}</small></div>)}</section>


      <section className="panel health-panel" id="health">
        <div className="panel-heading"><div><p className="eyebrow">{language === "en" ? "FLOCK WELLNESS" : "LAFIYAR KAJI"}</p><h3>{language === "en" ? "Health & treatment records" : "Bayanan lafiya da magani"}</h3></div><span className="pill">{healthRecords.length} {language === "en" ? "records" : "bayanan"}</span></div>
        <p className="feed-description">{language === "en" ? "Track vaccinations, medicines, symptoms and health observations." : "Bibiyi allurai, magunguna, alamomin rashin lafiya da lura da kaji."}</p>
        <button className="primary-button" onClick={() => setShowHealthForm(!showHealthForm)}>{showHealthForm ? t.cancel : "+ " + (language === "en" ? "Add health record" : "Ƙara bayanin lafiya")}</button>
        {showHealthForm && <div className="health-form">
          <label>{language === "en" ? "Record type" : "Nau’in bayani"}<select value={healthCategory} onChange={e=>setHealthCategory(e.target.value)}><option>Vaccination</option><option>Medication</option><option>Symptoms</option><option>Observation</option><option>Vet visit</option></select></label>
          <label>{language === "en" ? "Medicine / vaccine / subject" : "Magani / allura / abin lura"}<input value={healthProduct} onChange={e=>setHealthProduct(e.target.value)} placeholder={language === "en" ? "Enter product or subject" : "Rubuta sunan magani ko abin lura"}/></label>
          <label>{language === "en" ? "Details" : "Cikakken bayani"}<input value={healthNote} onChange={e=>setHealthNote(e.target.value)} placeholder={language === "en" ? "Dose, symptoms or observations" : "Adadi, alamomi ko lura"}/></label>
          <button className="primary-button" onClick={()=>{if(!healthProduct.trim()&&!healthNote.trim())return;setHealthRecords(items=>[{id:Date.now(),category:healthCategory,product:healthProduct.trim(),note:healthNote.trim(),date:new Date().toLocaleDateString()},...items]);setHealthProduct("");setHealthNote("");setShowHealthForm(false);}}>{language === "en" ? "Save health record" : "Ajiye bayanin lafiya"}</button>
        </div>}
        {healthRecords.length===0 ? <p className="empty-state">{language === "en" ? "No health records yet." : "Babu bayanan lafiya tukuna."}</p> : healthRecords.map(item=><div className="activity" key={item.id}><span className="activity-dot"/><div><strong>{item.category}: {item.product || (language === "en" ? "Observation" : "Lura")}</strong><p>{item.note || "—"}</p></div><small>{item.date}</small></div>)}
        <p className="health-disclaimer">{language === "en" ? "Health records help you track care; they do not replace advice from a qualified poultry veterinarian." : "Bayanan nan na taimakawa wajen bibiyar kulawa; ba su maye gurbin shawarar likitan dabbobi ba."}</p>
      </section>
      <section className="panel weight-panel" id="weight">
        <div className="panel-heading"><div><p className="eyebrow">{language === "en" ? "GROWTH MONITORING" : "BIBIYAR GIRMA"}</p><h3>{language === "en" ? "Bird weight tracking" : "Bibiyar nauyin kaji"}</h3></div><span className="pill">{weightRecords.length} {language === "en" ? "checks" : "gwaje-gwaje"}</span></div>
        <p className="feed-description">{language === "en" ? "Enter the average weight of the birds sampled, in kilograms." : "Shigar da matsakaicin nauyin kajin da ka auna, da kilogram."}</p>
        <div className="weight-highlight"><div><span>{language === "en" ? "Latest average weight" : "Matsakaicin nauyi na ƙarshe"}</span><strong>{latestWeight !== undefined ? latestWeight + " kg" : "—"}</strong></div><div><span>{language === "en" ? "Change from previous check" : "Bambanci da awo na baya"}</span><strong className={weightChange === null ? "" : weightChange >= 0 ? "positive-value" : "negative-value"}>{weightChange === null ? "—" : (weightChange > 0 ? "+" : "") + weightChange.toFixed(2) + " kg"}</strong></div></div>
        <button className="primary-button" onClick={()=>setShowWeightForm(!showWeightForm)}>{showWeightForm ? t.cancel : "+ " + (language === "en" ? "Record weight" : "Rubuta nauyi")}</button>
        {showWeightForm && <div className="weight-form"><label>{language === "en" ? "Average weight (kg)" : "Matsakaicin nauyi (kg)"}<input type="number" min="0.01" step="0.01" value={weightKg} onChange={e=>setWeightKg(e.target.value)} placeholder="e.g. 0.75"/></label><label>{language === "en" ? "Note (optional)" : "Bayani (ba dole ba)"}<input value={weightNote} onChange={e=>setWeightNote(e.target.value)} placeholder={language === "en" ? "Sample size or age of birds" : "Adadin kajin da aka auna ko shekarunsu"}/></label><button className="primary-button" onClick={()=>{const kg=Number(weightKg);if(!Number.isFinite(kg)||kg<=0)return;setWeightRecords(items=>[{id:Date.now(),averageKg:kg,note:weightNote.trim(),date:new Date().toLocaleDateString()},...items]);setWeightKg("");setWeightNote("");setShowWeightForm(false);}}>{language === "en" ? "Save weight" : "Ajiye nauyi"}</button></div>}
        {weightRecords.length===0 ? <p className="empty-state">{language === "en" ? "No weight checks recorded yet." : "Ba a rubuta awo ba tukuna."}</p> : weightRecords.map(item=><div className="activity" key={item.id}><span className="activity-dot"/><div><strong>{item.averageKg} kg {language === "en" ? "average" : "matsakaici"}</strong><p>{item.note || "—"}</p></div><small>{item.date}</small></div>)}
      </section>
      <section className="panel finance-panel" id="finance">
        <div className="panel-heading"><div><p className="eyebrow">{language === "en" ? "BUSINESS TRACKING" : "BINCIKEN KASUWANCI"}</p><h3>{t.financeTitle}</h3></div><span className="pill">{t.saved}</span></div>
        <p className="feed-description">{t.financeDesc}</p>
        <div className="finance-summary">
          <div><span>{t.totalExpenses}</span><strong>₦{totalExpenses.toLocaleString()}</strong></div>
          <div><span>{t.totalSales}</span><strong>₦{totalSales.toLocaleString()}</strong></div>
          <div><span>{t.net}</span><strong className={netResult >= 0 ? "positive-value" : "negative-value"}>₦{netResult.toLocaleString()}</strong></div>
        </div>
        <p className="finance-note">{t.baseCost}</p>
        <button className="primary-button" onClick={() => setShowFinanceForm(!showFinanceForm)}>{showFinanceForm ? t.cancel : "+ " + t.addFinance}</button>
        {showFinanceForm && <div className="finance-form">
          <label>{t.kind}<select value={financeKind} onChange={e=>setFinanceKind(e.target.value as "expense" | "sale")}><option value="expense">{t.expense}</option><option value="sale">{t.sale}</option></select></label>
          <label>{t.amount}<input type="number" min="1" step="1" value={financeAmount} onChange={e=>setFinanceAmount(e.target.value)} placeholder="0"/></label>
          <label>{t.description}<input value={financeDescription} onChange={e=>setFinanceDescription(e.target.value)} placeholder={t.descriptionHint}/></label>
          <button className="primary-button" onClick={() => { const amount=Number(financeAmount); if(!Number.isFinite(amount)||amount<=0)return; setFinanceRecords(items=>[{id:Date.now(),kind:financeKind,amount,description:financeDescription.trim(),date:new Date().toLocaleDateString()},...items]);setFinanceAmount("");setFinanceDescription("");setShowFinanceForm(false); }}>{t.saveFinance}</button>
        </div>}
        {financeRecords.length===0 ? <p className="empty-state">{t.noFinance}</p> : financeRecords.map(item=><div className="activity" key={item.id}><span className="activity-dot"/><div><strong>{item.kind==="expense" ? "−" : "+"} ₦{item.amount.toLocaleString()} · {item.kind==="expense" ? t.expense : t.sale}</strong><p>{item.description || "—"}</p></div><small>{item.date}</small></div>)}
      </section>
      <section className="next-step" id="ai"><div><span className="sparkle">✧</span><div><strong>{t.ai}</strong><p>{t.aiText}</p></div></div><span className="coming-soon">{t.planned}</span></section>
      <footer>Almukh Broiler Manager <span>•</span> NDE Cloud & AI Solutions Capstone</footer>
    </section>
  </main>;
}
