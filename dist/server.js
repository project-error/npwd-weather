// server/server.ts
on("onResourceStart", (resourceName) => {
  if (resourceName !== GetCurrentResourceName())
    return;
  try {
    global.exports.npwd.RegisterExternalApp({
      id: "weather",
      resourceName: GetCurrentResourceName(),
      name: "Weather"
    });
    console.log("[npwd-weather] Registered with NPWD");
  } catch (err) {
    console.error("[npwd-weather] Failed to register with NPWD:", err);
  }
});
