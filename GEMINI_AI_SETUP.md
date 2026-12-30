# Gemini AI setup

1. Create a Gemini API key in Google AI Studio.
2. In the **frontend/client** project root, add these variables to `.env`:

```env
VITE_API_URL=http://localhost:5000
VITE_GEMINI_API_KEY=YOUR_GEMINI_API_KEY
VITE_GEMINI_MODEL=gemini-3.8-flash
```

3. Restart Vite after changing `.env` (`npm run dev`).
4. For production, set the same variables in your frontend hosting provider's environment-variable settings, then redeploy.

## Important key security note

Vite variables prefixed with `VITE_` are included in the browser bundle. A frontend-only Gemini integration therefore cannot keep this API key secret from site visitors. Restrict the key using the controls available in Google AI Studio / Google Cloud, set usage quotas and billing alerts, and use a dedicated key for this app. Do not reuse a private server key. The backend in this implementation does not receive or store the Gemini key.

## What the feature does

- AI Lead Import analyzes pasted text only; it does not scrape or log in to Instagram, Facebook, Google Maps, or other platforms.
- The model extracts separate lead records and maps them to the existing `JobLead` schema.
- The user can edit each extracted record, save one record, or save all records.
- Bulk save sends each lead through the existing `POST /api/job-leads` endpoint. No new server route or database schema is introduced.
- Outreach AI generates a draft message using the selected channel, language, writing tone, purpose, optional instructions, and selected lead context. The user reviews and saves it using the existing outreach template API.
