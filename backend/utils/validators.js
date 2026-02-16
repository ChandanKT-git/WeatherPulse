/**
 * Input validation helpers
 */

function validateLocation(query) {
    if (!query || typeof query !== 'string' || query.trim().length === 0) {
        return { valid: false, message: 'Location query is required and must be a non-empty string' };
    }
    if (query.trim().length < 2) {
        return { valid: false, message: 'Location must be at least 2 characters' };
    }
    if (query.trim().length > 200) {
        return { valid: false, message: 'Location must be less than 200 characters' };
    }
    return { valid: true, value: query.trim() };
}

function validateCoordinates(lat, lon) {
    const latitude = parseFloat(lat);
    const longitude = parseFloat(lon);

    if (isNaN(latitude) || latitude < -90 || latitude > 90) {
        return { valid: false, message: 'Latitude must be between -90 and 90' };
    }
    if (isNaN(longitude) || longitude < -180 || longitude > 180) {
        return { valid: false, message: 'Longitude must be between -180 and 180' };
    }
    return { valid: true, latitude, longitude };
}

function validateDateRange(from, to) {
    const dateFrom = new Date(from);
    const dateTo = new Date(to);

    if (isNaN(dateFrom.getTime())) {
        return { valid: false, message: 'Invalid start date format' };
    }
    if (isNaN(dateTo.getTime())) {
        return { valid: false, message: 'Invalid end date format' };
    }
    if (dateTo < dateFrom) {
        return { valid: false, message: 'End date must be on or after start date' };
    }

    const diffDays = (dateTo - dateFrom) / (1000 * 60 * 60 * 24);
    if (diffDays > 16) {
        return { valid: false, message: 'Date range cannot exceed 16 days' };
    }

    return { valid: true, dateFrom, dateTo };
}

module.exports = { validateLocation, validateCoordinates, validateDateRange };
