export async function handler(event) {
  try {
    const body = JSON.parse(event.body);

    const res = await fetch(
        `${process.env.VITE_BASE_URL}/Auth/forgot-password`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    const data = await res.json();

    return {
      statusCode: res.status,
      body: JSON.stringify(data),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Server error" }),
    };
  }
}
