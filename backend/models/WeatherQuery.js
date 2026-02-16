const mongoose = require('mongoose');

const weatherQuerySchema = new mongoose.Schema(
    {
        location: {
            type: String,
            required: [true, 'Location is required'],
            trim: true,
        },
        latitude: {
            type: Number,
            default: null,
        },
        longitude: {
            type: Number,
            default: null,
        },
        dateFrom: {
            type: Date,
            required: [true, 'Start date is required'],
        },
        dateTo: {
            type: Date,
            required: [true, 'End date is required'],
            validate: {
                validator: function (value) {
                    return value >= this.dateFrom;
                },
                message: 'End date must be on or after start date',
            },
        },
        temperature: {
            type: Number,
            default: null,
        },
        feelsLike: {
            type: Number,
            default: null,
        },
        tempMin: {
            type: Number,
            default: null,
        },
        tempMax: {
            type: Number,
            default: null,
        },
        description: {
            type: String,
            default: '',
        },
        icon: {
            type: String,
            default: '',
        },
        humidity: {
            type: Number,
            default: null,
        },
        windSpeed: {
            type: Number,
            default: null,
        },
        pressure: {
            type: Number,
            default: null,
        },
        weatherData: {
            type: mongoose.Schema.Types.Mixed,
            default: {},
        },
    },
    {
        timestamps: true,
    }
);

// Index for faster lookups
weatherQuerySchema.index({ location: 1 });
weatherQuerySchema.index({ createdAt: -1 });

module.exports = mongoose.model('WeatherQuery', weatherQuerySchema);
