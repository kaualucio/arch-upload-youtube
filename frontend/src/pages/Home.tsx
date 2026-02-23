import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, PlusCircle } from 'lucide-react';

interface Video {
  id: string;
  filename: string;
  url: string;
  status: string;
}

const Home: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/videos')
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) {
          console.log(data)
          setVideos(data.data);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <header className="header">
        <h1>Meus Vídeos</h1>
        <Link to="/upload" className="btn-icon">
          <PlusCircle size={24} />
          <span>Upload</span>
        </Link>
      </header>

      {loading ? (
        <p className="loading">Carregando...</p>
      ) : (
        <div className="video-grid">
          {videos.length === 0 ? (
            <p className="empty-state">Nenhum vídeo encontrado.</p>
          ) : (
            videos.map((video) => (
              <Link to={`/video/${video.id}`} key={video.id} className="video-card">
                <div className="video-thumbnail">
                   <PlayCircle size={48} className="play-icon" />
                </div>
                <div className="video-info">
                  <h3>{video.filename}</h3>
                  <span className={`status-badge ${video.status}`}>{video.status}</span>
                </div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
