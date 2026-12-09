
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const {
      disco,
      meterNumber,
      meterType,
      amount
    } = req.body || {};

    if (!disco || !meterNumber || !meterType || !amount) {
      return res.status(400).json({
        success: false,
        message: "Please provide disco, meter number, meter type and amount"
      });
    }

    const allowedDiscos = [
      "IKEDC",
      "EKEDC",
      "AEDC",
      "IBEDC",
      "BEDC",
      "EEDC",
      "JED",
      "KEDCO",
      "PHED"
    ];

    if (!allowedDiscos.includes(disco.toUpperCase())) {
      return res.status(400).json({
        success: false,
        message: "Invalid electricity distribution company"
      });
    }

    if (!/^[0-9]{10,13}$/.test(String(meterNumber))) {
      return res.status(400).json({
        success: false,
        message: "Invalid meter number"
      });
    }

    if (!["prepaid", "postpaid"].includes(meterType.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: "Meter type must be prepaid or postpaid"
      });
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) < 1000) {
      return res.status(400).json({
        success: false,
        message: "Minimum electricity purchase is ₦1,000"
      });
    }

    return res.status(200).json({
      success: true,
      demo: true,
      message: "Electricity request validated successfully. Live transactions are not enabled yet.",
      data: {
        disco: disco.toUpperCase(),
        meterNumber,
        meterType: meterType.toLowerCase(),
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
