import React, { useEffect, useRef } from 'react';
import shaka from 'shaka-player/dist/shaka-player.compiled.js';

const VideoPlayer: React.FC<{ src: string }> = ({ src }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Inicializa o player
    const player = new shaka.Player(videoRef.current);

    // Configurações e eventos
    player.addEventListener('error', (event: any) => {
      console.error('Erro no Shaka Player:', event.detail);
    });

    // Carrega a fonte (HLS ou DASH)
    const loadVideo = async () => {
      try {
        await player.load(src);
        console.log('Vídeo carregado com sucesso!');
      } catch (error) {
        console.error('Erro ao carregar vídeo:', error);
      }
    };

    loadVideo();

    // Cleanup: Destrói o player quando o componente for desmontado
    return () => {
      player.destroy();
    };
  }, [src]);

  return (
    <div ref={containerRef} style={{ width: '100%', maxWidth: '800px' }}>
      <video
        className='main-video'
        ref={videoRef}
        style={{ width: '100%', height: 'auto' }}
        controls
        autoPlay
        src={src}
      />
    </div>
  );
};

export {VideoPlayer};