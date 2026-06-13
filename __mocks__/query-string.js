const queryString = {
  stringify: (params, options) => {
    const parts = [];
    for (const [key, value] of Object.entries(params || {})) {
      if (value === null || value === undefined || value === '') continue;
      if (Array.isArray(value)) {
        parts.push(`${key}=${value.join(',')}`);
      } else {
        parts.push(`${key}=${value}`);
      }
    }
    return parts.join('&');
  },
  parse: (str) => {
    const result = {};
    for (const part of (str || '').split('&')) {
      const [key, value] = part.split('=');
      if (key) result[key] = value || '';
    }
    return result;
  },
};

module.exports = queryString;
module.exports.default = queryString;
