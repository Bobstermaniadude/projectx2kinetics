const MAX_MESSAGE_LENGTH = 2000;
const BUG_REPORT_SUBJECT = "🐞 Bug Report – Chemical Kinetics Lab";
const BUG_REPORT_SENDER = "Chemical Kinetics Lab <onboarding@resend.dev>";

function sendJson(res, statusCode, body) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.end(JSON.stringify(body));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#39;");
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
    return req.body;
  }

  if (typeof req.body === "string") {
    return JSON.parse(req.body);
  }

  if (Buffer.isBuffer(req.body)) {
    return JSON.parse(req.body.toString("utf8"));
  }

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  const raw = Buffer.concat(chunks).toString("utf8").trim();
  return raw ? JSON.parse(raw) : {};
}

function normalizeReport(payload) {
  return {
    message: String(payload?.message || "").trim(),
    title: String(payload?.title || "").trim(),
    contact: String(payload?.contact || "").trim(),
    severity: String(payload?.severity || "").trim(),
    selectedElement: String(payload?.selectedElement || "").trim(),
    pageUrl: String(payload?.pageUrl || "").trim(),
    userAgent: String(payload?.userAgent || "").trim(),
    createdAt: String(payload?.createdAt || "").trim()
  };
}

function validateReport(report) {
  if (!report.message) {
    return "A bug message is required.";
  }

  if (report.message.length > MAX_MESSAGE_LENGTH) {
    return `Bug message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
  }

  return null;
}

function buildEmailPayload(report) {
  const rows = [
    ["Timestamp", report.createdAt || new Date().toISOString()],
    ["Selected element", report.selectedElement || "Not captured"],
    ["Severity", report.severity || "Not provided"],
    ["Browser User-Agent", report.userAgent || "Not provided"],
    ["Current page URL", report.pageUrl || "Not provided"],
    ["Contact", report.contact || "Not provided"],
    ["Title", report.title || "Not provided"]
  ];

  const htmlRows = rows.map(([label, value]) => (
    `<tr><td style="padding:6px 12px 6px 0;vertical-align:top;"><strong>${escapeHtml(label)}</strong></td><td style="padding:6px 0;">${escapeHtml(value)}</td></tr>`
  )).join("");

  return {
    from: BUG_REPORT_SENDER,
    to: [process.env.REPORT_TO_EMAIL],
    subject: BUG_REPORT_SUBJECT,
    html: `
      <div style="font-family:Segoe UI,Arial,sans-serif;line-height:1.55;color:#17202a;">
        <h2 style="margin:0 0 8px;">Chemical Kinetics Lab Bug Report</h2>
        <table style="border-collapse:collapse;margin:16px 0 20px;">
          ${htmlRows}
        </table>
        <h3 style="margin:0 0 8px;">Bug message</h3>
        <div style="white-space:pre-wrap;background:#f5f7fa;border:1px solid #d9e2ec;border-radius:10px;padding:14px;">${escapeHtml(report.message)}</div>
      </div>
    `,
    text: [
      "Chemical Kinetics Lab Bug Report",
      `Timestamp: ${report.createdAt || new Date().toISOString()}`,
      `Selected element: ${report.selectedElement || "Not captured"}`,
      `Severity: ${report.severity || "Not provided"}`,
      `Browser User-Agent: ${report.userAgent || "Not provided"}`,
      `Current page URL: ${report.pageUrl || "Not provided"}`,
      `Contact: ${report.contact || "Not provided"}`,
      `Title: ${report.title || "Not provided"}`,
      "",
      "Bug message:",
      report.message
    ].join("\n")
  };
}

async function defaultSendEmail(emailPayload) {
  const apiKey = process.env.RESEND_API_KEY || "";
  const to = process.env.REPORT_TO_EMAIL || "";

  if (!apiKey || !to) {
    throw new Error("Bug reporting is not configured on the server.");
  }

  const { Resend } = require("resend");
  const resend = new Resend(apiKey);
  const result = await resend.emails.send(emailPayload);

  if (result?.error) {
    throw new Error(result.error.message || "Resend rejected the bug report email.");
  }
}

function createReportBugHandler(options = {}) {
  const sendEmail = options.sendEmail || defaultSendEmail;

  return async function reportBugHandler(req, res) {
    if (req.method === "OPTIONS") {
      sendJson(res, 200, { ok: true });
      return;
    }

    if (req.method !== "POST") {
      sendJson(res, 405, { error: "Method not allowed." });
      return;
    }

    try {
      const payload = await readJsonBody(req);
      const report = normalizeReport(payload);
      const validationError = validateReport(report);

      if (validationError) {
        sendJson(res, 400, {
          delivered: false,
          error: validationError
        });
        return;
      }

      await sendEmail(buildEmailPayload(report));
      sendJson(res, 200, {
        delivered: true,
        message: "Bug report submitted successfully."
      });
    } catch (error) {
      const isJsonError = error instanceof SyntaxError;
      sendJson(res, isJsonError ? 400 : 500, {
        delivered: false,
        error: isJsonError ? "Malformed JSON body." : (error.message || "Unable to submit bug report right now.")
      });
    }
  };
}

const handler = createReportBugHandler();

module.exports = handler;
module.exports.createReportBugHandler = createReportBugHandler;
