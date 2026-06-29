const assert = require("node:assert");
const test = require("node:test");
const { createReportBugHandler } = require("./report-bug.js");

// Helper to create mock request and response
function createMockReqRes({ method = "POST", headers = {}, body = null } = {}) {
  let bodyChunks = [];
  if (body) {
    if (typeof body === "string") {
      bodyChunks.push(Buffer.from(body));
    } else {
      bodyChunks.push(Buffer.from(JSON.stringify(body)));
    }
  }

  const req = {
    method,
    headers,
    body: undefined, // Test the stream reading
    [Symbol.asyncIterator]: async function* () {
      for (const chunk of bodyChunks) {
        yield chunk;
      }
    }
  };

  const res = {
    statusCode: null,
    headers: {},
    body: null,
    setHeader(name, value) {
      this.headers[name] = value;
    },
    end(data) {
      this.body = JSON.parse(data);
    }
  };

  return { req, res };
}

test("Successful POST submission", async () => {
  let sentEmailPayload = null;
  const mockSendEmail = async (payload) => {
    sentEmailPayload = payload;
  };

  const handler = createReportBugHandler({ sendEmail: mockSendEmail });
  const { req, res } = createMockReqRes({
    body: {
      message: "This is a bug description",
      title: "Bug Title",
      severity: "medium",
      contact: "user@example.com"
    }
  });

  await handler(req, res);

  assert.strictEqual(res.statusCode, 200);
  assert.strictEqual(res.body.delivered, true);
  assert.strictEqual(res.body.message, "Bug report submitted successfully.");
  assert.ok(sentEmailPayload);
  assert.strictEqual(sentEmailPayload.subject, "🐞 Bug Report – Chemical Kinetics Lab");
  assert.ok(sentEmailPayload.html.includes("This is a bug description"));
});

test("Missing message validation error", async () => {
  const handler = createReportBugHandler({ sendEmail: async () => {} });
  const { req, res } = createMockReqRes({
    body: {
      title: "No message title"
    }
  });

  await handler(req, res);

  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.body.delivered, false);
  assert.strictEqual(res.body.error, "A bug message is required.");
});

test("Invalid HTTP method", async () => {
  const handler = createReportBugHandler({ sendEmail: async () => {} });
  const { req, res } = createMockReqRes({
    method: "GET"
  });

  await handler(req, res);

  assert.strictEqual(res.statusCode, 405);
  assert.strictEqual(res.body.error, "Method not allowed.");
});

test("Malformed JSON", async () => {
  const handler = createReportBugHandler({ sendEmail: async () => {} });
  const { req, res } = createMockReqRes({
    body: "{ malformed json "
  });

  await handler(req, res);

  assert.strictEqual(res.statusCode, 400);
  assert.strictEqual(res.body.delivered, false);
  assert.strictEqual(res.body.error, "Malformed JSON body.");
});

test("Resend API failure", async () => {
  const mockSendEmail = async () => {
    throw new Error("Resend API Error");
  };

  const handler = createReportBugHandler({ sendEmail: mockSendEmail });
  const { req, res } = createMockReqRes({
    body: {
      message: "This should fail sending"
    }
  });

  await handler(req, res);

  assert.strictEqual(res.statusCode, 500);
  assert.strictEqual(res.body.delivered, false);
  assert.strictEqual(res.body.error, "Resend API Error");
});
