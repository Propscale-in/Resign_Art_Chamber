import LiteYouTube from "@/components/lite-youtube";
import type { Video } from "@/data/videos";

export default function VideoGrid({ videos }: { videos: Video[] }) {
  return (
    <div className="videos">
      {videos.map((video) => (
        <article key={video.id}>
          <LiteYouTube id={video.id} title={video.title} />
          <h3>{video.title}</h3>
          <p>{video.desc}</p>
        </article>
      ))}
    </div>
  );
}
