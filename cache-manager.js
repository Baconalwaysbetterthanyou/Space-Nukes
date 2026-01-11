const Cache = {
  set(key, data, ttl) {
    const record = {
      data,
      expiry: Date.now() + ttl
    };
    localStorage.setItem(key, JSON.stringify(record));
  },

  get(key) {
    const raw = localStorage.getItem(key);
    if (!raw) return null;

    const record = JSON.parse(raw);
    if (Date.now() > record.expiry) {
      localStorage.removeItem(key);
      return null;
    }
    return record.data;
  }
};
