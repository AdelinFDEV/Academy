
interface Props {
  youtubeId: string;
  title: string;
}

export default function GuideVideoEmbed({ youtubeId, title }: Props) {
  return (
    <div>
      <p className="gbc-video-titulo">Míralo en vídeo</p>
      <div className="gbc-video-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
}
