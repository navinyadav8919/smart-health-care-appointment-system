import React, { useState, useEffect } from 'react';
import { getEmergencyVideos } from '../services/api';
import { Video, Play } from 'lucide-react';

const EmergencyVideos = () => {
  const [videos, setVideos] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVideos();
  }, [selectedCategory]);

  const fetchVideos = async () => {
    try {
      const category = selectedCategory === 'all' ? '' : selectedCategory;
      const response = await getEmergencyVideos(category);
      setVideos(response.data);
    } catch (error) {
      console.error('Error fetching videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['all', 'Life-Saving', 'Choking', 'Bleeding', 'Burns', 'Fractures'];

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">
          <Video />
          Emergency Tutorial Videos
        </h2>
      </div>

      <div className="form-group">
        <label className="form-label">Filter by Category</label>
        <select
          className="form-control"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="grid grid-3">
          {videos.map((video) => (
            <div
              key={video.id}
              className="video-card"
              onClick={() => window.open(video.url, '_blank')}
            >
              <img src={video.thumbnail} alt={video.title} className="video-thumbnail" />
              <div className="video-content">
                <div className="video-title">{video.title}</div>
                <div className="video-description">{video.description}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    ⏱️ {video.duration}
                  </span>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                    <Play size={16} />
                    Watch
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmergencyVideos;
