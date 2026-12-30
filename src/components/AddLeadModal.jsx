import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { FiZap, FiClipboard, FiPlus, FiTrash2, FiSave, FiArrowLeft } from "react-icons/fi";
import API_BASE from "../config/api";
<<<<<<< HEAD

export default function AddLeadModal({
  onClose,
  fetchLeads,
  fetchStats
}) {

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] =
    useState({

      companyName: "",

      type: "",

      country: "",

      city: "",

      website: "",

      email: "",

      phone: "",

      contactPerson: "",

      position: "",

      desiredJob: "",

      contractType: "any",

      instagram: "", facebook: "", tiktok: "", whatsapp: "", outreachSource: "Instagram",
      notes: ""

    });

  const handleChange = (e) => {

    setForm(prev => ({
      ...prev,
      [e.target.name]:
        e.target.value
    }));

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      await axios.post(
        `${API_BASE}/api/job-leads`,
        form,
        {
          withCredentials: true
        }
      );

      fetchLeads();
      fetchStats();

      onClose();

    } catch (err) {

      console.error(err);

      alert(
        err.response?.data?.error ||
        "Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="modal-overlay">

      <div className="modal">

        <div className="modal-header">

          <h2>
            Add New Lead
          </h2>

          <button
            onClick={onClose}
          >
            ✕
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="lead-form"
        >

          <input
            name="companyName"
            placeholder="Hotel / Restaurant Name"
            value={form.companyName}
            onChange={handleChange}
            required
          />
         {/*
         <select
            name="type"
            value={form.type}
            onChange={handleChange}
          >

            <option value="hotel">
              Hotel
            </option>

            <option value="restaurant">
              Restaurant
            </option>
              

          </select>
         */}
          
          <input
  name="type"
  placeholder="Type (e.g. Hotel, Company, Agency)"
  value={form.type}
  onChange={handleChange}
  required
/>

          <input
            name="country"
            placeholder="Country"
            value={form.country}
            onChange={handleChange}
          />

          <input
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
          />

          <input
            name="website"
            placeholder="Website"
            value={form.website}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />

          <input name="instagram" placeholder="Instagram URL" value={form.instagram} onChange={handleChange} />
          <input name="facebook" placeholder="Facebook URL" value={form.facebook} onChange={handleChange} />
          <input name="tiktok" placeholder="TikTok URL" value={form.tiktok} onChange={handleChange} />
          <input name="whatsapp" placeholder="WhatsApp number or link" value={form.whatsapp} onChange={handleChange} />
          <input name="outreachSource" placeholder="Lead source (e.g. Instagram)" value={form.outreachSource} onChange={handleChange} />

          <input
            name="contactPerson"
            placeholder="Contact Person"
            value={form.contactPerson}
            onChange={handleChange}
          />

          <input
            name="position"
            placeholder="Position"
            value={form.position}
            onChange={handleChange}
          />

          <input
            name="desiredJob"
            placeholder="Desired Job"
            value={form.desiredJob}
            onChange={handleChange}
          />

          <select
            name="contractType"
            value={form.contractType}
            onChange={handleChange}
          >

            <option value="any">
              Any Contract
            </option>

            <option value="full_time">
              Full Time
            </option>

            <option value="part_time">
              Part Time
            </option>

            <option value="seasonal">
              Seasonal
            </option>

            <option value="internship">
              Internship
            </option>

          </select>

          <textarea
            rows={4}
            name="notes"
            placeholder="Notes"
            value={form.notes}
            onChange={handleChange}
          />

          <button
            type="submit"
            disabled={loading}
            className="save-btn"
          >
            {
              loading
                ? "Saving..."
                : "Save Lead"
            }
          </button>

        </form>

      </div>

    </div>

=======
import { extractLeadsFromText } from "../services/geminiAI";

const emptyLead = {
  companyName: "", type: "", country: "", city: "", website: "", email: "",
  phone: "", instagram: "", facebook: "", tiktok: "", whatsapp: "",
  outreachSource: "Manual", contactPerson: "", position: "", desiredJob: "",
  contractType: "any", notes: "",
};

const fieldGroups = [
  { title: "Basic information", fields: [
    ["companyName", "Name / Company / Employer", true],
    ["type", "Type (Hotel, Restaurant, Person...)", true],
    ["contactPerson", "Contact person"], ["position", "Position / Role"],
    ["desiredJob", "Job / Service / Opportunity"],
  ]},
  { title: "Location & contact", fields: [
    ["country", "Country"], ["city", "City"], ["email", "Email"],
    ["phone", "Phone"], ["website", "Website"],
  ]},
  { title: "Social profiles", fields: [
    ["instagram", "Instagram"], ["facebook", "Facebook"],
    ["tiktok", "TikTok"], ["whatsapp", "WhatsApp"],
    ["outreachSource", "Source"],
  ]},
];

export default function AddLeadModal({ onClose, fetchLeads, fetchStats }) {
  const [mode, setMode] = useState("manual");
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [form, setForm] = useState({ ...emptyLead });
  const [rawText, setRawText] = useState("");
  const [drafts, setDrafts] = useState([]);
  const [activeDraft, setActiveDraft] = useState(0);
  const [savingAll, setSavingAll] = useState(false);

  const updateForm = (name, value) => setForm((prev) => ({ ...prev, [name]: value }));
  const updateDraft = (index, name, value) => setDrafts((prev) =>
    prev.map((item, i) => i === index ? { ...item, [name]: value } : item)
>>>>>>> bec021a (gool)
  );

  const saveOne = async (lead) => {
    await axios.post(`${API_BASE}/api/job-leads`, lead, { withCredentials: true });
  };

  const refreshAndClose = async () => {
    await Promise.all([Promise.resolve(fetchLeads?.()), Promise.resolve(fetchStats?.())]);
    onClose();
  };

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await saveOne(form);
      toast.success("Lead saved successfully");
      await refreshAndClose();
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to save lead");
    } finally {
      setLoading(false);
    }
  };

  const handleExtract = async () => {
    if (!rawText.trim()) return toast.error("Paste profile, company, or job information first.");
    setAiLoading(true);
    try {
      const result = await extractLeadsFromText(rawText);
      setDrafts(result);
      setActiveDraft(0);
      toast.success(`${result.length} lead${result.length === 1 ? "" : "s"} extracted. Review before saving.`);
    } catch (err) {
      toast.error(err.message || "AI extraction failed");
    } finally {
      setAiLoading(false);
    }
  };

  const saveDraft = async (index) => {
    const lead = drafts[index];
    if (!lead?.companyName?.trim() || !lead?.type?.trim()) {
      return toast.error("Name and type are required before saving.");
    }
    setLoading(true);
    try {
      await saveOne(lead);
      setDrafts((prev) => prev.filter((_, i) => i !== index));
      setActiveDraft(0);
      toast.success("Lead saved");
      await Promise.all([Promise.resolve(fetchLeads?.()), Promise.resolve(fetchStats?.())]);
      if (drafts.length === 1) onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || "Could not save this lead");
    } finally {
      setLoading(false);
    }
  };

  const saveAllDrafts = async () => {
    const valid = drafts.filter((lead) => lead.companyName?.trim() && lead.type?.trim());
    if (!valid.length) return toast.error("There are no valid leads to save.");
    setSavingAll(true);
    let saved = 0;
    const failed = [];
    try {
      // Use the existing single-lead endpoint to preserve current server behavior and validation.
      for (let i = 0; i < valid.length; i += 1) {
        try {
          await saveOne(valid[i]);
          saved += 1;
        } catch (err) {
          failed.push(valid[i]);
        }
      }
      if (saved) {
        await Promise.all([Promise.resolve(fetchLeads?.()), Promise.resolve(fetchStats?.())]);
      }
      if (failed.length) {
        toast.error(`${saved} saved; ${failed.length} failed. Please review the remaining records and try again.`);
        setDrafts(failed);
      } else {
        toast.success(`${saved} leads saved successfully`);
        onClose();
      }
    } finally {
      setSavingAll(false);
    }
  };

  const active = drafts[activeDraft];

  return (
    <div className="modal-overlay ai-lead-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal ai-lead-modal">
        <style>{`
          .ai-lead-overlay{z-index:1500;overflow:auto;padding:22px}
          .ai-lead-modal{width:min(920px,100%);max-height:calc(100vh - 44px);overflow:auto;padding:0!important;border-radius:20px!important}
          .ai-lead-head{position:sticky;top:0;z-index:3;background:#fff;border-bottom:1px solid #e8edf5;padding:20px 24px;display:flex;justify-content:space-between;align-items:center;gap:12px}
          .ai-lead-head h2{margin:0;font-size:21px;color:#172033}.ai-lead-head p{margin:5px 0 0;color:#718096;font-size:13px}
          .ai-lead-close{border:0;background:#f1f5f9;border-radius:10px;width:36px;height:36px;cursor:pointer;font-size:18px}
          .ai-lead-tabs{display:flex;gap:8px;padding:16px 24px 0}
          .ai-lead-tab{border:1px solid #e2e8f0;background:#fff;color:#475569;border-radius:10px;padding:10px 14px;font-weight:700;cursor:pointer}
          .ai-lead-tab.active{background:#eef2ff;color:#4338ca;border-color:#c7d2fe}
          .ai-lead-content{padding:20px 24px 24px}
          .ai-lead-ai-intro{background:linear-gradient(120deg,#f3f2ff,#f0f9ff);border:1px solid #e0e7ff;border-radius:14px;padding:16px;margin-bottom:14px}
          .ai-lead-ai-intro strong{display:flex;align-items:center;gap:8px;color:#3730a3}.ai-lead-ai-intro p{margin:7px 0 0;color:#596579;font-size:13px;line-height:1.6}
          .ai-lead-modal textarea,.ai-lead-modal input,.ai-lead-modal select{width:100%;min-width:0;border:1px solid #dbe2ea;border-radius:10px;padding:11px 12px;font:inherit;background:#fff;color:#172033}
          .ai-lead-modal textarea:focus,.ai-lead-modal input:focus,.ai-lead-modal select:focus{outline:3px solid #6366f11c;border-color:#818cf8}
          .ai-lead-paste{min-height:190px;resize:vertical;line-height:1.55}
          .ai-lead-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:13px}
          .ai-lead-primary,.ai-lead-secondary{border:0;border-radius:10px;padding:11px 15px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}
          .ai-lead-primary{background:#5145e5;color:#fff}.ai-lead-secondary{background:#f1f5f9;color:#334155;border:1px solid #e2e8f0}
          .ai-lead-primary:disabled,.ai-lead-secondary:disabled{opacity:.55;cursor:not-allowed}
          .ai-lead-results{border:1px solid #e5eaf2;border-radius:14px;margin-top:18px;overflow:hidden}
          .ai-lead-results-head{padding:13px 15px;background:#f8fafc;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
          .ai-lead-records{display:flex;gap:7px;overflow:auto;padding:10px 12px;border-bottom:1px solid #edf0f5}
          .ai-lead-record{white-space:nowrap;border:1px solid #e2e8f0;background:white;border-radius:9px;padding:8px 11px;font-size:12px;cursor:pointer;color:#475569}
          .ai-lead-record.active{background:#eef2ff;border-color:#a5b4fc;color:#3730a3;font-weight:700}
          .ai-lead-fields{padding:15px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
          .ai-lead-field label{display:block;font-size:12px;font-weight:700;color:#526078;margin-bottom:6px}
          .ai-lead-field.full{grid-column:1/-1}.ai-lead-field textarea{min-height:88px;resize:vertical}
          .ai-lead-section{grid-column:1/-1;font-size:12px;font-weight:800;color:#4338ca;padding-top:7px;border-top:1px solid #edf0f5}
          .ai-lead-footer{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:14px 24px;border-top:1px solid #e8edf5;background:#fff}
          .ai-lead-hint{font-size:12px;color:#64748b}
          @media(max-width:600px){.ai-lead-content{padding:16px}.ai-lead-head{padding:16px}.ai-lead-tabs{padding:12px 16px 0}.ai-lead-fields{grid-template-columns:1fr}.ai-lead-field.full{grid-column:auto}.ai-lead-footer{padding:13px 16px}.ai-lead-actions>*{flex:1}}
        `}</style>

        <div className="ai-lead-head">
          <div><h2>Add new lead</h2><p>Enter information manually or let Gemini organize copied information.</p></div>
          <button type="button" className="ai-lead-close" onClick={onClose}>×</button>
        </div>

        <div className="ai-lead-tabs">
          <button type="button" className={`ai-lead-tab ${mode === "manual" ? "active" : ""}`} onClick={() => setMode("manual")}>Manual entry</button>
          <button type="button" className={`ai-lead-tab ${mode === "ai" ? "active" : ""}`} onClick={() => setMode("ai")}><FiZap /> AI smart import</button>
        </div>

        {mode === "manual" ? (
          <form className="lead-form ai-lead-content" onSubmit={handleManualSubmit}>
            {fieldGroups.map((group) => (
              <div key={group.title} style={{display:"contents"}}>
                <h3 style={{gridColumn:"1/-1",fontSize:13,color:"#4338ca",margin:"8px 0 0"}}>{group.title}</h3>
                {group.fields.map(([name, label, required]) => (
                  <input key={name} name={name} placeholder={label} value={form[name] || ""} required={!!required}
                    onChange={(e) => updateForm(name, e.target.value)} />
                ))}
              </div>
            ))}
            <select name="contractType" value={form.contractType} onChange={(e) => updateForm("contractType", e.target.value)}>
              <option value="any">Any contract</option><option value="full_time">Full time</option>
              <option value="part_time">Part time</option><option value="seasonal">Seasonal</option>
              <option value="internship">Internship</option>
            </select>
            <textarea rows={4} name="notes" placeholder="Notes, profile bio, services, job details..." value={form.notes} onChange={(e) => updateForm("notes", e.target.value)} />
            <button type="submit" className="ai-lead-primary" disabled={loading}><FiSave /> {loading ? "Saving..." : "Save lead"}</button>
          </form>
        ) : (
          <div className="ai-lead-content">
            <div className="ai-lead-ai-intro">
              <strong><FiZap /> Smart lead extraction with Gemini</strong>
              <p>Copy and paste raw text from Instagram, Facebook, Google Maps, LinkedIn, company websites, job ads, or multiple profiles together. Gemini separates records and maps the information to your lead fields. It does not visit or scrape those platforms; it analyzes only the text you paste.</p>
            </div>
            <textarea className="ai-lead-paste" value={rawText} onChange={(e) => setRawText(e.target.value)}
              placeholder={"Paste one or many profiles here...\n\nExample:\nHotel Atlas Marrakech\nEmail: contact@...\nInstagram: instagram.com/...\nLocation: Marrakech, Morocco\n\nRestaurant ..."} />
            <div className="ai-lead-actions">
              <button type="button" className="ai-lead-primary" onClick={handleExtract} disabled={aiLoading || !rawText.trim()}>
                <FiZap /> {aiLoading ? "Analyzing with Gemini..." : "Analyze & organize leads"}
              </button>
              <button type="button" className="ai-lead-secondary" onClick={() => {setRawText("");setDrafts([]);}} disabled={aiLoading}>Clear</button>
            </div>

            {!!drafts.length && (
              <div className="ai-lead-results">
                <div className="ai-lead-results-head">
                  <div><strong>{drafts.length} lead{drafts.length === 1 ? "" : "s"} detected</strong><div className="ai-lead-hint">Review and correct any field before saving.</div></div>
                  <button type="button" className="ai-lead-primary" onClick={saveAllDrafts} disabled={savingAll || loading}><FiSave /> {savingAll ? "Saving all..." : `Save all ${drafts.length}`}</button>
                </div>
                <div className="ai-lead-records">
                  {drafts.map((item, i) => <button type="button" key={`${item.companyName}-${i}`} className={`ai-lead-record ${activeDraft === i ? "active" : ""}`} onClick={() => setActiveDraft(i)}>
                    {i + 1}. {item.companyName || "Unnamed lead"}
                  </button>)}
                </div>
                {active && (
                  <div className="ai-lead-fields">
                    {fieldGroups.map((group) => (
                      <div key={group.title} style={{display:"contents"}}>
                        <div className="ai-lead-section">{group.title}</div>
                        {group.fields.map(([name, label, required]) => (
                          <div className="ai-lead-field" key={name}>
                            <label>{label}{required ? " *" : ""}</label>
                            <input value={active[name] || ""} required={!!required} onChange={(e) => updateDraft(activeDraft, name, e.target.value)} />
                          </div>
                        ))}
                      </div>
                    ))}
                    <div className="ai-lead-field">
                      <label>Contract type</label>
                      <select value={active.contractType || "any"} onChange={(e) => updateDraft(activeDraft, "contractType", e.target.value)}>
                        <option value="any">Any</option><option value="full_time">Full time</option><option value="part_time">Part time</option><option value="seasonal">Seasonal</option><option value="internship">Internship</option>
                      </select>
                    </div>
                    <div className="ai-lead-field full"><label>Notes / extracted context</label><textarea value={active.notes || ""} onChange={(e) => updateDraft(activeDraft, "notes", e.target.value)} /></div>
                  </div>
                )}
                <div className="ai-lead-footer">
                  <span className="ai-lead-hint">Saving uses your existing lead API. No new server endpoint is required.</span>
                  <div className="ai-lead-actions" style={{margin:0}}>
                    <button type="button" className="ai-lead-secondary" onClick={() => setDrafts((prev) => prev.filter((_, i) => i !== activeDraft))}><FiTrash2 /> Remove</button>
                    <button type="button" className="ai-lead-primary" disabled={loading || !active} onClick={() => saveDraft(activeDraft)}><FiSave /> {loading ? "Saving..." : "Save this lead"}</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
