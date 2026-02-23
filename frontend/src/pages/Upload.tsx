import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload } from 'lucide-react';

const UploadPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setError(null);

    try {
      // 1. Iniciar upload
      const response = await fetch('http://localhost:3000/videos/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: file.name,
          mimeType: file.type,
          size: file.size,
        }),
      });

      const startData = await response.json();
      if (!startData.ok) throw new Error(startData.error || 'Erro ao iniciar upload');

      const { videoId, urls, uploadId } = startData.data;
      const CHUNK_SIZE = 5 * 1024 * 1024;

      // 2. Upload dos chunks
      const completedParts = await Promise.all(
        urls.map(async (url: string, index: number) => {
          const start = index * CHUNK_SIZE;
          const end = Math.min(start + CHUNK_SIZE, file.size);
          const chunk = file.slice(start, end);

          const res = await fetch(url, { method: 'PUT', body: chunk });
          if (!res.ok) throw new Error('Erro no chunk upload');
          
          return { ETag: res.headers.get('ETag'), PartNumber: index + 1 };
        })
      );

      // 3. Finalizar upload
      const finishResponse = await fetch('http://localhost:3000/videos/complete-multipart-upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          completedUrls: completedParts,
          uploadId,
          videoId,
        }),
      });

      const finishData = await finishResponse.json();
      if (!finishData.ok) throw new Error(finishData.error || 'Erro ao finalizar upload');

      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Falha no upload');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="page-container">
      <header className="header">
        <button onClick={() => navigate(-1)} className="btn-icon">
          <ArrowLeft size={24} />
          <span>Voltar</span>
        </button>
        <h1>Upload de Vídeo</h1>
      </header>

      <div className="upload-container">
        <div className="upload-box" onClick={() => fileInputRef.current?.click()}>
          <Upload size={32} />
          <p>{file ? file.name : 'Selecionar arquivo'}</p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="video/*" 
            style={{ display: 'none' }} 
          />
        </div>

        {error && <p className="error-msg">{error}</p>}

        <button 
          className="btn-primary" 
          onClick={handleUpload} 
          disabled={!file || uploading}
        >
          {uploading ? 'Enviando...' : 'Fazer Upload'}
        </button>
      </div>
    </div>
  );
};

export default UploadPage;
