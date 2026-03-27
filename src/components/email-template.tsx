
export type EmailTemplateProps = {
  referenceNumber: string;
  trackingToken: string;
  operatorName: string;
  category: string;
  description?: string | null;
  consumerFirstName?: string | null;
  consumerLastName?: string | null;
  consumerEmail?: string | null;
  consumerPhone?: string | null;
};

function formatLabel(value: string): string {
  return value
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function buildComplaintEmailText({
  referenceNumber,
  trackingToken,
  operatorName,
  category,
  description,
  consumerFirstName,
  consumerLastName,
  consumerEmail,
  consumerPhone,
}: EmailTemplateProps): string {
  const fullName = [consumerFirstName, consumerLastName].filter(Boolean).join(" ").trim();

  return [
    "BOCRA Complaint Confirmation",
    "",
    "We have received your complaint and saved it in our system.",
    "",
    `Reference Number: ${referenceNumber}`,
    `Tracking Token: ${trackingToken}`,
    `Operator: ${operatorName}`,
    `Category: ${formatLabel(category)}`,
    `Description: ${description || "Not provided"}`,
    "",
    "Submitted By",
    `Name: ${fullName || "Not provided"}`,
    `Email: ${consumerEmail || "Not provided"}`,
    `Phone: ${consumerPhone || "Not provided"}`,
    "",
    "Please keep your reference number and tracking token for future follow-up with BOCRA.",
  ].join("\n");
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function displayValue(value?: string | null): string {
  return escapeHtml(value || "Not provided");
}

export function buildComplaintEmailHtml({
  referenceNumber,
  trackingToken,
  operatorName,
  category,
  description,
  consumerFirstName,
  consumerLastName,
  consumerEmail,
  consumerPhone,
}: EmailTemplateProps): string {
  const fullName = [consumerFirstName, consumerLastName].filter(Boolean).join(" ").trim();

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;font-family:Arial,sans-serif;background-color:#f8fafc;color:#0f172a;">
    <div style="max-width:640px;margin:0 auto;background-color:#ffffff;border-radius:16px;padding:32px;border:1px solid #e2e8f0;">
      <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#475569;">
        BOCRA Complaint Confirmation
      </p>
      <h1 style="margin:0 0 16px;font-size:28px;line-height:1.2;">Complaint received</h1>
      <p style="margin:0 0 24px;font-size:15px;line-height:1.7;color:#334155;">
        We have received your complaint and saved it in our system.
      </p>
      <div style="border-radius:12px;background-color:#f8fafc;padding:20px;margin-bottom:24px;">
        <p style="margin:0 0 8px;font-size:14px;"><strong>Reference Number:</strong> ${displayValue(referenceNumber)}</p>
        <p style="margin:0 0 8px;font-size:14px;"><strong>Tracking Token:</strong> ${displayValue(trackingToken)}</p>
        <p style="margin:0 0 8px;font-size:14px;"><strong>Operator:</strong> ${displayValue(operatorName)}</p>
        <p style="margin:0 0 8px;font-size:14px;"><strong>Category:</strong> ${displayValue(formatLabel(category))}</p>
        <p style="margin:0;font-size:14px;"><strong>Description:</strong> ${displayValue(description)}</p>
      </div>
      <h2 style="margin:0 0 12px;font-size:18px;">Submitted By</h2>
      <div style="border-radius:12px;background-color:#ffffff;border:1px solid #e2e8f0;padding:20px;">
        <p style="margin:0 0 8px;font-size:14px;"><strong>Name:</strong> ${displayValue(fullName)}</p>
        <p style="margin:0 0 8px;font-size:14px;"><strong>Email:</strong> ${displayValue(consumerEmail)}</p>
        <p style="margin:0;font-size:14px;"><strong>Phone:</strong> ${displayValue(consumerPhone)}</p>
      </div>
      <p style="margin:24px 0 0;font-size:14px;line-height:1.7;color:#334155;">
        Please keep your reference number and tracking token for future follow-up with BOCRA.
      </p>
    </div>
  </body>
</html>`;
}

export function EmailTemplate({
  referenceNumber,
  trackingToken,
  operatorName,
  category,
  description,
  consumerFirstName,
  consumerLastName,
  consumerEmail,
  consumerPhone,
}: EmailTemplateProps) {
  const fullName = [consumerFirstName, consumerLastName].filter(Boolean).join(" ").trim();

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f8fafc",
        padding: "24px",
        color: "#0f172a",
      }}
    >
      <div
        style={{
          maxWidth: "640px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          padding: "32px",
          border: "1px solid #e2e8f0",
        }}
      >
        <p
          style={{
            margin: "0 0 8px",
            fontSize: "12px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#475569",
          }}
        >
          BOCRA Complaint Confirmation
        </p>
        <h1 style={{ margin: "0 0 16px", fontSize: "28px", lineHeight: 1.2 }}>
          Complaint received
        </h1>
        <p style={{ margin: "0 0 24px", fontSize: "15px", lineHeight: 1.7, color: "#334155" }}>
          We have received your complaint and saved it in our system.
        </p>

        <div
          style={{
            borderRadius: "12px",
            backgroundColor: "#f8fafc",
            padding: "20px",
            marginBottom: "24px",
          }}
        >
          <p style={{ margin: "0 0 8px", fontSize: "14px" }}>
            <strong>Reference Number:</strong> {referenceNumber}
          </p>
          <p style={{ margin: "0 0 8px", fontSize: "14px" }}>
            <strong>Tracking Token:</strong> {trackingToken}
          </p>
          <p style={{ margin: "0 0 8px", fontSize: "14px" }}>
            <strong>Operator:</strong> {operatorName}
          </p>
          <p style={{ margin: "0 0 8px", fontSize: "14px" }}>
            <strong>Category:</strong> {formatLabel(category)}
          </p>
          <p style={{ margin: 0, fontSize: "14px" }}>
            <strong>Description:</strong> {description || "Not provided"}
          </p>
        </div>

        <h2 style={{ margin: "0 0 12px", fontSize: "18px" }}>Submitted By</h2>
        <div
          style={{
            borderRadius: "12px",
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            padding: "20px",
          }}
        >
          <p style={{ margin: "0 0 8px", fontSize: "14px" }}>
            <strong>Name:</strong> {fullName || "Not provided"}
          </p>
          <p style={{ margin: "0 0 8px", fontSize: "14px" }}>
            <strong>Email:</strong> {consumerEmail || "Not provided"}
          </p>
          <p style={{ margin: 0, fontSize: "14px" }}>
            <strong>Phone:</strong> {consumerPhone || "Not provided"}
          </p>
        </div>
        <p style={{ margin: "24px 0 0", fontSize: "14px", lineHeight: 1.7, color: "#334155" }}>
          Please keep your reference number and tracking token for future follow-up with BOCRA.
        </p>
      </div>
    </div>
  );
}
