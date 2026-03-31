"use client";

import { useEffect, useState } from "react";

export default function TimeframeGrid({ timeframe, onSymbolClick }) {
  const [symbols, setSymbols] = useState([]);
  const [images, setImages] = useState({});
  const [now, setNow] = useState(Date.now());

  const tfMap = { "3m":"3","5m":"5","15m":"15","30m":"30","60m":"60","4H":"4H" };

  useEffect(() => {
    async function loadSymbols() {
      try {
        const res = await fetch("/api/symbols", { cache: "no-store" });
        const data = await res.json();
        if (Array.isArray(data)) setSymbols(data);
        else if (Array.isArray(data.symbols)) setSymbols(data.symbols);
      } catch (err) { console.error(err); }
    }
    loadSymbols();
  }, []);

  const fetchImages = async () => {
    const newImages = {};
    for (let s of symbols) {
      const tfParam = tfMap[timeframe] || timeframe;
      const url = `/api/images?symbol=${s}&timeframe=${tfParam}&t=${Date.now()}`;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Image not found");
        const blob = await res.blob();
        newImages[s] = { url, createdAt: Date.now(), hash: blob.size };
      } catch {
        newImages[s] = { url, createdAt: Date.now(), hash:0, placeholder:true };
      }
    }
    setImages(newImages);
  };

  useEffect(() => {
    if (!symbols.length) return;
    fetchImages();
    const interval = setInterval(fetchImages, 60000);
    return () => clearInterval(interval);
  }, [symbols, timeframe]);

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(interval);
  }, []);

  const timeAgo = ts => {
    const diff = Math.floor((now - ts)/1000);
    if(diff<10) return "just now";
    if(diff<60) return `${diff} sec ago`;
    if(diff<3600) return `${Math.floor(diff/60)} min ago`;
    return `${Math.floor(diff/3600)} hr ago`;
  };

  return (
    <div className="grid-container">
      {symbols.map(s => {
        const data = images[s];
        return (
          <div
            key={s}
            className="grid-item"
            style={{ background: data?.placeholder ? "#ccc" : "#eee", cursor:"pointer" }}
            onClick={() => {
              // وقتی روی عکس کلیک شد، mode به layout تغییر کنه و symbol انتخاب شده آپدیت بشه
              if(onSymbolClick) onSymbolClick(s);
            }}
          >
            <img
              src={data?.url}
              alt={s}
              style={{ maxWidth:"100%", maxHeight:"100%", objectFit:"contain" }}
            />
            {data && <span className="timeago">{timeAgo(data.createdAt)}</span>}
            <span className="symbol-label">{s}</span>
          </div>
        )
      })}
      <style jsx>{`
        .grid-container {
          display: grid;
          gap: 6px;
          padding: 6px;
          grid-template-columns: repeat(4, 1fr);
        }
        @media(max-width:1024px) {
          .grid-container { grid-template-columns: repeat(3, 1fr); }
        }
        @media(max-width:768px) {
          .grid-container { grid-template-columns: repeat(1, 1fr); }
        }
        .grid-item {
          position: relative;
          border:1px solid #333;
          display:flex;
          align-items:center;
          justify-content:center;
          min-height:120px;
          font-size:12px;
          color:#000;
          text-align:center;
        }
        .timeago {
          position:absolute;
          top:2px; left:2px;
          font-size:10px;
          background: rgba(255,255,255,0.7);
          padding:1px 3px;
          border-radius:2px;
        }
        .symbol-label {
          position:absolute;
          bottom:2px; left:2px;
          font-size:10px;
          background: rgba(255,255,255,0.7);
          padding:1px 3px;
          border-radius:2px;
        }
      `}</style>
    </div>
  )
}