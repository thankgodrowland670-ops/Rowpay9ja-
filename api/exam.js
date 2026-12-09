export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  const {
    serviceID,
    variation_code,
    phone,
    billersCode
  } = req.body || {};

  const allowedServices = [
    "waec",
    "waec-registration",
    "jamb"
  ];

  if (!serviceID || !allowedServices.includes(serviceID)) {
    return res.status(400).json({
      success: false,
      message: "Please select a supported exam service."
    });
  }

  if (!variation_code) {
    return res.status(400).json({
      success: false,
      message: "Exam product or variation is required."
    });
  }

  if (!phone || !/^(0[789][01]\d{8}|\+234[789][01]\d{8})$/.test(phone)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid Nigerian phone number."
    });
  }

  if (serviceID === "jamb" && !billersCode) {
    return res.status(400).json({
      success: false,
      message: "JAMB Profile ID is required."
    });
  }

  return res.status(200).json({
    success: true,
    message: "Exam details validated. Live VTpass purchase is not connected yet.",
    serviceID,
    variation_code
  });
}
