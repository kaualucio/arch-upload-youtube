import React, { useState, useRef } from 'react';
import { Upload, FileVideo, X, CheckCircle2, AlertCircle } from 'lucide-react';

const VideoUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type.startsWith('video/')) {
        setFile(selectedFile);
        setStatus({ type: null, message: '' });
      } else {
        setStatus({ type: 'error', message: 'Por favor, selecione um arquivo de vídeo válido.' });
      }
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setStatus({ type: null, message: '' });
  
    const fileMetadataObj = {
      filename: file.name,
      mimeType: file.type,
      size: file.size,
    }
    try {
      const response = await fetch('http://localhost:3000/videos/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(fileMetadataObj),
      });
      
      const data = await response.json();
      
      const { urls, uploadId } = data;
      console.log(urls)
      const CHUNK_SIZE = 5 * 1024 * 1024

      const completedParts = await Promise.all(urls.map(async (url: string, index: number) => {
        const partNumber = index + 1
        const start = index * CHUNK_SIZE
        const end = Math.min(start + CHUNK_SIZE, file.size)
        const chunk = file.slice(start, end)


        const response = await fetch(url, {
          method: 'PUT',
          body: chunk,
        })
        
        if (response.ok) {
          // O ETag vem no header da resposta do S3
          const etag = response.headers.get('ETag');
          return { ETag: etag, PartNumber: partNumber };
        }
      }))
      
      const completedUpload = await fetch('http://localhost:3000/videos/complete-multipart-upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          completedUrls: completedParts,
          uploadId,
          videoId: data.videoId,
        }),
      })
      
      const completedUploadData = await completedUpload.json()
      console.log(completedUploadData)

      if (response.ok) {
        setStatus({ type: 'success', message: 'Vídeo enviado com sucesso!' });
        setFile(null);
      } else {
        throw new Error('Falha no upload');
      }
    } catch (error) {
      console.error(error);
      setStatus({ type: 'error', message: 'Ocorreu um erro ao enviar o vídeo. Tente novamente.' });
    } finally {
      setUploading(false);
    }
  };

  const clearFile = () => {
    setFile(null);
    setStatus({ type: null, message: '' });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="glass-card">
      <h1>CloudTube Upload</h1>
      <p className="subtitle">Compartilhe seus momentos com o mundo</p>

      {!file ? (
        <div 
          className="upload-area"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={48} className="upload-icon" />
          <h3>Arraste seu vídeo ou clique para buscar</h3>
          <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
            MP4, WebM ou OGG (Max. 100MB)
          </p>
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="video/*"
            style={{ display: 'none' }}
          />
        </div>
      ) : (
        <div className="file-box">
          <div className="file-info">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <FileVideo size={24} color="var(--primary)" />
              <div>
                <p style={{ fontWeight: 600 }}>{file.name}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>
            {!uploading && (
              <button onClick={clearFile} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <X size={20} />
              </button>
            )}
          </div>

          <button 
            className="btn-upload"
            onClick={handleUpload}
            disabled={uploading}
          >
            {uploading ? 'Enviando...' : 'Iniciar Upload'}
          </button>
        </div>
      )}

      {status.message && (
        <div className={`status-msg ${status.type}`}>
          {status.type === 'success' ? (
            <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
          ) : (
            <AlertCircle size={16} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
          )}
          {status.message}
        </div>
      )}
    </div>
  );
};

export default VideoUpload;
