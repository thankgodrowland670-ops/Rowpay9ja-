

import { randomBytes } from "node:crypto";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const { network, phone, planCode } = req.body || {};

    const networks = {
      mtn: "mtn-data",
      airtel: "airtel-data",
      glo: "glo-data",
      "9mobile": "etisalat-data"
    };

    const serviceID = networks[
      String(network || "").toLowerCase()
    ];

    if (!serviceID || !phone || !planCode) {
      return res.status(400).json({
        success: false,
        message: "Network, phone and plan code are required."
      });
    }

    const cleanPhone = String(phone).replace(/\s+/g, "");
    const cleanPlan = String(planCode);

    if (!/^0[789][01]\d{8}$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Nigerian phone number."
      });
    }

    if (!/^[A-Za-z0-9_-]+$/.test(cleanPlan)) {
      return res.status(400).json({
        success: false,
        message: "Invalid data plan code."
      });
    }

    const apiKey = process.env.VTPASS_API_KEY;
    const secretKey = process.env.VTPASS_SECRET_KEY;

    if (!apiKey || !secretKey) {
      return res.status(500).json({
        success: false,
        message: "VTpass credentials are missing."
      });
    }

    const headers = {
      "Content-Type": "application/json",
      "api-key": apiKey,
      "secret-key": secretKey
    };

    const baseURL = "https://sandbox.vtpass.com/api";

    const plansResponse = await fetch(
      `${baseURL}/service-variations?serviceID=${serviceID}`,
      { headers }
    );

    const plans = await plansResponse.json();

    if (!plansResponse.ok) {
      return res.status(502).json({
        success: false,
        message: "Could not retrieve data plans."
      });
    }

    const variations = plans.content?.variations || [];

    const selectedPlan = variations.find(
      item => item.variation_code === cleanPlan
    );

    if (!selectedPlan) {
      return res.status(400).json({
        success: false,
        message: "Invalid data plan selected."
      });
    }

    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());

    const time = Object.fromEntries(
      parts.map(part => [part.type, part.value])
    );

    const request_id =
      `${time.year}${time.month}${time.day}${time.hour}${time.minute}` +
      randomBytes(5).toString("hex");

    const response = await fetch(`${baseURL}/pay`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        request_id,
        serviceID,
        billersCode: cleanPhone,
        variation_code: cleanPlan,
        phone: cleanPhone
      })
    });

    const result = await response.json();

    return res.status(response.ok ? 200 : 502).json({
      success: response.ok && result.code === "000",
      request_id,
      vtpass: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Data purchase could not be completed."
    });
  }
}
