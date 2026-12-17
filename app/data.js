export function getStats() {
  return {
    uptimeSeconds: Math.round(process.uptime()),
    memoryMB: Math.round(process.memoryUsage().rss / 1024 / 1024),
    node: process.version,
    time: new Date().toISOString(),
  }
}
