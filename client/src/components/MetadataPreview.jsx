import React, { useState } from 'react';
import { Video, Music, Download, Clock, User, Share2 } from 'lucide-react';

const MetadataPreview = ({ data, onDownload, downloading }) => {
  const [activeTab, setActiveTab] = useState('video');

  if (!data) return null;

  const formatDuration = (seconds) => {
    if (!seconds) return 'Unknown';
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return [h, m, s].map(v => v.toString().padStart(2, '0')).filter((v, i) => v !== '00' || i > 0).join(':');
  };

  const formatSize = (bytes) => {
    if (!bytes) return 'Unknown size';
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 Byte';
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)));
    return Math.round(bytes / Math.pow(1024, i), 2) + ' ' + sizes[i];
  };

  return (
    <div className="max-w-4xl mx-auto px-4 -mt-16 relative z-20">
      <div className="card overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Left Side: Thumbnail & Info */}
          <div className="md:w-1/3 p-6 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-700">
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg mb-4 group">
              <img 
                src={data.thumbnail} 
                alt={data.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            </div>
            <h3 className="font-bold text-lg mb-3 line-clamp-2 dark:text-white">{data.title}</h3>
            <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                <span>{data.platform}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{formatDuration(data.duration)}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{data.uploader || 'Unknown Uploader'}</span>
              </div>
            </div>
          </div>

          {/* Right Side: Format Selection */}
          <div className="md:w-2/3 flex flex-col">
            {/* Tabs */}
            <div className="flex border-b border-gray-100 dark:border-gray-700">
              <button
                onClick={() => setActiveTab('video')}
                className={`flex-1 flex items-center justify-center gap-2 py-4 font-bold transition-all ${
                  activeTab === 'video' 
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50 dark:bg-blue-900/20' 
                    : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <Video className="w-5 h-5" />
                Video
              </button>
              <button
                onClick={() => setActiveTab('audio')}
                className={`flex-1 flex items-center justify-center gap-2 py-4 font-bold transition-all ${
                  activeTab === 'audio' 
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50 dark:bg-blue-900/20' 
                    : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <Music className="w-5 h-5" />
                Audio
              </button>
            </div>

            {/* Formats List */}
            <div className="p-6 flex-1 max-h-[400px] overflow-y-auto">
              <div className="space-y-3">
                {activeTab === 'video' ? (
                  data.formats && data.formats.length > 0 ? (
                    data.formats.map((f, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <div>
                          <span className="font-bold text-gray-800 dark:text-white">{f.resolution}</span>
                          <span className="ml-2 px-2 py-0.5 bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 rounded text-xs uppercase">{f.ext}</span>
                          <div className="text-xs text-gray-500 mt-1">{formatSize(f.filesize)}</div>
                        </div>
                        <button
                          onClick={() => onDownload(f.format_id, f.ext)}
                          disabled={downloading === f.format_id}
                          className="btn-success py-2 px-4 flex items-center gap-2 text-sm disabled:opacity-50"
                        >
                          {downloading === f.format_id ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          ) : (
                            <Download className="w-4 h-4" />
                          )}
                          Download
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-500 py-10">No video formats available</p>
                  )
                ) : (
                  data.audio_formats && data.audio_formats.length > 0 ? (
                    data.audio_formats.map((f, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <div>
                          <span className="font-bold text-gray-800 dark:text-white">Audio {f.quality > 0 ? `(${f.quality}k)` : ''}</span>
                          <span className="ml-2 px-2 py-0.5 bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 rounded text-xs uppercase">{f.ext}</span>
                          <div className="text-xs text-gray-500 mt-1">{formatSize(f.filesize)}</div>
                        </div>
                        <button
                          onClick={() => onDownload(f.format_id, f.ext)}
                          disabled={downloading === f.format_id}
                          className="btn-success py-2 px-4 flex items-center gap-2 text-sm disabled:opacity-50"
                        >
                          {downloading === f.format_id ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          ) : (
                            <Download className="w-4 h-4" />
                          )}
                          Download
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-500 py-10">No audio formats available</p>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetadataPreview;
