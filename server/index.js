const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(helmet({
    contentSecurityPolicy: false,
}));
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

/**
 * RapidAPI Configuration
 * Host: tiktok-video-no-watermark.p.rapidapi.com
 */
const RAPIDAPI_KEY = '3636ef70f7msh2f51f6c81c32753p1b115ejsn96bd79a11c4a';
const RAPIDAPI_HOST = 'tiktok-video-no-watermark.p.rapidapi.com';

// Root route
app.get('/', (req, res) => {
    res.send(`
        <div style="font-family: sans-serif; text-align: center; padding: 50px;">
            <h1 style="color: #3b82f6;">Video Downloader Server is Ready!</h1>
            <p>API is running on port 3001 with your RapidAPI Key.</p>
            <div style="background: #f3f4f6; padding: 20px; display: inline-block; border-radius: 10px;">
                <strong>Status:</strong> <span style="color: green;">Online</span><br>
                <strong>API Key:</strong> Loaded Automatically
            </div>
        </div>
    `);
});

// POST /api/fetch - Fetch metadata using RapidAPI
app.post('/api/fetch', async (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ error: 'URL is required' });
    }

    try {
        console.log(`Fetching from RapidAPI (${RAPIDAPI_HOST}) for: ${url}`);
        
        const options = {
            method: 'GET',
            url: `https://${RAPIDAPI_HOST}/smvd/get/all`,
            params: { url: url },
            headers: {
                'X-RapidAPI-Key': RAPIDAPI_KEY,
                'X-RapidAPI-Host': RAPIDAPI_HOST
            }
        };

        const response = await axios.request(options);
        const data = response.data;

        // Jawaabta API-ga u baddal qaabka frontend-ku rabo
        const result = {
            title: data.title || 'Video File',
            thumbnail: data.picture || 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=300&auto=format&fit=crop',
            platform: data.platform || 'Social Media',
            original_url: url,
            links: []
        };

        // RapidAPI wuxuu soo celiyaa links kala duwan
        if (data.links) {
            // Haddii uu leeyahay HD, SD, ama Audio
            Object.keys(data.links).forEach(quality => {
                result.links.push({
                    quality: quality.toUpperCase(),
                    link: data.links[quality]
                });
            });
        }

        res.json(result);
    } catch (error) {
        console.error('--- DETAILED RAPIDAPI ERROR ---');
        const status = error.response ? error.response.status : 500;
        const data = error.response ? error.response.data : error.message;
        console.error('Status:', status);
        console.error('Data:', data);

        let errorMsg = `RapidAPI Error: ${error.message}`;
        if (status === 403) errorMsg = "Cilad: Ma aadan 'Subscribe' u samayn API-ga RapidAPI dhexdiisa.";
        if (status === 429) errorMsg = "Cilad: Aad ayaad u isticmaashay API-ga, xadkii waa kaa dhammaaday.";

        res.status(status).json({ error: errorMsg });
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`RapidAPI Server running on http://0.0.0.0:${PORT}`);
});
