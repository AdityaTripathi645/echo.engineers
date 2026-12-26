import { useCallback, useEffect, useRef, useState } from "react";
import QRCode from "qrcode";

import templateImg from "../assets/template.jpeg";

import winnerImg from "../assets/certificates/winner.jpeg";
import firstRunnerUpImg from "../assets/certificates/1st runner up.jpeg";
import secondRunnerUpImg from "../assets/certificates/2nd runner up.jpeg";
import participationImg from "../assets/certificates/participation.jpeg";
import offlineParticipationImg from "../assets/certificates/offline round participation.jpeg";
import judgeImg from "../assets/certificates/judge.jpeg";
import volunteerImg from "../assets/certificates/volunteer.jpeg";
import echoVerseJudgeImg from "../assets/hackverse2026/Judge.png";
import echoVerseParticipationImg from "../assets/hackverse2026/Participation.png";
import echoVerseTop3Img from "../assets/hackverse2026/Top3.png";
import echoVerseVolunteerImg from "../assets/hackverse2026/Volenteer.png";

// Legacy layouts use 1400 x 990; EchoVerse layouts use their native 1536 x 1024.
const CERTIFICATE_LAYOUTS = {
  echoVerseParticipation: {
    nameY: 375,
    nameFontSize: 54,
    nameMaxWidth: 0.72,
    credentialX: 1200,
    credentialY: 780,
    credentialWidth: 260,
    credentialFontSize: 22,
    qrX: 1390,
    qrY: 440,
    qrSize: 110,
  },

  echoVerseTop3: {
    nameY: 478,
    nameFontSize: 54,
    nameMaxWidth: 0.68,
    credentialX: 1235,
    credentialY: 875,
    credentialWidth: 250,
    credentialFontSize: 22,
    qrX: 1390,
    qrY: 445,
    qrSize: 110,
  },

  echoVerseVolunteer: {
    nameY: 552,
    nameFontSize: 52,
    nameMaxWidth: 0.7,
    credentialX: 1290,
    credentialY: 922,
    credentialWidth: 250,
    credentialFontSize: 22,
    qrX: 1390,
    qrY: 470,
    qrSize: 110,
  },

  echoVerseJudge: {
    textCenterX: 0.616,
    nameY: 402,
    nameFontSize: 48,
    nameMaxWidth: 0.5,
    detailsY: 442,
    detailsFontSize: 18,
    detailsMaxWidth: 0.5,
    credentialX: 1290,
    credentialY: 880,
    credentialWidth: 250,
    credentialFontSize: 22,
    qrX: 150,
    qrY: 495,
    qrSize: 110,
  },

  winner: {
    nameY: 360,
    nameFontSize: 80,
    nameMaxWidth: 0.75,
    underlineY: 396,
    underlinePadding: 20,
    dotsY: 402,
    dotOffset: 30,
    dotRadius: 4,
    infoY: 770,
    infoColumns: [364, 700, 1050],
    infoWidth: 250,
    infoFontSize: 22,
    qrX: 1195,
    qrY: 440,
    qrSize: 160,
  },

  firstRunnerUp: {
    nameY: 360,
    nameFontSize: 80,
    nameMaxWidth: 0.75,
    underlineY: 396,
    underlinePadding: 20,
    dotsY: 402,
    dotOffset: 30,
    dotRadius: 4,
    infoY: 760,
    infoColumns: [364, 700, 1046],
    infoWidth: 250,
    infoFontSize: 22,
    qrX: 1195,
    qrY: 440,
    qrSize: 160,
  },

  secondRunnerUp: {
    nameY: 360,
    nameFontSize: 80,
    nameMaxWidth: 0.75,
    underlineY: 396,
    underlinePadding: 20,
    dotsY: 402,
    dotOffset: 30,
    dotRadius: 4,
    infoY: 770,
    infoColumns: [364, 700, 1046],
    infoWidth: 250,
    infoFontSize: 22,
    qrX: 1195,
    qrY: 440,
    qrSize: 160,
  },

  onlineParticipation: {
    nameY: 400,
    nameFontSize: 80,
    nameMaxWidth: 0.75,
    underlineY: 396,
    underlinePadding: 20,
    dotsY: 402,
    dotOffset: 30,
    dotRadius: 4,
    infoY: 750,
    infoColumns: [364, 700, 1036],
    infoWidth: 250,
    infoFontSize: 22,
    qrX: 1195,
    qrY: 440,
    qrSize: 160,
  },

  offlineParticipation: {
    nameY: 400,
    nameFontSize: 80,
    nameMaxWidth: 0.75,
    underlineY: 396,
    underlinePadding: 20,
    dotsY: 402,
    dotOffset: 30,
    dotRadius: 4,
    infoY: 750,
    infoColumns: [364, 700, 1036],
    infoWidth: 250,
    infoFontSize: 22,
    qrX: 1195,
    qrY: 440,
    qrSize: 160,
  },

  // Original AI Vibe Quiz certificate layout.
  default: {
    nameY: 360,
    nameFontSize: 80,
    nameMaxWidth: 0.75,
    underlineY: 396,
    underlinePadding: 20,
    dotsY: 402,
    dotOffset: 30,
    dotRadius: 4,
    infoY: 770,
    infoColumns: [364, 700, 1036],
    infoWidth: 250,
    infoFontSize: 22,
    qrX: 1195,
    qrY: 440,
    qrSize: 160,
  },

  // Judge certificate: name and combined designation / affiliation block.
  judge: {
    nameY: 350,
    nameFontSize: 58,
    nameMaxWidth: 0.75,
    detailsY: 390,
    detailsFontSize: 25,
    infoY: 770,
    infoColumns: [364, 700, 1050],
    infoWidth: 250,
    infoFontSize: 22,
    qrX: 1195,
    qrY: 440,
    qrSize: 160,
  },

  volunteer: {
    nameY: 360,
    nameFontSize: 80,
    nameMaxWidth: 0.75,
    underlineY: 396,
    underlinePadding: 20,
    dotsY: 402,
    dotOffset: 30,
    dotRadius: 4,
    infoY: 780,
    infoColumns: [364, 700, 1036],
    infoWidth: 250,
    infoFontSize: 22,
    qrX: 1195,
    qrY: 440,
    qrSize: 160,
  },
};

export default function CertificatePreviewModal({
  certificate,
  credUrl,
  onClose,
}) {
  const canvasRef = useRef(null);

  const [downloading, setDownloading] = useState(false);
  const [ready, setReady] = useState(false);
  const [renderError, setRenderError] = useState("");

  const getValue = useCallback(
    (...keys) => {
      for (const key of keys) {
        if (certificate?.[key] !== undefined && certificate[key] !== null) {
          return certificate[key];
        }
      }

      return "";
    },
    [certificate],
  );

  const isVibeathon = useCallback(
    () =>
      String(getValue("Event", "event")).toLowerCase().includes("vibeathon"),
    [getValue],
  );

  const isEchoVerse = useCallback(
    () =>
      String(getValue("Event", "event")).toLowerCase().includes("echoverse"),
    [getValue],
  );

  const getTemplateKey = useCallback(() => {
    if (isEchoVerse()) {
      const type = String(
        getValue("Certificate Type", "certificate_type", "certificateType"),
      ).toLowerCase();

      if (type.includes("judge")) return "echoVerseJudge";
      if (type.includes("volunteer")) return "echoVerseVolunteer";
      if (
        type.includes("top") ||
        type.includes("winner") ||
        type.includes("first") ||
        type.includes("second") ||
        type.includes("third")
      ) {
        return "echoVerseTop3";
      }

      return "echoVerseParticipation";
    }

    if (!isVibeathon()) return "default";

    const type = String(
      getValue("Certificate Type", "certificate_type", "certificateType"),
    ).toLowerCase();

    if (type.includes("judge")) return "judge";

    if (type.includes("volunteer")) return "volunteer";

    if (type.includes("offline")) {
      if (
        type.includes("first") ||
        type.includes("1st") ||
        type.includes("winner")
      ) {
        return "winner";
      }

      if (type.includes("second") || type.includes("2nd")) {
        return "firstRunnerUp";
      }

      if (type.includes("third") || type.includes("3rd")) {
        return "secondRunnerUp";
      }

      return "offlineParticipation";
    }

    if (type.includes("online")) {
      if (
        type.includes("first") ||
        type.includes("1st") ||
        type.includes("winner")
      ) {
        return "winner";
      }

      if (type.includes("second") || type.includes("2nd")) {
        return "firstRunnerUp";
      }

      if (type.includes("third") || type.includes("3rd")) {
        return "secondRunnerUp";
      }

      return "onlineParticipation";
    }

    if (type.includes("first") || type.includes("winner")) {
      return "winner";
    }

    if (type.includes("second")) return "firstRunnerUp";
    if (type.includes("third")) return "secondRunnerUp";

    return "onlineParticipation";
  }, [getValue, isEchoVerse, isVibeathon]);

  const getBackground = (templateKey) => {
    switch (templateKey) {
      case "echoVerseJudge":
        return echoVerseJudgeImg;

      case "echoVerseParticipation":
        return echoVerseParticipationImg;

      case "echoVerseTop3":
        return echoVerseTop3Img;

      case "echoVerseVolunteer":
        return echoVerseVolunteerImg;

      case "winner":
        return winnerImg;

      case "firstRunnerUp":
        return firstRunnerUpImg;

      case "secondRunnerUp":
        return secondRunnerUpImg;

      case "offlineParticipation":
        return offlineParticipationImg;

      case "onlineParticipation":
        return participationImg;

      case "judge":
        return judgeImg;

      case "volunteer":
        return volunteerImg;

      default:
        return templateImg;
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;

    setReady(false);
    setRenderError("");

    const renderCertificate = async () => {
      try {
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          throw new Error("Canvas is unavailable.");
        }

        const templateKey = getTemplateKey();
        const layout = CERTIFICATE_LAYOUTS[templateKey];
        const isEchoVerseTemplate = templateKey.startsWith("echoVerse");

        const loadImage = (src) =>
          new Promise((resolve, reject) => {
            const img = new Image();

            img.onload = () => resolve(img);

            img.onerror = () =>
              reject(new Error("Certificate image failed to load."));

            img.src = src;
          });

        // Load selected certificate template.
        const templateImage = await loadImage(getBackground(templateKey));

        if (cancelled) return;

        const W = templateImage.naturalWidth;
        const H = templateImage.naturalHeight;

        canvas.width = W;
        canvas.height = H;

        const scaleX = W / 1400;
        const scaleY = H / 990;

        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(templateImage, 0, 0, W, H);

        const participantName = getValue("Name", "name") || "Participant Name";

        const designation = getValue("Designation", "designation");

        const affiliation = getValue("Affiliation", "affiliation");
        const judgeDetails = [designation, affiliation]
          .map((value) => String(value || "").trim())
          .filter(Boolean)
          .join(" · ");

        const eventName = getValue("Event", "event") || "Event Name";

        const credentialId = getValue("Credential ID", "credential_id") || "—";

        const issueDate = getValue("Issue Date", "issue_date") || "30 May 2026";

        // Fit bottom information inside its available width.
        const drawFittedText = (
          value,
          x,
          y,
          maxWidth,
          baseSize,
          minSize = 12,
        ) => {
          let fontSize = baseSize;

          ctx.font = `bold ${fontSize}px Georgia, serif`;

          while (
            ctx.measureText(String(value)).width > maxWidth &&
            fontSize > minSize
          ) {
            fontSize -= 1;
            ctx.font = `bold ${fontSize}px Georgia, serif`;
          }

          ctx.fillText(String(value), x, y, maxWidth);
        };

        // Judge-specific text fitting.
        const drawJudgeText = (
          value,
          y,
          baseSize,
          minSize = 16,
          fontStyle = "normal",
        ) => {
          const text = String(value || "").trim();

          if (!text) return;

          let fontSize = baseSize * scaleY;
          const maxWidth = W * layout.nameMaxWidth;

          ctx.font = `${fontStyle} ${fontSize}px Georgia, serif`;

          while (
            ctx.measureText(text).width > maxWidth &&
            fontSize > minSize * scaleY
          ) {
            fontSize -= scaleY;

            ctx.font = `${fontStyle} ${fontSize}px Georgia, serif`;
          }

          ctx.fillText(text, W / 2, y * scaleY, maxWidth);
        };

        // ---------------------------------
        // CERTIFICATE NAME AND JUDGE DETAILS
        // ---------------------------------

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#0d3b6e";

        if (isEchoVerseTemplate) {
          const textCenterX =
            templateKey === "echoVerseJudge"
              ? W * layout.textCenterX
              : W / 2;

          ctx.fillStyle = "#111111";
          ctx.font = `bold ${layout.nameFontSize}px Georgia, serif`;
          ctx.fillText(
            participantName,
            textCenterX,
            layout.nameY,
            W * layout.nameMaxWidth,
          );

          if (templateKey === "echoVerseJudge" && judgeDetails) {
            let fontSize = layout.detailsFontSize;
            const maxWidth = W * layout.detailsMaxWidth;

            ctx.fillStyle = "#444444";
            ctx.font = `${fontSize}px Arial, sans-serif`;

            while (
              ctx.measureText(judgeDetails).width > maxWidth &&
              fontSize > 12
            ) {
              fontSize -= 1;
              ctx.font = `${fontSize}px Arial, sans-serif`;
            }

            ctx.fillText(judgeDetails, textCenterX, layout.detailsY, maxWidth);
          }
        } else if (
          templateKey === "judge"
        ) {
          // Judge name: smaller, lighter italic font.
          drawJudgeText(
            participantName,
            layout.nameY,
            layout.nameFontSize,
            24,
            "italic",
          );

          // Keep the designation and affiliation on one fitted line.
          drawJudgeText(judgeDetails, layout.detailsY, layout.detailsFontSize);
        } else {
          // Original rendering for all other certificates.
          ctx.font = `italic bold ${
            layout.nameFontSize * scaleY
          }px Georgia, serif`;

          ctx.fillText(
            participantName,
            W / 2,
            layout.nameY * scaleY,
            W * layout.nameMaxWidth,
          );

          const nameW = ctx.measureText(participantName).width;

          ctx.strokeStyle = "#0d3b6e40";
          ctx.lineWidth = 1.5 * scaleY;

          ctx.beginPath();

          ctx.moveTo(
            W / 2 - nameW / 2 - layout.underlinePadding * scaleX,
            layout.underlineY * scaleY,
          );

          ctx.lineTo(
            W / 2 + nameW / 2 + layout.underlinePadding * scaleX,
            layout.underlineY * scaleY,
          );

          ctx.stroke();

          ctx.fillStyle = "#0e6655";

          ctx.beginPath();

          ctx.arc(
            W / 2 - nameW / 2 - layout.dotOffset * scaleX,
            layout.dotsY * scaleY,
            layout.dotRadius * scaleY,
            0,
            Math.PI * 2,
          );

          ctx.fill();

          ctx.beginPath();

          ctx.arc(
            W / 2 + nameW / 2 + layout.dotOffset * scaleX,
            layout.dotsY * scaleY,
            layout.dotRadius * scaleY,
            0,
            Math.PI * 2,
          );

          ctx.fill();
        }

        // ---------------------------------
        // BOTTOM CERTIFICATE INFORMATION
        // ---------------------------------

        ctx.fillStyle = "#0d3b6e";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        if (isEchoVerseTemplate) {
          drawFittedText(
            credentialId,
            layout.credentialX,
            layout.credentialY,
            layout.credentialWidth,
            layout.credentialFontSize,
          );
        } else {
          const values = [credentialId, issueDate, eventName];

          layout.infoColumns.forEach((columnX, index) => {
            drawFittedText(
              values[index],
              columnX * scaleX,
              layout.infoY * scaleY,
              layout.infoWidth * scaleX,
              layout.infoFontSize * scaleY,
              12,
            );
          });
        }

        // ---------------------------------
        // QR CODE
        // ---------------------------------

        if (credUrl) {
          const qrDataUrl = await QRCode.toDataURL(credUrl, {
            width: isEchoVerseTemplate
              ? layout.qrSize
              : 160,
            margin: 1,
            color: {
              dark: "#0d3b6e",
              light: "#ffffff",
            },
          });

          const qrImage = await loadImage(qrDataUrl);

          if (cancelled) return;

          ctx.drawImage(
            qrImage,
            isEchoVerseTemplate
              ? layout.qrX
              : layout.qrX * scaleX,
            isEchoVerseTemplate
              ? layout.qrY
              : layout.qrY * scaleY,
            isEchoVerseTemplate
              ? layout.qrSize
              : layout.qrSize * scaleX,
            isEchoVerseTemplate
              ? layout.qrSize
              : layout.qrSize * scaleY,
          );
        }

        if (!cancelled) {
          setReady(true);
        }
      } catch (error) {
        console.error("Certificate rendering failed:", error);

        if (!cancelled) {
          setRenderError(
            "Unable to prepare the certificate. Please try again.",
          );
        }
      }
    };

    renderCertificate();

    return () => {
      cancelled = true;
    };
  }, [certificate, credUrl, getTemplateKey, getValue]);

  // ---------------------------------
  // DOWNLOAD CERTIFICATE
  // ---------------------------------

  const handleDownload = async () => {
    const canvas = canvasRef.current;

    if (!canvas || !ready || downloading) return;

    setDownloading(true);

    try {
      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob((result) => {
          if (result) {
            resolve(result);
          } else {
            reject(new Error("PNG generation failed."));
          }
        }, "image/png");
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.download = `${
        getValue("Credential ID", "credential_id") || "certificate"
      }_certificate.png`;

      link.href = url;
      link.click();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error("Certificate download failed:", error);

      alert("Certificate download failed. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  // ---------------------------------
  // MODAL UI
  // ---------------------------------

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-700">
          <h2 className="font-bold text-slate-800 dark:text-white text-lg">
            Certificate Preview
          </h2>

          <div className="flex gap-2">
            <button
              onClick={handleDownload}
              disabled={!ready || downloading}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0d3b6e] to-[#0e6655] text-white text-sm font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {downloading
                ? "Downloading…"
                : ready
                  ? "⬇️ Download PNG"
                  : "Preparing…"}
            </button>

            <button
              onClick={onClose}
              className="px-3 py-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
            >
              ✕
            </button>
          </div>
        </div>

        {renderError && (
          <p className="px-6 pt-4 text-sm text-red-500">{renderError}</p>
        )}

        <div className="p-4 overflow-auto">
          <canvas
            ref={canvasRef}
            className="w-full rounded-xl shadow border border-slate-100"
            style={{
              maxHeight: "70vh",
              objectFit: "contain",
            }}
          />
        </div>
      </div>
    </div>
  );
}
