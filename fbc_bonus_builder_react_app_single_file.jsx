import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, Plus, Trash2, Copy, Wand2, Rocket, FileText, Link as LinkIcon, Facebook, Mail, QrCode } from "lucide-react";

// Minimal shadcn/ui stand-ins (to keep this single-file & portable)
const Card = ({ className = "", children }) => (
  <div className={`rounded-2xl shadow-lg border border-gray-200 bg-white ${className}`}>{children}</div>
);
const CardContent = ({ className = "", children }) => (
  <div className={`p-5 ${className}`}>{children}</div>
);
const Button = ({ className = "", onClick, children, type = "button" }) => (
  <button type={type} onClick={onClick} className={`px-4 py-2 rounded-2xl shadow-sm border border-gray-200 hover:shadow transition ${className}`}>{children}</button>
);
const Input = ({ className = "", ...props }) => (
  <input {...props} className={`w-full px-3 py-2 border rounded-xl outline-none focus:ring focus:ring-indigo-200 ${className}`} />
);
const Textarea = ({ className = "", ...props }) => (
  <textarea {...props} className={`w-full px-3 py-2 border rounded-xl outline-none focus:ring focus:ring-indigo-200 ${className}`} />
);

export default function BonusBuilderApp() {
  const [brand, setBrand] = useState({
    offerName: "MMO Offer Engine",
    headline: "🔥 Turn Your Knowledge into a Cash‑Producing MMO Offer in 7 Days",
    subhead: "Even if you have zero audience or tech skills",
    heroVideo: "",
    themeColor: "#4f46e5",
    accentColor: "#06b6d4",
    supportEmail: "scott@the-cashcow.com",
    network: "WarriorPlus",
    disclaimer: "WarriorPlus is used to help manage the sale of products on this site. While WarriorPlus helps facilitate the sale, all payments are made directly to the product vendor and NOT WarriorPlus. Thus, all product questions, support inquiries and/or refund requests must be sent to the vendor.",
    proofBadge: "30‑Day Action‑Backed Guarantee",
  });

  const [cta, setCta] = useState({
    buttonText: "Get Instant Access",
    checkoutUrl: "",
    fbDM: "",
    calendly: "",
    emailList: "",
    pixel: "",
  });

  const [bonuses, setBonuses] = useState([
    { title: "Bonus #1 – The 4‑Hour Newsletter Engine", value: "$197", desc: "A plug‑and‑play newsletter system designed to turn cold traffic warm in 48 hours.", img: "" },
  ]);

  const [faq, setFaq] = useState([
    { q: "How do I access the bonuses?", a: "Your bonus page unlocks instantly after purchase—bookmark it." },
    { q: "What if the vendor uses a different network?", a: "No problem. This generator supports WarriorPlus, JVZoo, and ClickBank delivery flow." },
  ]);

  const addBonus = () => setBonuses(prev => [...prev, { title: "", value: "", desc: "", img: "" }]);
  const removeBonus = (i) => setBonuses(prev => prev.filter((_, idx) => idx !== i));

  const addFaq = () => setFaq(prev => [...prev, { q: "", a: "" }]);
  const removeFaq = (i) => setFaq(prev => prev.filter((_, idx) => idx !== i));

  const fmtCurrency = (v) => v?.trim()?.startsWith("$") ? v : (v ? `$${v}` : "");

  const htmlOutput = useMemo(() => {
    const totalValue = bonuses.reduce((sum, b) => {
      const n = parseFloat((b.value || "").replace(/[^0-9.]/g, ""));
      return sum + (isNaN(n) ? 0 : n);
    }, 0);

    const bonusItems = bonuses.map((b, i) => `
      <div class="bonus">
        ${b.img ? `<img src="${b.img}" alt="${b.title}"/>` : ""}
        <div class="bonus-copy">
          <h3>${b.title || `Bonus #${i+1}`}</h3>
          <p>${b.desc || ""}</p>
          ${b.value ? `<div class="tag">Value: ${fmtCurrency(b.value)}</div>` : ""}
        </div>
      </div>
    `).join("\n");

    const faqItems = faq.map(f => `
      <details><summary>${f.q}</summary><div class="a">${f.a}</div></details>
    `).join("\n");

    const pixelCode = cta.pixel ? `<!-- Meta/Other Pixel -->\n${cta.pixel}` : "";

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${brand.offerName} – Bonus Page</title>
<style>
  :root { --theme:${brand.themeColor}; --accent:${brand.accentColor}; }
  body { font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Inter, Arial; margin:0; color:#111; background:#fafafa; }
  .wrap { max-width: 980px; margin: 0 auto; padding: 24px; }
  .hero { background: white; border:1px solid #e5e7eb; border-radius: 20px; padding: 28px; box-shadow: 0 10px 25px rgba(0,0,0,.04); }
  .badge { display:inline-block; background:var(--accent); color:white; padding:6px 10px; border-radius:999px; font-weight:600; font-size:12px; letter-spacing:.3px; }
  h1 { font-size: 32px; line-height:1.15; margin: 12px 0; }
  .sub { color:#374151; }
  .cta { display:flex; gap:12px; flex-wrap: wrap; margin-top: 16px; }
  .btn { background: var(--theme); color:white; padding: 14px 20px; border-radius: 14px; text-decoration:none; font-weight:700; display:inline-flex; align-items:center; gap:8px; }
  .secondary { background:#111; }
  .video { aspect-ratio: 16/9; background:#0f172a; border-radius:16px; overflow:hidden; margin-top: 16px; }
  .grid { display:grid; gap:16px; grid-template-columns: repeat(12, 1fr); margin-top: 28px; }
  .card { grid-column: span 12; background:white; border:1px solid #e5e7eb; border-radius: 20px; padding: 22px; }
  @media(min-width:900px){ .card.half { grid-column: span 6; } }
  .bonuses { display:flex; flex-direction: column; gap:16px; }
  .bonus { display:flex; gap:16px; align-items:flex-start; background:#f8fafc; border:1px dashed #cbd5e1; border-radius:16px; padding:16px; }
  .bonus img { width:120px; height:120px; object-fit:cover; border-radius:12px; border:1px solid #e5e7eb; background:white; }
  .bonus h3 { margin:0 0 6px; font-size:18px; }
  .tag { display:inline-block; background:#111; color:white; padding:4px 10px; border-radius:999px; font-size:12px; margin-top:8px; }
  .valuebox { background: #fff; border: 2px solid var(--theme); padding: 16px; border-radius: 16px; text-align:center; }
  .faq details { background:#fff; border:1px solid #e5e7eb; border-radius:12px; padding:10px 14px; }
  footer { color:#6b7280; font-size:12px; margin-top: 32px; }
</style>
${pixelCode}
</head>
<body>
  <div class="wrap">
    <section class="hero">
      <span class="badge">${brand.proofBadge}</span>
      <h1>${brand.headline}</h1>
      <p class="sub">${brand.subhead}</p>
      <div class="cta">
        ${cta.checkoutUrl ? `<a class="btn" href="${cta.checkoutUrl}" target="_blank" rel="nofollow">${cta.buttonText}</a>` : ""}
        ${cta.fbDM ? `<a class="btn secondary" href="${cta.fbDM}" target="_blank"><span>DM Me on Facebook</span></a>` : ""}
      </div>
      ${brand.heroVideo ? `<div class="video"><iframe width="100%" height="100%" src="${brand.heroVideo}" frameborder="0" allowfullscreen></iframe></div>` : ""}
    </section>

    <section class="grid">
      <div class="card">
        <h2>Here’s Everything You Get with <em>${brand.offerName}</em></h2>
        <div class="bonuses">${bonusItems}</div>
      </div>
      <div class="card half">
        <h3>Total Real‑World Value</h3>
        <div class="valuebox"><strong>$${totalValue.toLocaleString()}</strong></div>
        <p style="margin-top:8px;">Lock it in before this bonus stack closes.</p>
      </div>
      <div class="card half">
        <h3>Fast‑Action Access</h3>
        <ul>
          <li>Network: <strong>${brand.network}</strong></li>
          ${cta.emailList ? `<li>Bonus Delivery Email List: ${cta.emailList}</li>` : ""}
          ${cta.calendly ? `<li>Book a Strategy Call: <a href="${cta.calendly}">${cta.calendly}</a></li>` : ""}
        </ul>
      </div>
      <div class="card">
        <h3>FAQ</h3>
        <div class="faq">${faqItems}</div>
      </div>
      <div class="card">
        <h3>Support</h3>
        <p>Questions? Email <a href="mailto:${brand.supportEmail}">${brand.supportEmail}</a></p>
        <p style="font-size:12px; color:#6b7280; margin-top:8px;">${brand.disclaimer}</p>
      </div>
    </section>

    <footer>
      <p>© ${new Date().getFullYear()} ${brand.offerName}. All rights reserved.</p>
    </footer>
  </div>
</body>
</html>`;
  }, [brand, cta, bonuses, faq]);

  const downloadHtml = () => {
    const blob = new Blob([htmlOutput], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safeName = brand.offerName.replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "").toLowerCase();
    a.download = `${safeName}-bonus-page.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const copyHtml = async () => {
    try { await navigator.clipboard.writeText(htmlOutput); alert("HTML copied to clipboard."); } catch {}
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-6xl mx-auto p-6">
        <motion.h1 initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} className="text-3xl font-bold">FBC Bonus Builder</motion.h1>
        <p className="text-slate-600 mb-6">Generate a high-converting bonus delivery page for WarriorPlus/JVZoo/ClickBank in seconds. Exports as a self-contained HTML file you can host anywhere.</p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-7">
            <CardContent>
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2"><FileText className="h-5 w-5"/> Brand & Page Basics</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-slate-600">Offer Name</label>
                  <Input value={brand.offerName} onChange={e=>setBrand({...brand, offerName:e.target.value})} />
                </div>
                <div>
                  <label className="text-sm text-slate-600">Network</label>
                  <Input placeholder="WarriorPlus / JVZoo / ClickBank" value={brand.network} onChange={e=>setBrand({...brand, network:e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm text-slate-600">Headline</label>
                  <Input value={brand.headline} onChange={e=>setBrand({...brand, headline:e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm text-slate-600">Subhead</label>
                  <Input value={brand.subhead} onChange={e=>setBrand({...brand, subhead:e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm text-slate-600">Hero Video Embed (YouTube/Vimeo URL)</label>
                  <Input placeholder="https://www.youtube.com/embed/…" value={brand.heroVideo} onChange={e=>setBrand({...brand, heroVideo:e.target.value})} />
                </div>
                <div>
                  <label className="text-sm text-slate-600">Theme Color</label>
                  <Input type="color" value={brand.themeColor} onChange={e=>setBrand({...brand, themeColor:e.target.value})} />
                </div>
                <div>
                  <label className="text-sm text-slate-600">Accent Color</label>
                  <Input type="color" value={brand.accentColor} onChange={e=>setBrand({...brand, accentColor:e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm text-slate-600">Support Email</label>
                  <Input value={brand.supportEmail} onChange={e=>setBrand({...brand, supportEmail:e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm text-slate-600">Disclaimer</label>
                  <Textarea rows={3} value={brand.disclaimer} onChange={e=>setBrand({...brand, disclaimer:e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm text-slate-600">Proof/Guarantee Badge</label>
                  <Input value={brand.proofBadge} onChange={e=>setBrand({...brand, proofBadge:e.target.value})} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardContent>
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2"><Rocket className="h-5 w-5"/> Calls‑to‑Action & Tracking</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-slate-600">Checkout URL</label>
                  <Input placeholder="https://warriorplus.com/…" value={cta.checkoutUrl} onChange={e=>setCta({...cta, checkoutUrl:e.target.value})} />
                </div>
                <div>
                  <label className="text-sm text-slate-600 flex items-center gap-2"><Facebook className="h-4 w-4"/> Facebook DM Link</label>
                  <Input placeholder="https://m.me/yourprofile" value={cta.fbDM} onChange={e=>setCta({...cta, fbDM:e.target.value})} />
                </div>
                <div>
                  <label className="text-sm text-slate-600 flex items-center gap-2"><LinkIcon className="h-4 w-4"/> Calendly Link (optional)</label>
                  <Input placeholder="https://calendly.com/…" value={cta.calendly} onChange={e=>setCta({...cta, calendly:e.target.value})} />
                </div>
                <div>
                  <label className="text-sm text-slate-600 flex items-center gap-2"><Mail className="h-4 w-4"/> Bonus Delivery Email List (optional)</label>
                  <Input placeholder="you@list.com" value={cta.emailList} onChange={e=>setCta({...cta, emailList:e.target.value})} />
                </div>
                <div>
                  <label className="text-sm text-slate-600 flex items-center gap-2"><QrCode className="h-4 w-4"/> Pixel / Tracking Snippet</label>
                  <Textarea rows={3} placeholder="Paste your Meta/Google/Other pixel code here" value={cta.pixel} onChange={e=>setCta({...cta, pixel:e.target.value})} />
                </div>
                <div>
                  <label className="text-sm text-slate-600">CTA Button Text</label>
                  <Input value={cta.buttonText} onChange={e=>setCta({...cta, buttonText:e.target.value})} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-12">
            <CardContent>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-semibold flex items-center gap-2"><Wand2 className="h-5 w-5"/> Bonuses</h2>
                <Button className="bg-indigo-600 text-white" onClick={addBonus}><Plus className="h-4 w-4"/> Add Bonus</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {bonuses.map((b, i) => (
                  <div key={i} className="border rounded-2xl p-4 bg-white">
                    <div className="flex items-center justify-between">
                      <strong>Bonus #{i+1}</strong>
                      <button onClick={() => removeBonus(i)} className="p-1 text-red-600" title="Remove"><Trash2 className="h-4 w-4"/></button>
                    </div>
                    <label className="text-sm text-slate-600">Title</label>
                    <Input value={b.title} onChange={e=>setBonuses(prev=>prev.map((x,idx)=> idx===i?{...x,title:e.target.value}:x))} />
                    <label className="text-sm text-slate-600 mt-2 block">Value (e.g., $197)</label>
                    <Input value={b.value} onChange={e=>setBonuses(prev=>prev.map((x,idx)=> idx===i?{...x,value:e.target.value}:x))} />
                    <label className="text-sm text-slate-600 mt-2 block">Description</label>
                    <Textarea rows={3} value={b.desc} onChange={e=>setBonuses(prev=>prev.map((x,idx)=> idx===i?{...x,desc:e.target.value}:x))} />
                    <label className="text-sm text-slate-600 mt-2 block">Image URL (optional)</label>
                    <Input value={b.img} onChange={e=>setBonuses(prev=>prev.map((x,idx)=> idx===i?{...x,img:e.target.value}:x))} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-12">
            <CardContent>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-semibold">FAQ</h2>
                <Button className="bg-indigo-600 text-white" onClick={addFaq}><Plus className="h-4 w-4"/> Add FAQ</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {faq.map((f, i) => (
                  <div key={i} className="border rounded-2xl p-4 bg-white">
                    <label className="text-sm text-slate-600">Question</label>
                    <Input value={f.q} onChange={e=>setFaq(prev=>prev.map((x,idx)=> idx===i?{...x,q:e.target.value}:x))} />
                    <label className="text-sm text-slate-600 mt-2 block">Answer</label>
                    <Textarea rows={3} value={f.a} onChange={e=>setFaq(prev=>prev.map((x,idx)=> idx===i?{...x,a:e.target.value}:x))} />
                    <div className="text-right mt-2">
                      <Button className="text-red-600" onClick={()=>removeFaq(i)}><Trash2 className="h-4 w-4"/> Remove</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-12">
            <CardContent>
              <div className="flex flex-wrap items-center gap-3">
                <Button className="bg-black text-white" onClick={downloadHtml}><Download className="h-4 w-4"/> Download Bonus Page (.html)</Button>
                <Button className="" onClick={copyHtml}><Copy className="h-4 w-4"/> Copy HTML</Button>
              </div>
              <p className="text-slate-600 mt-3 text-sm">Host the downloaded HTML file on Netlify, GitHub Pages, Vercel, or your cPanel. Drop your checkout link and DM link, and you’re live.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
