import twilio from "twilio";

function json(data, status = 200) {
  return Response.json(data, { status });
}

function clean(value, max = 400) {
  return String(value || "").trim().slice(0, max);
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Honeypot field: bots may fill it, humans never see it.
    if (body.website) {
      return json({ success: true });
    }

    const name = clean(body.name, 120);
    const phone = clean(body.phone, 80);
    const email = clean(body.email, 160);
    const service = clean(body.service, 120);
    const address = clean(body.address, 180);
    const message = clean(body.message, 700);

    if (!name || !phone || !service || !message) {
      return json(
        { error: "Please complete name, phone, service, and project details." },
        400
      );
    }

    const {
      TWILIO_ACCOUNT_SID,
      TWILIO_AUTH_TOKEN,
      TWILIO_PHONE_NUMBER,
      QUOTE_TO_PHONE_NUMBER = "+16472044200",
    } = process.env;

    if (
      !TWILIO_ACCOUNT_SID ||
      !TWILIO_AUTH_TOKEN ||
      !TWILIO_PHONE_NUMBER ||
      !QUOTE_TO_PHONE_NUMBER
    ) {
      console.error("Missing required Twilio environment variables.");
      return json({ error: "SMS service is not configured yet." }, 500);
    }

    const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);

    const smsBody = [
      "New Haven Lawn Care quote request:",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Service: ${service}`,
      `Address/Area: ${address || "Not provided"}`,
      "",
      "Project details:",
      message,
    ].join("\n");

    await client.messages.create({
      body: smsBody,
      from: TWILIO_PHONE_NUMBER,
      to: QUOTE_TO_PHONE_NUMBER,
    });

    return json({ success: true });
  } catch (error) {
    console.error("Quote SMS failed:", error);
    return json({ error: "Quote request could not be sent." }, 500);
  }
}
