// functions/src/index.ts
import axios from "axios";
import * as admin from "firebase-admin";
import * as functions from "firebase-functions/v1";

if (!admin.apps.length) {
  admin.initializeApp();
}

const DATABASE = admin.database();

const PRO_PLAN_DURATION_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

const isActivePlan = (expiresAt: number) =>
  expiresAt > Date.now();

// HTTP function to create a Xendit invoice
export const createXenditInvoice = functions
  .region("asia-southeast1") // deploy region
  .https.onRequest(async (req, res): Promise<void> => {
    // Basic CORS
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.set("Access-Control-Allow-Methods", "POST, OPTIONS");

    if (req.method === "OPTIONS") {
      res.status(204).send("");
      return;
    }

    if (req.method !== "POST") {
      res.status(405).json({ error: "Method not allowed" });
      return;
    }

    // ✅ Use environment variable instead of functions.config()
    const XENDIT_SECRET_KEY = process.env.XENDIT_SECRET_KEY ?? "";

    if (!XENDIT_SECRET_KEY) {
      console.error("Xendit secret key missing in environment");
      res.status(500).json({ error: "Xendit secret key not configured" });
      return;
    }

    try {
      const { amount, description, userId } = (req.body as any) || {};

      if (!amount || !userId) {
        res.status(400).json({
          error: "Missing required fields: amount, userId",
        });
        return;
      }

      const externalId = `user_${userId}_${Date.now()}`;

      const xenditRes = await axios.post(
        "https://api.xendit.co/v2/invoices",
        {
          external_id: externalId,
          amount,
          description: description || "Receipt Manager Pro Plan",
          success_redirect_url: "mhrm://payment-success",
          failure_redirect_url: "mhrm://payment-failed",
          metadata: {
            userId,
          },
        },
        {
          auth: {
            username: XENDIT_SECRET_KEY,
            password: "",
          },
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // ✅ Don't return the Response; just send it
      res.status(200).json({
        invoice_url: xenditRes.data.invoice_url,
        id: xenditRes.data.id,
        status: xenditRes.data.status,
      });
      return;
    } catch (err: any) {
      console.error("Xendit error:", err?.response?.data || err.message);
      res.status(500).json({
        error: "Failed to create Xendit invoice",
        details: err?.response?.data || err.message,
      });
      return;
    }
  });

export const xenditInvoiceWebhook = functions
  .region("asia-southeast1")
  .https.onRequest(async (req, res): Promise<void> => {
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Headers", "Content-Type");
    res.set("Access-Control-Allow-Methods", "POST, OPTIONS");

    if (req.method === "OPTIONS") {
      res.status(204).send("");
      return;
    }

    try {
      const payload = req.body || {};
      const invoice = (payload.data ?? payload) as any;
      const status = invoice?.status;
      const metadata = invoice?.metadata ?? {};
      const userId = metadata.userId || null;

      if (!userId) {
        console.error("Webhook missing userId metadata", invoice);
        res.status(400).json({ error: "Missing userId metadata" });
        return;
      }

      if (status === "PAID") {
        const expiresAt = Date.now() + PRO_PLAN_DURATION_MS;
        await DATABASE.ref(`users/${userId}`).update({
          payment: true,
          paymentExpires: expiresAt,
        });
      } else if (status === "EXPIRED" || status === "FAILED" || status === "CANCELLED") {
        await DATABASE.ref(`users/${userId}`).update({
          payment: false,
        });
      }

      res.status(200).json({ success: true });
      return;
    } catch (err: any) {
      console.error("Webhook handler error:", err);
      res.status(500).json({ error: "Webhook processing failed" });
      return;
    }
  });
