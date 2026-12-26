import echoVerse2026Records from "./echoverse2026.js";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxUkvyfsL0QZ7IBhNNLFeEgbzvWhUvQhaK3TsUvbcSXHZgn5IF5xX0wol6xvx7RZ6uF/exec";

const PUBLIC_CERTIFICATE_FIELDS = [
  "Name",
  "Credential ID",
  "Event",
  "Issue Date",
  "Certificate Type",
  "Certificate URL",
  "Designation",
  "Affiliation",
];

const getPublicCertificate = (certificate) => {
  if (!certificate || typeof certificate !== "object" || Array.isArray(certificate)) {
    return null;
  }

  return Object.fromEntries(
    PUBLIC_CERTIFICATE_FIELDS.filter(
      (field) =>
        certificate[field] !== undefined && certificate[field] !== null,
    ).map((field) => [field, certificate[field]]),
  );
};

const normalizeText = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

const findEchoVerseFallback = ({ action, event, email, credentialId }) => {
  if (action === "verify") {
    return echoVerse2026Records.find(
      (certificate) =>
        normalizeText(certificate["Credential ID"]) ===
        normalizeText(credentialId),
    );
  }

  if (normalizeText(event) !== "echoverse 2026") {
    return null;
  }

  return echoVerse2026Records.find(
    (certificate) =>
      normalizeText(certificate.Email) === normalizeText(email),
  );
};

const mergeEchoVerseJudgeDetails = (certificate) => {
  if (
    !certificate ||
    normalizeText(certificate.Event) !== "echoverse 2026" ||
    !normalizeText(certificate["Certificate Type"]).includes("judge")
  ) {
    return certificate;
  }

  const fallback = echoVerse2026Records.find(
    (record) =>
      normalizeText(record["Credential ID"]) ===
      normalizeText(certificate["Credential ID"]),
  );

  if (!fallback) return certificate;

  return {
    ...certificate,
    Designation: fallback.Designation,
    Affiliation: fallback.Affiliation,
  };
};

const serviceUnavailable = (res) =>
  res.status(502).json({
    success: false,
    error: "Certificate service is temporarily unavailable",
  });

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

    if (
      (action === "search" &&
        (typeof event !== "string" ||
          !event.trim() ||
          typeof email !== "string" ||
          !email.trim())) ||
      (action === "verify" &&
        (typeof credentialId !== "string" || !credentialId.trim()))
    ) {
      return res.status(400).json({
        success: false,
        error: "Missing certificate search details",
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

    let data;

    try {
      data = await response.json();
    } catch {
      console.error("Certificate Apps Script returned invalid JSON", {
        status: response.status,
        contentType: response.headers.get("content-type"),
      });
      return serviceUnavailable(res);
    }

    if (!response.ok) {
      console.error("Certificate Apps Script request failed", {
        status: response.status,
      });
      return serviceUnavailable(res);
    }

    if (
      !data ||
      typeof data !== "object" ||
      data.success !== true ||
      typeof data.found !== "boolean"
    ) {
      console.error("Certificate Apps Script returned an invalid response", {
        status: response.status,
      });
      return serviceUnavailable(res);
    }

    if (!data.found) {
      const fallback = findEchoVerseFallback({
        action,
        event,
        email,
        credentialId,
      });

      if (fallback) {
        const certificate = getPublicCertificate({
          ...fallback,
          "Certificate URL": `https://www.echoengineers.in/certificate/${fallback["Credential ID"]}`,
        });

        if (certificate) {
          return res.status(200).json({
            success: true,
            found: true,
            certificate,
          });
        }
      }

      return res.status(200).json({
        success: true,
        found: false,
        certificate: null,
      });
    }

    const certificate = getPublicCertificate(
      mergeEchoVerseJudgeDetails(data.certificate),
    );

    if (!certificate) {
      console.error("Certificate Apps Script omitted the certificate record", {
        status: response.status,
      });
      return serviceUnavailable(res);
    }

    return res.status(200).json({
      success: true,
      found: true,
      certificate,
    });
  } catch (error) {
    console.error("Certificate API error:", error);

    return serviceUnavailable(res);
  }
}
