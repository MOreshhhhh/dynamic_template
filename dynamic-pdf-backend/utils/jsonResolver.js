function resolveJsonPath(data, path) {
  if (!path) return "";

  return path.split(".").reduce((acc, key) => {
    if (acc && acc[key] !== undefined) {
      return acc[key];
    }
    return "";
  }, data);
}

module.exports = resolveJsonPath;
