const express = require('express');
const router = express.Router();
const WeatherQuery = require('../models/WeatherQuery');
const { Parser } = require('json2csv');
const PDFDocument = require('pdfkit');
const { create } = require('xmlbuilder2');

// Helper: get flat records for export
async function getExportData() {
    const queries = await WeatherQuery.find().sort({ createdAt: -1 }).lean();
    return queries.map((q) => ({
        id: q._id.toString(),
        location: q.location,
        latitude: q.latitude,
        longitude: q.longitude,
        dateFrom: q.dateFrom ? new Date(q.dateFrom).toISOString().split('T')[0] : '',
        dateTo: q.dateTo ? new Date(q.dateTo).toISOString().split('T')[0] : '',
        temperature: q.temperature,
        feelsLike: q.feelsLike,
        tempMin: q.tempMin,
        tempMax: q.tempMax,
        description: q.description,
        icon: q.icon,
        humidity: q.humidity,
        windSpeed: q.windSpeed,
        pressure: q.pressure,
        createdAt: q.createdAt ? new Date(q.createdAt).toISOString() : '',
        updatedAt: q.updatedAt ? new Date(q.updatedAt).toISOString() : '',
    }));
}

// ─── GET /api/export/json ───────────────────────────────────────────────────
router.get('/json', async (req, res, next) => {
    try {
        const data = await getExportData();
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', 'attachment; filename="weather_data.json"');
        res.json(data);
    } catch (error) {
        next(error);
    }
});

// ─── GET /api/export/csv ────────────────────────────────────────────────────
router.get('/csv', async (req, res, next) => {
    try {
        const data = await getExportData();
        if (data.length === 0) {
            res.setHeader('Content-Type', 'text/csv');
            res.setHeader('Content-Disposition', 'attachment; filename="weather_data.csv"');
            return res.send('No data to export');
        }
        const fields = Object.keys(data[0]);
        const parser = new Parser({ fields });
        const csv = parser.parse(data);
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="weather_data.csv"');
        res.send(csv);
    } catch (error) {
        next(error);
    }
});

// ─── GET /api/export/xml ────────────────────────────────────────────────────
router.get('/xml', async (req, res, next) => {
    try {
        const data = await getExportData();
        const root = create({ version: '1.0' }).ele('WeatherQueries');
        data.forEach((record) => {
            const entry = root.ele('Query');
            Object.entries(record).forEach(([key, value]) => {
                entry.ele(key).txt(value != null ? String(value) : '');
            });
        });
        const xml = root.end({ prettyPrint: true });
        res.setHeader('Content-Type', 'application/xml');
        res.setHeader('Content-Disposition', 'attachment; filename="weather_data.xml"');
        res.send(xml);
    } catch (error) {
        next(error);
    }
});

// ─── GET /api/export/pdf ────────────────────────────────────────────────────
router.get('/pdf', async (req, res, next) => {
    try {
        const data = await getExportData();
        const doc = new PDFDocument({ margin: 40, size: 'A4' });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename="weather_data.pdf"');
        doc.pipe(res);

        // Title
        doc.fontSize(20).fillColor('#1e88e5').text('Weather Data Export', { align: 'center' });
        doc.moveDown(0.5);
        doc.fontSize(10).fillColor('#666')
            .text(`Generated: ${new Date().toLocaleString()}`, { align: 'center' });
        doc.moveDown(1);

        if (data.length === 0) {
            doc.fontSize(14).fillColor('#333').text('No data to export.', { align: 'center' });
        } else {
            data.forEach((record, i) => {
                if (doc.y > 680) doc.addPage();

                doc.fontSize(14).fillColor('#1e88e5')
                    .text(`#${i + 1}  ${record.location}`, { underline: true });
                doc.moveDown(0.3);

                doc.fontSize(10).fillColor('#333');
                doc.text(`Temperature: ${record.temperature ?? 'N/A'}°C  |  Feels Like: ${record.feelsLike ?? 'N/A'}°C`);
                doc.text(`Min: ${record.tempMin ?? 'N/A'}°C  |  Max: ${record.tempMax ?? 'N/A'}°C`);
                doc.text(`Description: ${record.description || 'N/A'}`);
                doc.text(`Humidity: ${record.humidity ?? 'N/A'}%  |  Wind: ${record.windSpeed ?? 'N/A'} m/s  |  Pressure: ${record.pressure ?? 'N/A'} hPa`);
                doc.text(`Coordinates: ${record.latitude ?? 'N/A'}, ${record.longitude ?? 'N/A'}`);
                doc.text(`Date Range: ${record.dateFrom || 'N/A'} → ${record.dateTo || 'N/A'}`);
                doc.text(`Saved: ${record.createdAt}`);
                doc.moveDown(0.8);

                // Separator line
                doc.strokeColor('#e0e0e0').lineWidth(0.5)
                    .moveTo(40, doc.y).lineTo(555, doc.y).stroke();
                doc.moveDown(0.5);
            });
        }

        doc.end();
    } catch (error) {
        next(error);
    }
});

// ─── GET /api/export/markdown ───────────────────────────────────────────────
router.get('/markdown', async (req, res, next) => {
    try {
        const data = await getExportData();
        let md = `# Weather Data Export\n\n`;
        md += `> Generated: ${new Date().toLocaleString()}\n\n`;

        if (data.length === 0) {
            md += `*No data to export.*\n`;
        } else {
            md += `| # | Location | Temp (°C) | Description | Humidity | Wind | Date Range |\n`;
            md += `|---|----------|-----------|-------------|----------|------|------------|\n`;
            data.forEach((r, i) => {
                md += `| ${i + 1} | ${r.location} | ${r.temperature ?? 'N/A'} | ${r.description || 'N/A'} | ${r.humidity ?? 'N/A'}% | ${r.windSpeed ?? 'N/A'} m/s | ${r.dateFrom || 'N/A'} → ${r.dateTo || 'N/A'} |\n`;
            });

            md += `\n---\n\n## Detailed Records\n\n`;
            data.forEach((r, i) => {
                md += `### ${i + 1}. ${r.location}\n\n`;
                md += `- **Temperature:** ${r.temperature ?? 'N/A'}°C (Feels like ${r.feelsLike ?? 'N/A'}°C)\n`;
                md += `- **Min/Max:** ${r.tempMin ?? 'N/A'}°C / ${r.tempMax ?? 'N/A'}°C\n`;
                md += `- **Description:** ${r.description || 'N/A'}\n`;
                md += `- **Humidity:** ${r.humidity ?? 'N/A'}%\n`;
                md += `- **Wind Speed:** ${r.windSpeed ?? 'N/A'} m/s\n`;
                md += `- **Pressure:** ${r.pressure ?? 'N/A'} hPa\n`;
                md += `- **Coordinates:** ${r.latitude ?? 'N/A'}, ${r.longitude ?? 'N/A'}\n`;
                md += `- **Date Range:** ${r.dateFrom || 'N/A'} → ${r.dateTo || 'N/A'}\n`;
                md += `- **Saved:** ${r.createdAt}\n\n`;
            });
        }

        res.setHeader('Content-Type', 'text/markdown');
        res.setHeader('Content-Disposition', 'attachment; filename="weather_data.md"');
        res.send(md);
    } catch (error) {
        next(error);
    }
});

module.exports = router;
