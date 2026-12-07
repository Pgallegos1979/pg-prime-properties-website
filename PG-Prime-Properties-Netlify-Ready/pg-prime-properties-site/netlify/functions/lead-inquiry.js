exports.handler = async (event) => {
  const headers = { "Content-Type": "application/json" };

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  const webhookUrl = process.env.MAKE_WEBHOOK_URL;

  if (!webhookUrl) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Make webhook is not configured." })
    };
  }

  try {
    const payload = JSON.parse(event.body || "{}");

    const makeResponse = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    });

    const responseText = await makeResponse.text();

    if (!makeResponse.ok) {
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({ error: "Make could not process the inquiry." })
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true, reply: responseText })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Unable to submit the inquiry." })
    };
  }
};
