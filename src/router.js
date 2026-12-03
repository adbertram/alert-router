const CHANNELS = {
  critical: 'pager',
  warning: 'ops-chat',
  info: 'daily-digest',
};

export function routeAlert(alert) {
  if (!alert || typeof alert.service !== 'string' || alert.service.length === 0) {
    throw new Error('An alert needs a service name.');
  }
  const severity = String(alert.severity ?? 'info').toLowerCase();
  const channel = CHANNELS[severity];
  if (!channel) {
    throw new Error(`Unknown severity: ${alert.severity}`);
  }
  return { service: alert.service, severity, channel };
}
