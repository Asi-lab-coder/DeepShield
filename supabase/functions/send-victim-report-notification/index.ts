import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ReportNotification {
  userName: string;
  userEmail: string;
  abuseType: string;
  urgencyLevel: string;
  reportId: string;
  evidenceCount: number;
  timestamp: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { userName, userEmail, abuseType, urgencyLevel, reportId, evidenceCount, timestamp }: ReportNotification = await req.json();

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY not configured");
    }

    const emailBody = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #dc2626 0%, #f43f5e 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
    .info-row { margin: 15px 0; padding: 12px; background: white; border-radius: 8px; border-left: 4px solid #dc2626; }
    .label { font-weight: bold; color: #374151; display: block; margin-bottom: 5px; }
    .value { color: #1f2937; }
    .urgency-high { background: #fee2e2; border-color: #dc2626; }
    .urgency-medium { background: #fef3c7; border-color: #f59e0b; }
    .urgency-low { background: #dbeafe; border-color: #3b82f6; }
    .footer { background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 14px; }
    .alert { background: #dc2626; color: white; padding: 15px; border-radius: 8px; margin: 20px 0; text-align: center; font-weight: bold; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 style="margin: 0; font-size: 28px;">🛡️ DeepShield Victim Report</h1>
      <p style="margin: 10px 0 0 0; opacity: 0.95;">New Support Request Submitted</p>
    </div>

    <div class="content">
      <div class="alert">
        ⚠️ URGENT: New victim support report requires immediate attention
      </div>

      <h2 style="color: #1f2937; margin-top: 0;">Report Summary</h2>

      <div class="info-row">
        <span class="label">Report ID:</span>
        <span class="value">${reportId}</span>
      </div>

      <div class="info-row">
        <span class="label">Submission Date & Time:</span>
        <span class="value">${new Date(timestamp).toLocaleString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          timeZoneName: 'short'
        })}</span>
      </div>

      <div class="info-row">
        <span class="label">Victim Name:</span>
        <span class="value">${userName}</span>
      </div>

      <div class="info-row">
        <span class="label">Contact Email:</span>
        <span class="value"><a href="mailto:${userEmail}" style="color: #2563eb;">${userEmail}</a></span>
      </div>

      <div class="info-row">
        <span class="label">Abuse Type:</span>
        <span class="value">${abuseType}</span>
      </div>

      <div class="info-row urgency-${urgencyLevel.toLowerCase()}">
        <span class="label">Urgency Level:</span>
        <span class="value" style="font-weight: bold; text-transform: uppercase;">${urgencyLevel}</span>
      </div>

      <div class="info-row">
        <span class="label">Evidence Files Uploaded:</span>
        <span class="value">${evidenceCount} file(s)</span>
      </div>

      <div style="margin-top: 30px; padding: 20px; background: white; border-radius: 8px; border: 2px solid #3b82f6;">
        <h3 style="margin-top: 0; color: #1e40af;">Required Actions:</h3>
        <ul style="margin: 0; padding-left: 20px;">
          <li style="margin: 8px 0;">Review the full report in the DeepShield admin dashboard</li>
          <li style="margin: 8px 0;">Contact the victim within 24 hours</li>
          <li style="margin: 8px 0;">Assess legal support requirements</li>
          <li style="margin: 8px 0;">Coordinate with appropriate authorities if necessary</li>
          <li style="margin: 8px 0;">Provide victim with case number and next steps</li>
        </ul>
      </div>
    </div>

    <div class="footer">
      <p style="margin: 0 0 10px 0;"><strong>DeepShield AI-Powered Deepfake Detection Platform</strong></p>
      <p style="margin: 0; font-size: 12px;">This is an automated notification. Do not reply to this email.</p>
      <p style="margin: 10px 0 0 0; font-size: 12px;">For support: admin@deepshield.app</p>
    </div>
  </div>
</body>
</html>
    `;

    const plainTextBody = `
DEEPSHIELD VICTIM REPORT - NEW SUBMISSION

Report ID: ${reportId}
Submission Date: ${new Date(timestamp).toLocaleString()}

VICTIM INFORMATION:
- Name: ${userName}
- Email: ${userEmail}

INCIDENT DETAILS:
- Abuse Type: ${abuseType}
- Urgency Level: ${urgencyLevel}
- Evidence Files: ${evidenceCount}

REQUIRED ACTIONS:
1. Review the full report in the DeepShield admin dashboard
2. Contact the victim within 24 hours
3. Assess legal support requirements
4. Coordinate with appropriate authorities if necessary
5. Provide victim with case number and next steps

---
DeepShield AI-Powered Deepfake Detection Platform
This is an automated notification.
    `;

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "DeepShield Victim Portal <notifications@deepshield.app>",
        to: ["syedasi018@gmail.com"],
        subject: `🚨 URGENT: New Victim Support Report - ${reportId} (${urgencyLevel} Priority)`,
        html: emailBody,
        text: plainTextBody,
      }),
    });

    if (!emailResponse.ok) {
      const errorData = await emailResponse.text();
      console.error("Resend API Error:", errorData);
      throw new Error(`Failed to send email: ${emailResponse.status}`);
    }

    const emailResult = await emailResponse.json();

    return new Response(
      JSON.stringify({
        success: true,
        message: "Admin notification sent successfully",
        emailId: emailResult.id,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error sending notification:", error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message || "Failed to send notification",
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
