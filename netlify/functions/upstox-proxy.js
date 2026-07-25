exports.handler = async function (event) {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  try {
    const { token, keys } = JSON.parse(event.body || "{}");
    if (!token || !keys) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: "Missing token or keys" }) };
    }
    const upstoxRes = await fetch(
      `https://api.upstox.com/v2/market-quote/quotes?instrument_key=${keys}`,
      { headers: { Accept: "application/json", Authorization: `Bearer ${token}` } }
    );
    const text = await upstoxRes.text();
    return { statusCode: upstoxRes.status, headers, body: text };
  } catch (e) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: String(e) }) };
  }
};
