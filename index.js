const { setCache, getCache } = require('../utils/cache');
const { isRateLimited } = require('../utils/ratelimit');

module.exports = async (req, res) => {
  const user = req.headers['x-forwarded-for'] || 'anon';
  const { prompt = "halo" } = req.query;

  if (isRateLimited(user)) {
    return res.status(429).json({ error: "Jangan spam 😭" });
  }

  const key = "ai_" + prompt;
  const cached = getCache(key);

  if (cached) {
    return res.json({ result: cached, cached: true });
  }

  // simulasi AI response
  const result = "AI Response: " + prompt;

  setCache(key, result, 60000);

  res.json({ result, cached: false });
};
