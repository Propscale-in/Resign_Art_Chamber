"use client";

import { useState } from "react";

export default function LiteYouTube({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);
  const frameStyle = {
    position: "absolute" as const,
    inset: 0,
    width: "100%",
    height: "100%",
    border: 0,
  };

  return (
    <div
      style={{
        position: "relative",
        aspectRatio: "16 / 9",
        overflow: "hidden",
        background: "#000",
      }}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          style={frameStyle}
        />
      ) : (
        <button
          className="btn"
          type="button"
          aria-label={`Play video: ${title}`}
          onClick={() => setPlaying(true)}
          style={{
            ...frameStyle,
            display: "block",
            padding: 0,
            border: 0,
            borderRadius: 0,
            background: "transparent",
          }}
        >
          <img
            src={`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`}
            alt=""
            width={480}
            height={360}
            loading="lazy"
            decoding="async"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              borderRadius: 12,
              padding: "10px 20px",
              background: "rgba(0, 0, 0, .75)",
              color: "#fff",
            }}
          >
            Play
          </span>
        </button>
      )}
    </div>
  );
}
