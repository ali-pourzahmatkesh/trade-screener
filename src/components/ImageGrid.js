"use client";

import { useEffect, useState } from "react";

const timeFrames = ["3", "5", "15", "30", "60", "4H"];

export default function ImageGrid({ symbol }) {
  const [images, setImages] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);
  const [now, setNow] = useState(Date.now());

  const fetchImages = async () => {
    for (let tf of timeFrames) {
      const url = `/api/images?symbol=${symbol}&timeframe=${tf}&t=${Date.now()}`;

      try {
        const res = await fetch(url);
        const blob = await res.blob();
        const newHash = blob.size; // simple fingerprint

        setImages((prev) => {
          const old = prev[tf];
          if (!old || old.hash !== newHash) {
            return {
              ...prev,
              [tf]: {
                url,
                createdAt: Date.now(),
                hash: newHash,
              },
            };
          }
          return prev;
        });
      } catch (e) {
        console.error(e);
      }
    }
  };

  useEffect(() => {
    if (!symbol) return;

    fetchImages();
    const interval = setInterval(fetchImages, 60000); // update images every 60s

    return () => clearInterval(interval);
  }, [symbol]);

  // update timeAgo every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(interval);
  }, []);

  const timeAgo = (timestamp) => {
    const diff = Math.floor((now - timestamp) / 1000);

    if (diff < 10) return "just now";
    if (diff < 60) return `${diff} sec ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    return `${Math.floor(diff / 3600)} hr ago`;
  };

  const renderBox = (tf) => {
    const data = images[tf];

    return (
      <div
        key={tf}
        style={{
          flex: 1,
          margin: "2px",
          position: "relative",
          overflow: "hidden",
          border: "1px solid #333",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#eee",
          color: "#000",
        }}
      >
        {/* timeframe label */}
        <span
          style={{
            position: "absolute",
            top: "2px",
            left: "2px",
            fontSize: "10px",
            fontWeight: "bold",
            background: "rgba(255,255,255,0.7)",
            padding: "1px 3px",
            borderRadius: "2px",
          }}
        >
          {tf}
        </span>

        {/* image */}
        {data?.url ? (
          <img
            src={data.url}
            alt={`${symbol}-${tf}`}
            onClick={() => setSelectedImage(data.url)}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
              display: "block",
              cursor: "pointer",
            }}
          />
        ) : (
          <span>Loading...</span>
        )}

        {/* time ago */}
        {data && (
          <span
            style={{
              position: "absolute",
              bottom: "2px",
              left: "2px",
              fontSize: "10px",
              background: "rgba(255,255,255,0.7)",
              padding: "1px 3px",
              borderRadius: "2px",
            }}
          >
            {timeAgo(data.createdAt)}
          </span>
        )}
      </div>
    );
  };

  return (
    <div style={{ width: "100vw", height: "100vh", boxSizing: "border-box" }}>
      {/* row 1: 60% */}
      <div style={{ display: "flex", height: "60%" }}>
        {["3", "5"].map(renderBox)}
      </div>

      {/* row 2: 30% */}
      <div style={{ display: "flex", height: "30%" }}>
        {["15", "30", "60", "4H"].map(renderBox)}
      </div>

      {/* modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <img
            src={selectedImage}
            alt="full"
            style={{
              maxWidth: "95%",
              maxHeight: "95%",
              objectFit: "contain",
            }}
          />
        </div>
      )}
    </div>
  );
}
