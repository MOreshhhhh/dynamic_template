/**
 * Get value from nested JSON using a path string.
 * @param {Object} data - JSON object to read
 * @param {String} path - e.g. "user.payDetail.total_salary_amount"
 * @param {Any} defaultValue - fallback if value not found
 * @returns {Any} - value at path or default
 */
function getValueByPath(data, path, defaultValue) {
    if (!data || !path) return defaultValue;

    const keys = path.split('.');
    let result = data;

    for (let key of keys) {
        if (result[key] === undefined || result[key] === null) {
            return defaultValue;
        }
        result = result[key];
    }

    return result;
}

module.exports = { getValueByPath };
