const users = new Map();

function isRateLimited(user, limit = 5, interval = 10000) {
  const now = Date.now();
  if (!users.has(user)) users.set(user, []);
  const timestamps = users.get(user).filter(ts => now - ts < interval);
  if (timestamps.length >= limit) return true;
  timestamps.push(now);
  users.set(user, timestamps);
  return false;
}

module.exports = { isRateLimited };
