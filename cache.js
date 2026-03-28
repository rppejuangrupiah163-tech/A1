const cache = new Map();

function setCache(key, data, ttl = 60000) {
  const expire = Date.now() + ttl;
  cache.set(key, { data, expire });
}

function getCache(key) {
  const item = cache.get(key);
  if (!item) return null;
  if (Date.now() > item.expire) {
    cache.delete(key);
    return null;
  }
  return item.data;
}

module.exports = { setCache, getCache };
