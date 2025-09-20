exports.handler = async (event, context) => {
  const body = JSON.parse(event.body || "{}");

  const incoming = body.Body ? body.Body.toLowerCase() : "";

  let reply = "Hello 👋 thanks for reaching out!";

  if (incoming.includes("catalog")) {
    reply = "🛍️ Our catalog: \n1. Embroidery Designs\n2. Sewing Accessories\nReply with a number to see details.";
  } else if (incoming.includes("1")) {
    reply = "✨ Embroidery Designs → Digital files for senator wear, agbada, etc.";
  } else if (incoming.includes("2")) {
    reply = "✂️ Accessories → Rare buttons, threads, zippers.";
  }

  return {
    statusCode: 200,
    body: JSON.stringify({
      messages: [
        {
          from: "whatsapp:+14155238886", // Twilio Sandbox Number
          body: reply,
        },
      ],
    }),
  };
};
