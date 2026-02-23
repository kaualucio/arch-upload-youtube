import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { VideoPlayer } from '../components/video-player';

interface Video {
  id: string;
  filename: string;
  url: string;
}

const Player: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // In a real app we'd have GET /videos/:id, for now we list all and find one
    // or we assume the URL is already updated by the webhook.
    fetch('http://localhost:3000/videos')
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) {
          const found = data.data.find((v: Video) => v.id === id);
          setVideo(found || null);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page-container"><p>Carregando...</p></div>;
  if (!video) return <div className="page-container"><p>Vídeo não encontrado.</p></div>;

  return (
    <div className="page-container">
      <header className="header">
        <button onClick={() => navigate(-1)} className="btn-icon">
          <ArrowLeft size={24} />
          <span>Voltar</span>
        </button>
        <h1>{video.filename}</h1>
      </header>

      <div className="player-container">
        {video.url ? (
         <VideoPlayer src={video.url} />
        ) : (
          <div className="video-processing">
            <p>O vídeo ainda está sendo processado...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Player;
