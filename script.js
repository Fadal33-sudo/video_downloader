// Direct RapidAPI Configuration (No Backend Server Needed)
const RAPIDAPI_KEY = '3636ef70f7msh2f51f6c81c32753p1b115ejsn96bd79a11c4a';
const RAPIDAPI_HOST = 'tiktok-video-no-watermark2.p.rapidapi.com';

// DOM Elements
const videoUrlInput = document.getElementById('videoUrl');
const downloadBtn = document.getElementById('downloadBtn');
const pasteBtn = document.getElementById('pasteBtn');
const statusMessage = document.getElementById('statusMessage');
const btnText = document.getElementById('btnText');
const btnLoader = document.getElementById('btnLoader');
const navLinksContainer = document.getElementById('navLinks');
const navLinksItems = document.querySelectorAll('.nav-links a[data-page]');
const pages = document.querySelectorAll('.page-content');

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = navLinksContainer; // Keep reference for toggle

const previewSection = document.getElementById('previewSection');
const videoThumbnail = document.getElementById('videoThumbnail');
const videoTitle = document.getElementById('videoTitle');
const videoPlatform = document.getElementById('videoPlatform');
const videoDuration = document.getElementById('videoDuration');
const videoUploader = document.getElementById('videoUploader');

const tabBtns = document.querySelectorAll('.tab-btn');
const videoFormatsDiv = document.getElementById('videoFormats');
const audioFormatsDiv = document.getElementById('audioFormats');

let currentVideoData = null;

// Event Listeners
downloadBtn.addEventListener('click', handleFetch);
pasteBtn.addEventListener('click', handlePaste);
videoUrlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFetch();
});

// Navigation Logic
navLinksItems.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetPage = link.getAttribute('data-page');
        navigateTo(targetPage);
    });
});

function navigateTo(pageId) {
    // Hide all pages
    pages.forEach(page => page.classList.add('hidden'));
    
    // Show target page
    const target = document.getElementById(`${pageId}Page`);
    if (target) {
        target.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    navLinksItems.forEach(link => {
        if (link.getAttribute('data-page') === pageId) {
            link.style.opacity = '1';
            link.style.borderBottom = '2px solid white';
        } else {
            link.style.opacity = '0.9';
            link.style.borderBottom = 'none';
        }
    });

    navLinksContainer.classList.remove('active');
    mobileMenuBtn.querySelector('i').classList.replace('fa-times', 'fa-bars');
}

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-times');
    } else {
        icon.classList.replace('fa-times', 'fa-bars');
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.replace('fa-times', 'fa-bars');
    });
});

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        switchTab(tab);
    });
});

// Functions
async function handlePaste() {
    try {
        const text = await navigator.clipboard.readText();
        videoUrlInput.value = text;
    } catch (err) {
        showStatus('Failed to read clipboard', 'error');
    }
}

async function handleFetch() {
    const url = videoUrlInput.value.trim();
    if (!url) {
        showStatus('Fadlan geli link-ga TikTok-ga', 'error');
        return;
    }

    // Hubi haddii link-gu yahay TikTok kaliya
    if (!url.includes('tiktok.com')) {
        showStatus('Cilad: Website-kan wuxuu taageeraa kaliya links-ka TikTok-ga.', 'error');
        return;
    }

    setLoading(true);
    hidePreview();

    try {
        const apiUrl = `https://${RAPIDAPI_HOST}/?url=${encodeURIComponent(url)}`;
        
        const response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
                'X-RapidAPI-Key': RAPIDAPI_KEY,
                'X-RapidAPI-Host': RAPIDAPI_HOST
            }
        });

        // Akhri jawaabta sidii qoraal ahaan marka hore si looga fogaado JSON error
        const responseText = await response.text();
        
        let data;
        try {
            data = JSON.parse(responseText);
        } catch (e) {
            console.error('API Response was not JSON:', responseText);
            throw new Error('API-ga ayaa soo celiyey jawaab khaldan. Hubi in Key-gaagu shaqaynayo oo aad Subscribe samaysay.');
        }

        if (!response.ok) {
            throw new Error(data.message || `RapidAPI Error: ${response.status}`);
        }

        renderPreview(data);
    } catch (err) {
        console.error('Fetch error:', err);
        showStatus(err.message, 'error');
    } finally {
        setLoading(false);
    }
}

function renderPreview(data) {
    // Handling the structure of tiktok-video-no-watermark2
    // It often returns { status: 'success', data: { play: '...', cover: '...', title: '...' } }
    const videoData = data.data || data;

    videoThumbnail.src = videoData.cover || videoData.picture || videoData.thumbnail || 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=300&auto=format&fit=crop';
    videoTitle.textContent = videoData.title || videoData.desc || 'TikTok Video';
    videoPlatform.textContent = 'TikTok';
    videoDuration.textContent = 'Ready to Download';
    videoUploader.textContent = videoData.author?.nickname || 'TikTok User';

    videoFormatsDiv.innerHTML = '';
    audioFormatsDiv.innerHTML = '';

    const links = [];

    // Check for common TikTok API response fields
    if (videoData.play) links.push({ quality: 'HD / NO WATERMARK', url: videoData.play });
    if (videoData.wmplay) links.push({ quality: 'WITH WATERMARK', url: videoData.wmplay });
    if (videoData.music || videoData.music_info?.play) {
        links.push({ 
            quality: 'AUDIO / MP3', 
            url: videoData.music || videoData.music_info?.play, 
            isAudio: true 
        });
    }

    if (links.length > 0) {
        links.forEach(item => {
            const div = document.createElement('div');
            div.className = 'format-item';
            div.innerHTML = `
                <div class="format-info">
                    <span class="quality">${item.quality}</span>
                    <span class="ext">${item.isAudio ? 'mp3' : 'mp4'}</span>
                </div>
                <button class="item-download-btn" onclick="window.open('${item.url}', '_blank')">
                    <i class="fas fa-download"></i> Download
                </button>
            `;
            
            if (item.isAudio) {
                audioFormatsDiv.appendChild(div);
            } else {
                videoFormatsDiv.appendChild(div);
            }
        });
    } else {
        videoFormatsDiv.innerHTML = '<p class="text-muted text-center py-4">No links found. Please check if the video is public.</p>';
    }

    previewSection.classList.remove('hidden');
    switchTab('video');
    previewSection.scrollIntoView({ behavior: 'smooth' });
}

function renderFormats(formats, container) {
    container.innerHTML = '';
    
    if (!formats || formats.length === 0) {
        container.innerHTML = '<p class="text-muted text-center py-4">No formats available</p>';
        return;
    }

    formats.forEach(f => {
        const item = document.createElement('div');
        item.className = 'format-item';
        
        const info = document.createElement('div');
        info.className = 'format-info';
        
        const quality = f.resolution || (f.quality ? `${f.quality}k` : 'Audio');
        const size = f.filesize ? formatSize(f.filesize) : 'Unknown size';
        
        info.innerHTML = `
            <span class="quality">${quality}</span>
            <span class="ext">${f.ext}</span>
            <span class="size">${size}</span>
        `;
        
        const btn = document.createElement('button');
        btn.className = 'item-download-btn';
        btn.innerHTML = '<i class="fas fa-download"></i> Download';
        btn.onclick = () => handleDownload(f.format_id, f.ext);
        
        item.appendChild(info);
        item.appendChild(btn);
        container.appendChild(item);
    });
}

async function handleDownload(format_id, ext) {
    if (!currentVideoData) return;

    const url = currentVideoData.original_url;
    const title = currentVideoData.title;
    
    showStatus('Download started...', 'success');

    // Create download link
    const downloadUrl = `${API_BASE}/download?url=${encodeURIComponent(url)}&format_id=${format_id}&title=${encodeURIComponent(title)}&ext=${ext}`;
    
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.setAttribute('download', `${title}.${ext}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function switchTab(tab) {
    tabBtns.forEach(btn => {
        if (btn.getAttribute('data-tab') === tab) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    if (tab === 'video') {
        videoFormatsDiv.classList.remove('hidden');
        audioFormatsDiv.classList.add('hidden');
    } else {
        videoFormatsDiv.classList.add('hidden');
        audioFormatsDiv.classList.remove('hidden');
    }
}

function setLoading(isLoading) {
    if (isLoading) {
        btnText.classList.add('hidden');
        btnLoader.classList.remove('hidden');
        downloadBtn.disabled = true;
    } else {
        btnText.classList.remove('hidden');
        btnLoader.classList.add('hidden');
        downloadBtn.disabled = false;
    }
}

function showStatus(msg, type) {
    statusMessage.textContent = msg;
    statusMessage.className = `status-message ${type}`;
    statusMessage.classList.remove('hidden');
    
    if (type === 'success') {
        statusMessage.style.color = '#fff';
    } else {
        statusMessage.style.color = '#fee2e2';
    }

    setTimeout(() => {
        statusMessage.classList.add('hidden');
    }, 5000);
}

function hidePreview() {
    previewSection.classList.add('hidden');
}

function formatDuration(seconds) {
    if (!seconds) return 'Unknown';
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return [h, m, s].map(v => v.toString().padStart(2, '0')).filter((v, i) => v !== '00' || i > 0).join(':');
}

function formatSize(bytes) {
    if (!bytes) return 'Unknown size';
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 Byte';
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)));
    return Math.round(bytes / Math.pow(1024, i), 2) + ' ' + sizes[i];
}
