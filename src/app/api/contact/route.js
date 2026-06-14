export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const message = String(body.message || "").trim();
  const source = String(body.source || "Website").trim();

  if (!name || !email || !phone || !message) {
    return Response.json(
      { error: "Name, email, contact number, and message are required." },
      { status: 400 },
    );
  }

  const webAppUrl = process.env.GOOGLE_SHEETS_WEB_APP_URL;

  if (!webAppUrl) {
    return Response.json(
      { error: "Google Sheets script URL is not configured." },
      { status: 500 },
    );
  }

  let parsedWebAppUrl;

  try {
    parsedWebAppUrl = new URL(webAppUrl);
  } catch {
    return Response.json(
      { error: "Google Sheets script URL is invalid." },
      { status: 500 },
    );
  }

  if (parsedWebAppUrl.protocol !== "https:") {
    return Response.json(
      { error: "Google Sheets script URL must start with https://." },
      { status: 500 },
    );
  }

  if (!webAppUrl.includes("/macros/s/") || !webAppUrl.includes("/exec")) {
    return Response.json(
      {
        error:
          "Google Sheets URL must be the deployed Web App /exec URL, not the Apps Script editor URL.",
      },
      { status: 500 },
    );
  }

  try {
    const response = await fetch(webAppUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        message,
        source,
        submittedAt: new Date().toISOString(),
      }),
    });

    const text = await response.text();

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw new Error(
          "Google Apps Script access denied. Deploy the script as a Web App with access set to Anyone.",
        );
      }

      throw new Error(`Google Sheets request failed with status ${response.status}.`);
    }

    let result;

    try {
      result = JSON.parse(text);
    } catch {
      throw new Error(
        "Google Apps Script returned an access page. Deploy it as a Web App with access set to Anyone.",
      );
    }

    if (!result.ok) {
      throw new Error(result.error || "Google Sheets script did not save data.");
    }

    return Response.json({ ok: true });
  } catch (error) {
    return Response.json(
      { error: error.message || "Unable to save message." },
      { status: 502 },
    );
  }
}
