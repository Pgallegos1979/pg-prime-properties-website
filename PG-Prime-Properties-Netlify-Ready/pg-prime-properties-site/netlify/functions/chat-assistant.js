exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  try {
    const webhookUrl = process.env.MAKE_CHAT_WEBHOOK_URL;

    if (!webhookUrl) {
      throw new Error("Chat webhook is not configured");
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: event.body
    });

    const reply = await response.text();

    if (!response.ok) {
      throw new Error("Chat service request failed");
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ reply })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Sorry, the chat assistant is temporarily unavailable."
      })
    };
  }
};
