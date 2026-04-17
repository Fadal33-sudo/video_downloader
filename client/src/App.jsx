import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MetadataPreview from './components/MetadataPreview';
import Features from './components/Features';
import Footer from './components/Footer';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [metadata, setMetadata] = useState(null);
  const [error, setError] = useState(null);
  const [downloading, setDownloading] = useState(null);
  const [success, setSuccess] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true' || false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const handleFetch = async () => {
    if (!url) {
      setError('Please enter a video URL');
      return;
    }

    setLoading(true);
    setError(null);
    setMetadata(null);
    setSuccess(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/fetch`, { url });
      setMetadata(response.data);
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.response?.data?.error || 'Something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (format_id, ext) => {
    if (!metadata) return;

    setDownloading(format_id);
    setError(null);
    setSuccess(null);

    try {
      const downloadUrl = `${API_BASE_URL}/download?url=${encodeURIComponent(metadata.original_url)}&format_id=${format_id}&title=${encodeURIComponent(metadata.title)}&ext=${ext}`;
      
      // We'll use a hidden link for the download to trigger the browser's download dialog
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.setAttribute('download', `${metadata.title}.${ext}`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setSuccess('Download started successfully!');
      setTimeout(() => setSuccess(null), 5000);
    } catch (err) {
      console.error('Download error:', err);
      setError('Failed to start download. Please try again.');
    } finally {
      setDownloading(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <main className="flex-1">
        <Hero 
          url={url} 
          setUrl={setUrl} 
          onFetch={handleFetch} 
          loading={loading} 
        />

        <div className="max-w-4xl mx-auto px-4 mt-4">
          {error && (
            <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 animate-in fade-in zoom-in duration-300">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="font-medium">{error}</p>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 rounded-xl text-green-600 dark:text-green-400 animate-in fade-in zoom-in duration-300">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <p className="font-medium">{success}</p>
            </div>
          )}
        </div>

        <MetadataPreview 
          data={metadata} 
          onDownload={handleDownload} 
          downloading={downloading} 
        />

        <Features />
      </main>

      <Footer />
    </div>
  );
}

export default App;
