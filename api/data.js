export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const {
      network,
      phone,
      planCode,
      amount
    } = req.body || {};

    if (!network || !phone || !planCode || !amount) {
      return res.status(400).json({
        success: false,
        message: "Please provide network, phone, plan code and amount"
      });
    }

    const networks = ["MTN", "AIRTEL", "GLO", "9MOBILE"];

    if (!networks.includes(network.toUpperCase())) {
      return res.status(400).json({
        success: false,
        message: "Invalid network"
      });
    }

    if (!/^0[0-9]{10}$/.test(String(phone))) {
      return res.status(400).json({
        success: false,
        message: "Invalid phone number"
      });
    }

    if (!/^[A-Za-z0-9_-]+$/.test(String(planCode))) {
      return res.status(400).json({
        success: false,
        message: "Invalid data plan code"
      });
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) < 50) {
      return res.status(400).json({
        success: false,
        message: "Invalid amount. Minimum amount is ₦50"
      });
    }

    return res.status(200).json({
      success: true,
      demo: true,
      message: "Data purchase request validated successfully. Live transactions are not enabled yet.",
      data: {
        network: network.toUpperCase(),
        phone,
        planCode,
        amount: Number(amount),
        currency: "NGN"
      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
}
