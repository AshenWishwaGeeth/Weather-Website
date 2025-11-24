export async function POST(req) {
  try {
    const { location } = await req.json();

    if (!location) {
      return Response.json({ error: "Location is required" }, { status: 400 });
    }

    const API_KEY = process.env.OPENWEATHER_API_KEY;

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=metric`;

    const res = await fetch(apiUrl);
    const data = await res.json();

    return Response.json(data);
  } catch (error) {
    return Response.json({ error: "Server Error" }, { status: 500 });
  }
}