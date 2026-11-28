const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health Check Endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    service: "Addion Business Solutions Lead & Automation Service",
  });
});

// Lead Capture Endpoint (Ready for n8n Webhook Forwarding)
app.post("/api/leads", async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body;

    if (!name || (!email && !phone)) {
      return res.status(400).json({
        error: "Missing required contact details (name and email or phone required).",
      });
    }

    const leadPayload = {
      leadId: `lead_${Date.now()}`,
      name,
      email: email || null,
      phone: phone || null,
      service: service || "General Inquiry",
      message: message || "",
      receivedAt: new Date().toISOString(),
      source: "Addion Web Application",
    };

    console.log("[Lead Ingested]:", leadPayload);

    // If n8n webhook URL is configured, forward lead payload
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
    if (n8nWebhookUrl) {
      try {
        const response = await fetch(n8nWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadPayload),
        });
        console.log("[n8n Forward Status]:", response.status);
      } catch (webhookErr) {
        console.error("[n8n Forward Error]:", webhookErr.message);
      }
    }

    return res.status(201).json({
      success: true,
      message: "Lead received and queued for automation processing.",
      leadId: leadPayload.leadId,
    });
  } catch (err) {
    console.error("[Lead Ingest Error]:", err);
    return res.status(500).json({ error: "Internal server error." });
  }
});

// Webhook listener for WhatsApp incoming events or n8n callback
app.post("/api/webhooks/whatsapp", (req, res) => {
  console.log("[WhatsApp Webhook Event]:", JSON.stringify(req.body, null, 2));
  return res.status(200).json({ status: "acknowledged" });
});

app.listen(PORT, () => {
  console.log(`Addion Backend Lead Service listening on port ${PORT}`);
});
