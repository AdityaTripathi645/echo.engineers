const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxUkvyfsL0QZ7IBhNNLFeEgbzvWhUvQhaK3TsUvbcSXHZgn5IF5xX0wol6xvx7RZ6uF/exec";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed",
    });
  }

  try {
    const { action, event, email, credentialId } = req.body || {};

    if (action !== "search" && action !== "verify") {
      return res.status(400).json({
        success: false,
        error: "Invalid action",
      });
    }

    const response = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        type: "certificate",
        action,
        event,
        email,
        credentialId,
      }),
      redirect: "follow",
    });

    const data = await response.json();

    return res.status(200).json(data);
  } catch (error) {
    console.error("Certificate API error:", error);

    return res.status(502).json({
      success: false,
      error: "Certificate service is temporarily unavailable",
    });
  }
}
