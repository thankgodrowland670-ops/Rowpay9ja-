
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed. Use POST."
    });
  }

  try {
    const {
      network,
      phone,
      amount,
      request_id
    } = req.body || {};

    const networks = {
      mtn: "mtn",
      glo: "glo",
      airtel: "airtel",
      "9mobile": "etisalat"
    };

    const serviceID = networks[
      String(network || "").toLowerCase()
    ];

    if (!serviceID) {
      return res.status(400).json({
        success: false,
        message: "Invalid network."
      });
    }

    const cleanPhone = String(phone || "").replace(/\s+/g, "");
    const cleanAmount = Number(amount);

    if (!/^0[789][01]\d{8}$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Nigerian phone number."
      });
    }

    if (!Number.isFinite(cleanAmount) ||
        cleanAmount < 1 ||
        cleanAmount > 100000) {
      return res.status(400).json({
        success: false,
        message: "Invalid airtime amount."
      });
    }

    if (
      !process.env.VTPASS_PUBLIC_KEY ||
      !process.env.VTPASS_SECRET_KEY
    ) {
      return res.status(500).json({
        success: false,
        message: "VTpass credentials are missing."
      });
    }

    if (
      typeof request_id !== "string" ||
      !/^[a-zA-Z0-9_-]{8,50}$/.test(request_id)
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid unique request_id is required."
      });
    }

    const response = await fetch(
      "https://sandbox.vtpass.com/api/pay",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.VTPASS_PUBLIC_KEY,
          "secret-key": process.env.VTPASS_SECRET_KEY
        },
        body: JSON.stringify({
          request_id,
          serviceID,
          billersCode: cleanPhone,
          amount: cleanAmount,
          phone: cleanPhone
        })
      }
    );

    const result = await response.json();

    return res.status(response.ok ? 200 : 502).json({
      success: response.ok,
      vtpass: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Airtime request could not be completed."
    });
  }
}
