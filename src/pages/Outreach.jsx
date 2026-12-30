
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaInstagram,
  FaWhatsapp,
  FaFacebook,
  FaTiktok,
  FaEnvelope,
  FaGlobe,
  FaPlus,
  FaPenToSquare,
  FaCopy,
  FaTrash,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import API_BASE from "../config/api";
<<<<<<< HEAD
=======
import { generateOutreachMessage } from "../services/geminiAI";
import { FiZap } from "react-icons/fi";
>>>>>>> bec021a (gool)

const empty = {
  name: "",
  channel: "instagram",
  subject: "",
  body: "",
  language: "en",
};

const channels = [
  { value: "instagram", label: "Instagram" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
  { value: "facebook", label: "Facebook" },
  { value: "tiktok", label: "TikTok" },
  { value: "other", label: "Other" },
];

const languages = [
  { value: "ar", label: "العربية", dir: "rtl" },
  { value: "en", label: "English", dir: "ltr" },
  { value: "fr", label: "Français", dir: "ltr" },
  { value: "es", label: "Español", dir: "ltr" },
  { value: "de", label: "Deutsch", dir: "ltr" },
  { value: "pt", label: "Português", dir: "ltr" },
  { value: "it", label: "Italiano", dir: "ltr" },
  { value: "tr", label: "Türkçe", dir: "ltr" },
];

const channelMeta = {
  instagram: { Icon: FaInstagram, className: "instagram" },
  whatsapp: { Icon: FaWhatsapp, className: "whatsapp" },
  facebook: { Icon: FaFacebook, className: "facebook" },
  tiktok: { Icon: FaTiktok, className: "tiktok" },
  email: { Icon: FaEnvelope, className: "email" },
  other: { Icon: FaGlobe, className: "other" },
};

function normalizeWhatsAppNumber(value, country = "") {
  if (!value) return "";
  let raw = String(value).trim();

  // Accept a number or a WhatsApp URL containing ?phone=...
  try {
    if (/^https?:\/\//i.test(raw)) {
      const parsed = new URL(raw);
      raw = parsed.searchParams.get("phone") || parsed.pathname.split("/").filter(Boolean).pop() || "";
    }
  } catch {
    // Fall back to extracting digits from the supplied value.
  }

  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);

  // Convert common national-format numbers when the lead's country is known.
  const countryKey = String(country).trim().toLowerCase();
  const dialCodes = {
    morocco: "212", maroc: "212", ma: "212",
    spain: "34", espana: "34", españa: "34", es: "34",
    france: "33", fr: "33",
    germany: "49", de: "49",
    "united kingdom": "44", uk: "44", gb: "44",
    ireland: "353", ie: "353",
    poland: "48", pl: "48",
    "czech republic": "420", czechia: "420", cz: "420",
    "united states": "1", usa: "1", us: "1",
    canada: "1", ca: "1",
    portugal: "351", pt: "351",
    italy: "39", it: "39",
    turkey: "90", tr: "90",
  };
  const dialCode = dialCodes[countryKey];
  if (dialCode && digits.startsWith("0")) digits = dialCode + digits.slice(1);
  else if (!dialCode && digits.startsWith("0")) return "";
  // wa.me requires the international country code and no leading "+" or "00".
  return digits;
}

function getMessageDirection(language) {
  return languages.find((item) => item.value === language)?.dir || "ltr";
}

const vars = [
  "name",
  "contactPerson",
  "email",
  "phone",
  "website",
  "instagram",
  "facebook",
  "tiktok",
  "whatsapp",
  "city",
  "country",
  "businessType",
  "notes",
];

function personalize(text, lead) {
  const values = {
    name: lead.companyName || "",
    companyName: lead.companyName || "",
    contactPerson: lead.contactPerson || "",
    email: lead.email || "",
    phone: lead.phone || "",
    website: lead.website || "",
    instagram: lead.instagram || "",
    facebook: lead.facebook || "",
    tiktok: lead.tiktok || "",
    whatsapp: lead.whatsapp || lead.phone || "",
    city: lead.city || "",
    country: lead.country || "",
    businessType: lead.type || "",
    notes: lead.notes || "",
  };

  return (text || "").replace(/{{\s*([\w]+)\s*}}/g, (m, k) => values[k] ?? m);
}

export default function Outreach() {
  const [templates, setTemplates] = useState([]);
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [busy, setBusy] = useState(false);
<<<<<<< HEAD
=======
  const [aiBusy, setAiBusy] = useState(false);
  const [aiGoal, setAiGoal] = useState("Introduce my business and start a professional conversation");
  const [aiAudience, setAiAudience] = useState("");
  const [aiTone, setAiTone] = useState("Professional and friendly");
  const [aiDetails, setAiDetails] = useState("");
>>>>>>> bec021a (gool)

  const headers = { withCredentials: true };

  const load = async () => {
    try {
      const [t, l] = await Promise.all([
        axios.get(`${API_BASE}/api/outreach/templates`, headers),
        axios.get(`${API_BASE}/api/outreach/leads`, headers),
      ]);

      setTemplates(t.data);
      setLeads(l.data);
    } catch (e) {
      toast.error(
        e.response?.data?.error || "Could not load outreach data"
      );
    }
  };

  useEffect(() => {
    load();
  }, []);

  const lead = leads.find((x) => x._id === selectedLead);
  const template = templates.find((x) => x._id === selectedTemplate);

  const preview = useMemo(
    () =>
      lead && template
        ? personalize(template.body, lead)
        : personalize(form.body, lead || {}),
    [lead, template, form.body]
  );
  const previewLanguage = template?.language || form.language || "en";
  const previewDir = getMessageDirection(previewLanguage);

  const filtered = templates.filter(
    (t) =>
      (filter === "all" || t.channel === filter) &&
      t.name.toLowerCase().includes(search.toLowerCase())
  );

  const openNew = () => {
    setForm(empty);
    setSelectedTemplate("");
    setEditing(true);
  };

  const openEdit = (t) => {
    setForm({
      name: t.name,
      channel: t.channel,
      subject: t.subject || "",
      body: t.body,
      language: t.language || "en",
    });

    setSelectedTemplate(t._id);
    setEditing(true);
  };

<<<<<<< HEAD
=======
  const createWithAI = async () => {
    setAiBusy(true);
    try {
      const generated = await generateOutreachMessage({
        channel: form.channel,
        language: form.language || "en",
        goal: aiGoal,
        audience: aiAudience,
        tone: aiTone,
        details: aiDetails,
        lead: lead || null,
      });

      let body = generated.trim();
      let subject = form.subject || "";
      if (form.channel === "email") {
        const match = body.match(/^Subject:\s*(.+)\r?\n/i);
        if (match) {
          subject = match[1].trim();
          body = body.slice(match[0].length).trim();
        }
      }

      setForm((prev) => ({
        ...prev,
        name: prev.name.trim() || `AI ${channels.find((c) => c.value === prev.channel)?.label || "Outreach"} template`,
        subject,
        body,
      }));
      toast.success("Message generated. Review and edit it before saving.");
    } catch (e) {
      toast.error(e.message || "Could not generate message");
    } finally {
      setAiBusy(false);
    }
  };

>>>>>>> bec021a (gool)
  const save = async (e) => {
    e.preventDefault();
    setBusy(true);

    try {
      if (
        selectedTemplate &&
        templates.some((t) => t._id === selectedTemplate && editing)
      ) {
        await axios.put(
          `${API_BASE}/api/outreach/templates/${selectedTemplate}`,
          form,
          headers
        );
      } else {
        const r = await axios.post(
          `${API_BASE}/api/outreach/templates`,
          form,
          headers
        );

        setSelectedTemplate(r.data._id);
      }

      toast.success("Template saved");
      setEditing(false);
      await load();
    } catch (e) {
      toast.error(e.response?.data?.error || "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const copyMessage = async () => {
    if (!lead || !template) {
      return toast.error("Select a lead and template first");
    }

    try {
      const message = personalize(template.body, lead);

      await navigator.clipboard.writeText(message);

      await axios.post(
        `${API_BASE}/api/outreach/leads/${lead._id}/history`,
        {
          templateName: template.name,
          channel: template.channel,
          message,
          status: "contacted",
        },
        headers
      );

      toast.success("Personalized message copied and usage recorded");
      await load();
    } catch (e) {
      toast.error(
        "Copy or history recording failed. Copy the text manually if needed."
      );
    }
  };

  const duplicate = async (t) => {
    try {
      await axios.post(
        `${API_BASE}/api/outreach/templates/${t._id}/duplicate`,
        {},
        headers
      );

      toast.success("Template duplicated");
      load();
    } catch (e) {
      toast.error("Duplicate failed");
    }
  };

  const remove = async (t) => {
    if (!confirm(`Delete template “${t.name}”?`)) return;

    try {
      await axios.delete(
        `${API_BASE}/api/outreach/templates/${t._id}`,
        headers
      );

      toast.success("Deleted");
      load();

      if (selectedTemplate === t._id) {
        setSelectedTemplate("");
      }
    } catch (e) {
      toast.error("Delete failed");
    }
  };

  const openChannel = () => {
    if (!lead || !template) return;

    const target = template.channel;
    let url = "";

    if (target === "instagram") {
      url = lead.instagram || "https://www.instagram.com/";
    } else if (target === "facebook") {
      url = lead.facebook || "https://www.facebook.com/";
    } else if (target === "tiktok") {
      url = lead.tiktok || "https://www.tiktok.com/";
    } else if (target === "whatsapp") {
      const n = normalizeWhatsAppNumber(lead.whatsapp || lead.phone, lead.country);
      if (!n) {
        toast.error("Add a WhatsApp number with its international country code (for example, +212...).");
        return;
      }
      url = `https://wa.me/${n}`;
    } else if (target === "email") {
      url = lead.email
        ? `mailto:${lead.email}?subject=${encodeURIComponent(template.subject || "")}`
        : "mailto:";
    } else {
      url = lead.website || "";
    }

    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      toast.error("No saved contact link for this channel");
    }
  };

  return (
    <div className="outreach-page">
      <style>{`
        .outreach-page {
          color: #172033;
          max-width: 1400px;
          margin: auto;
        }

        .outreach-page * {
          box-sizing: border-box;
        }

        .outreach-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 18px;
          margin-bottom: 22px;
        }

        .outreach-head h1 {
          margin: 0;
          font-size: 28px;
        }

        .outreach-card {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 18px;
          padding: 22px;
          margin: 16px 0;
          box-shadow: 0 4px 16px #0f172a08;
        }

        .outreach-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .outreach-page input,
        .outreach-page select,
        .outreach-page textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid #dbe2ea;
          border-radius: 10px;
          font: inherit;
          background: white;
        }

        .outreach-page textarea {
          min-height: 190px;
          resize: vertical;
        }

        .outreach-page label {
          display: block;
          font-size: 13px;
          font-weight: 650;
          margin: 12px 0 7px;
        }

        .outreach-btn {
          border: 0;
          border-radius: 11px;
          background: linear-gradient(135deg, #6258e8, #4f46e5);
          color: white;
          padding: 11px 15px;
          font-weight: 650;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 42px;
          box-shadow: 0 5px 12px #4f46e526;
          transition: transform .18s ease, box-shadow .18s ease, background .18s ease;
        }

        .outreach-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 8px 18px #4f46e533;
        }

        .outreach-btn:disabled {
          opacity: .48;
          cursor: not-allowed;
          box-shadow: none;
        }

        .outreach-btn svg, .outreach-channel-link svg { flex: 0 0 auto; }

        .outreach-btn.secondary {
          background: #f8fafc;
          color: #334155;
          border: 1px solid #e2e8f0;
          box-shadow: none;
        }

        .outreach-btn.danger {
          background: #fff1f2;
          color: #be123c;
          border: 1px solid #ffe4e6;
          box-shadow: none;
        }

        .outreach-channel-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          color: #475569;
          background: #fff;
          text-decoration: none;
          font-size: 13px;
          font-weight: 650;
          transition: .18s ease;
        }
        .outreach-channel-link:hover { transform: translateY(-1px); border-color: #c7d2fe; background: #f8faff; }
        .outreach-channel-link.whatsapp { color: #15803d; background: #f0fdf4; border-color: #dcfce7; }
        .outreach-channel-link.instagram { color: #c026d3; }
        .outreach-channel-link.facebook { color: #2563eb; }
        .outreach-channel-link.tiktok { color: #111827; }
        .outreach-channel-link.email { color: #475569; }
        .outreach-channel-link.other { color: #4f46e5; }

        .outreach-preview[dir="rtl"] {
          text-align: right;
          direction: rtl;
          unicode-bidi: plaintext;
          font-family: inherit;
        }
        .outreach-preview[dir="ltr"] {
          text-align: left;
          direction: ltr;
          unicode-bidi: plaintext;
        }

        .outreach-btn.secondary {
          background: #f1f5f9;
          color: #334155;
        }

        .outreach-btn.danger {
          background: #fee2e2;
          color: #b91c1c;
        }

        .outreach-template {
          border: 1px solid #e2e8f0;
          border-radius: 13px;
          padding: 15px;
          display: flex;
          gap: 12px;
          justify-content: space-between;
          align-items: center;
          margin: 10px 0;
        }

        .outreach-template.selected {
          border-color: #6366f1;
          background: #eef2ff;
        }

        .outreach-actions {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .outreach-preview {
          white-space: pre-wrap;
          min-height: 150px;
          background: #f8fafc;
          padding: 16px;
          border-radius: 12px;
          line-height: 1.7;
        }

        .outreach-variable {
          display: inline-block;
          background: #eef2ff;
          color: #4338ca;
          padding: 5px 8px;
          border-radius: 7px;
          margin: 4px;
          font-size: 12px;
          cursor: pointer;
        }

        @media(max-width:850px) {
          .outreach-grid {
            grid-template-columns: 1fr;
          }

          .outreach-head {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <div className="outreach-head">
        <div>
          <h1>Outreach Message Library</h1>
          <p style={{ color: "#64748b" }}>
            Create reusable, personalized messages for your leads.
          </p>
        </div>

        <button className="outreach-btn" onClick={openNew}>
          <FaPlus /> New template
        </button>
      </div>

      <div className="outreach-grid">
        <section className="outreach-card">
          <h2>Saved templates</h2>

          <input
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <label>Channel</label>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All channels</option>

            {channels.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          {filtered.map((t) => (
            <div
              key={t._id}
              className={`outreach-template ${
                selectedTemplate === t._id ? "selected" : ""
              }`}
            >
              <div
                onClick={() => setSelectedTemplate(t._id)}
                style={{ cursor: "pointer", flex: 1 }}
              >
                <strong>{t.name}</strong>

                <div style={{ color: "#64748b", fontSize: 13, display: "flex", alignItems: "center", gap: 7, marginTop: 5 }}>
                  {(() => {
                    const meta = channelMeta[t.channel] || channelMeta.other;
                    return <><meta.Icon size={14} /><span>{channels.find((c) => c.value === t.channel)?.label}</span><span>·</span><span>{languages.find((l) => l.value === (t.language || "en"))?.label || "English"}</span></>;
                  })()}
                </div>
              </div>

              <div className="outreach-actions">
                <button
                  className="outreach-btn secondary"
                  onClick={() => openEdit(t)}
                >
                  <FaPenToSquare /> Edit
                </button>

                <button
                  className="outreach-btn secondary"
                  onClick={() => duplicate(t)}
                >
                  <FaCopy /> Copy
                </button>

                <button
                  className="outreach-btn danger"
                  onClick={() => remove(t)}
                >
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          ))}

          {!filtered.length && (
            <p style={{ color: "#64748b" }}>No templates yet.</p>
          )}
        </section>

        <section className="outreach-card">
          <h2>Personalize for a lead</h2>

          <label>Choose Lead</label>

          <select
            value={selectedLead}
            onChange={(e) => setSelectedLead(e.target.value)}
          >
            <option value="">Select a lead</option>

            {leads.map((l) => (
              <option key={l._id} value={l._id}>
                {l.companyName} {l.email ? `— ${l.email}` : ""}
              </option>
            ))}
          </select>

          <label>Choose template</label>

          <select
            value={selectedTemplate}
            onChange={(e) => setSelectedTemplate(e.target.value)}
          >
            <option value="">Select a template</option>

            {templates.map((t) => (
              <option key={t._id} value={t._id}>
                {t.name} ({t.channel})
              </option>
            ))}
          </select>

          {lead && (
            <div style={{ fontSize: 13, color: "#64748b", margin: "12px 0" }}>
              Contact links:{" "}
              {[lead.instagram, lead.whatsapp || lead.phone, lead.email, lead.website]
                .filter(Boolean).length
                ? "available"
                : "none saved"}
            </div>
          )}

          <label>Personalized preview</label>

          <div className="outreach-preview" dir={previewDir} lang={previewLanguage}>
            {preview || "Select a lead and a template to preview."}
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
            <button
              className="outreach-btn"
              onClick={copyMessage}
              disabled={!lead || !template}
            >
              <FaCopy /> Copy personalized message
            </button>

            <button
              className="outreach-btn secondary"
              onClick={openChannel}
              disabled={!lead || !template}
            >
              <FaArrowUpRightFromSquare /> Open contact channel
            </button>
          </div>

          {lead && (
            <div className="outreach-actions" style={{ marginTop: 10 }}>
              {lead.instagram && (
                <a className="outreach-channel-link instagram" href={lead.instagram} target="_blank" rel="noreferrer">
                  <FaInstagram /> Instagram
                </a>
              )}

              {lead.facebook && (
                <a className="outreach-channel-link facebook" href={lead.facebook} target="_blank" rel="noreferrer">
                  <FaFacebook /> Facebook
                </a>
              )}

              {lead.tiktok && (
                <a className="outreach-channel-link tiktok" href={lead.tiktok} target="_blank" rel="noreferrer">
                  <FaTiktok /> TikTok
                </a>
              )}

              {(lead.whatsapp || lead.phone) && (() => {
                const number = normalizeWhatsAppNumber(lead.whatsapp || lead.phone, lead.country);
                return number ? (
                  <a className="outreach-channel-link whatsapp" href={`https://wa.me/${number}`} target="_blank" rel="noreferrer">
                    <FaWhatsapp /> WhatsApp
                  </a>
                ) : null;
              })()}

              {lead.email && <a className="outreach-channel-link email" href={`mailto:${lead.email}`}><FaEnvelope /> Email</a>}
            </div>
          )}
        </section>
      </div>

      {editing && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#0f172a88",
            zIndex: 2000,
            display: "grid",
            placeItems: "center",
            padding: 15,
          }}
        >
          <form
            className="outreach-card"
            style={{
              width: "min(750px,100%)",
              maxHeight: "95vh",
              overflow: "auto",
            }}
            onSubmit={save}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h2>{selectedTemplate ? "Edit template" : "New template"}</h2>

              <button
                type="button"
                className="outreach-btn secondary"
                onClick={() => setEditing(false)}
              >
                Close
              </button>
            </div>

<<<<<<< HEAD
=======
            <section style={{background:"linear-gradient(120deg,#f3f2ff,#f0f9ff)",border:"1px solid #e0e7ff",borderRadius:14,padding:15,margin:"12px 0 18px"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,color:"#3730a3",fontWeight:800}}>
                <FiZap /> Generate with Gemini AI
              </div>
              <p style={{fontSize:12,color:"#64748b",lineHeight:1.6,margin:"6px 0 10px"}}>
                Describe the purpose and audience. Gemini writes a channel-appropriate message in your selected language. The selected lead is used as context when available.
              </p>
              <label>What do you want to achieve?</label>
              <input value={aiGoal} onChange={(e)=>setAiGoal(e.target.value)} placeholder="e.g. Offer our services, apply for a job, request a meeting..." />
              <label>Target person / audience (optional)</label>
              <input value={aiAudience} onChange={(e)=>setAiAudience(e.target.value)} placeholder="e.g. Hotel manager, restaurant owner, recruiter..." />
              <label>Writing tone</label>
              <select value={aiTone} onChange={(e)=>setAiTone(e.target.value)}>
                <option>Professional and friendly</option>
                <option>Formal and respectful</option>
                <option>Confident and persuasive</option>
                <option>Warm and conversational</option>
                <option>Short and direct</option>
              </select>
              <label>Extra instructions (optional)</label>
              <textarea rows={2} style={{minHeight:70}} value={aiDetails} onChange={(e)=>setAiDetails(e.target.value)} placeholder="Mention an offer, experience, service, call to action, or anything to include..." />
              <button type="button" className="outreach-btn" style={{marginTop:10}} onClick={createWithAI} disabled={aiBusy}>
                <FiZap /> {aiBusy ? "Generating..." : "Generate message"}
              </button>
            </section>

>>>>>>> bec021a (gool)
            <label>Template name</label>

            <input
              required
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <label>Channel</label>

            <select
              value={form.channel}
              onChange={(e) =>
                setForm({ ...form, channel: e.target.value })
              }
            >
              {channels.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>

            <label>Message language</label>
            <select
              value={form.language || "en"}
              onChange={(e) => setForm({ ...form, language: e.target.value })}
            >
              {languages.map((language) => (
                <option key={language.value} value={language.value}>{language.label}</option>
              ))}
            </select>

            {form.channel === "email" && (
              <>
                <label>Email subject</label>

                <input
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                />
              </>
            )}

            <label>Message</label>

            <textarea
              required
              value={form.body}
              onChange={(e) =>
                setForm({ ...form, body: e.target.value })
              }
            />

            <div>
              <strong>Insert variable:</strong>

              {vars.map((v) => (
                <span
                  className="outreach-variable"
                  key={v}
                  onClick={() =>
                    setForm({
                      ...form,
                      body: form.body + `{{${v}}}`,
                    })
                  }
                >
                  {`{{${v}}}`}
                </span>
              ))}
            </div>

            <div
              className="outreach-preview"
              style={{ marginTop: 14 }}
              dir={getMessageDirection(form.language)}
              lang={form.language || "en"}
            >
              {lead
                ? personalize(form.body, lead)
                : "Select a lead on the right to preview variables."}
            </div>

            <button
              className="outreach-btn"
              style={{ marginTop: 15 }}
              disabled={busy}
            >
              {busy ? "Saving..." : "Save template"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
