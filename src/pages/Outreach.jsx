
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import API_BASE from "../config/api";

const empty = {
  name: "",
  channel: "instagram",
  subject: "",
  body: "",
};

const channels = [
  { value: "instagram", label: "Instagram" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
  { value: "facebook", label: "Facebook" },
  { value: "tiktok", label: "TikTok" },
  { value: "other", label: "Other" },
];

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
    });

    setSelectedTemplate(t._id);
    setEditing(true);
  };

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
      const n = (lead.whatsapp || lead.phone || "").replace(/\D/g, "");
      url = n ? `https://wa.me/${n}` : "https://web.whatsapp.com/";
    } else if (target === "email") {
      url = lead.email
        ? `mailto:${lead.email}?subject=${encodeURIComponent(
            template.subject || ""
          )}`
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
          border-radius: 10px;
          background: #4f46e5;
          color: white;
          padding: 11px 15px;
          font-weight: 650;
          cursor: pointer;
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
          ＋ New template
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

                <div style={{ color: "#64748b", fontSize: 13 }}>
                  {channels.find((c) => c.value === t.channel)?.label}
                </div>
              </div>

              <div className="outreach-actions">
                <button
                  className="outreach-btn secondary"
                  onClick={() => openEdit(t)}
                >
                  Edit
                </button>

                <button
                  className="outreach-btn secondary"
                  onClick={() => duplicate(t)}
                >
                  Copy
                </button>

                <button
                  className="outreach-btn danger"
                  onClick={() => remove(t)}
                >
                  Delete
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

          <div className="outreach-preview">
            {preview || "Select a lead and a template to preview."}
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
            <button
              className="outreach-btn"
              onClick={copyMessage}
              disabled={!lead || !template}
            >
              Copy personalized message
            </button>

            <button
              className="outreach-btn secondary"
              onClick={openChannel}
              disabled={!lead || !template}
            >
              Open contact channel
            </button>
          </div>

          {lead && (
            <div className="outreach-actions" style={{ marginTop: 10 }}>
              {lead.instagram && (
                <a href={lead.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              )}

              {lead.facebook && (
                <a href={lead.facebook} target="_blank" rel="noreferrer">
                  Facebook
                </a>
              )}

              {lead.tiktok && (
                <a href={lead.tiktok} target="_blank" rel="noreferrer">
                  TikTok
                </a>
              )}

              {(lead.whatsapp || lead.phone) && (
                <a
                  href={`https://wa.me/${(lead.whatsapp || lead.phone).replace(
                    /\D/g,
                    ""
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              )}

              {lead.email && <a href={`mailto:${lead.email}`}>Email</a>}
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

            <div className="outreach-preview" style={{ marginTop: 14 }}>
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
