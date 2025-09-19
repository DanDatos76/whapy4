"use client";
import { useState } from "react";
import styles from "../styles/Videos.module.css";

const videos = [
  {
    id: 1,
    title: "Video 1",
    thumbnail: "/11.jpg",
    src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 2,
    title: "Video 2",
    thumbnail: "/11.jpg",
    src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 3,
    title: "Video 3",
    thumbnail: "/11.jpg",
    src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
 

];

export default function Videos() {
  const [active, setActive] = useState(null);

  const toggleVideo = (id) => {
    setActive(active === id ? null : id);
  };

  return (
    <section className={styles.videoSection}>
      <div className={styles.grid}>
        {videos.map((video) => (
          <div
            key={video.id}
            className={`${styles.card} ${active === video.id ? styles.active : ""}`}
            onClick={() => toggleVideo(video.id)}
          >
            {active === video.id ? (
              <iframe
                src={video.src}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                <img src={video.thumbnail} alt={video.title} />
                <h3>{video.title}</h3>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
