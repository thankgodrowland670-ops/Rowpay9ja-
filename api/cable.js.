
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const {
      provider,
      smartcardNumber,
      packageCode,
      amount
    } = req.body || {};

    if (!provider || !smartcardNumber || !packageCode || !amount) {
      return res.status(400).json({
        success: false,
        message: "Please provide provider, smartcard number, package code and amount"
      });
    }

    const providers = ["DSTV", "GOTV", "STARTIMES"];

    if (!providers.includes(provider.toUpperCase())) {
      return res.status(400).json({
        success: false,
        message: "Invalid cable TV provider"
      });
    }

    if (!/^[0-9]{8,12}$/.test(String(smartcardNumber))) {
      return res.status(400).json({
        success: false,
        message: "Invalid smartcard number"
      });
    }

    if (!/^[A-Za-z0-9_-]+$/.test(String(packageCode))) {
      return res.status(400).json({
        success: false,
        message: "Invalid package code"
      });
    }

    if (
      !Number.isFinite(Number(amount)) ||
      Number(amount) < 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid amount. Minimum amount is ₦100"
      });
    }

    return res.status(200).json({
      success: true,
      demo: true,
      message: "Cable TV request validated successfully. Live transactions are not enabled yet.",
      data: {
        provider: provider.toUpperCase(),
        smartcardNumber,
        packageCode,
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
