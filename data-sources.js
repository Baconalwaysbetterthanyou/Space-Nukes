async function fetchISSPosition() {
  const cached = Cache.get("iss");
  if (cached) return cached;

  const res = await fetch("https://api.wheretheiss.at/v1/satellites/25544");
  if (!res.ok) throw new Error("ISS API failed");

  const json = await res.json();

  const data = {
    lat: json.latitude,
    lng: json.longitude,
    speed: Math.round(json.velocity),
    time: new Date().toLocaleTimeString()
  };

  Cache.set("iss", data, 15000); // 15s cache
  return data;
}
