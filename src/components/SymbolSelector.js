"use client";

import { useEffect, useState } from "react";
import html2canvas from "html2canvas";
import { FiCamera } from "react-icons/fi";
import { SiTradingview } from "react-icons/si";

export default function SymbolSelector({ 
  mode, setMode, symbols, selectedSymbol, setSelectedSymbol, selectedTimeframe, setSelectedTimeframe
}) {
  const [timeframes] = useState(["3m", "5m", "15m", "30m", "60m", "4H"]);


  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "10px",
        background: "#1e1e1e",
        borderRadius: "8px",
        color: "#fff",
        flexWrap: "wrap",
      }}
    >
      {/* Mode */}
      <select
        value={mode}
        onChange={(e) => {
          const val = e.target.value;
          setMode(val);
          // if (val !== "layout") setSelectedSymbol(""); // reset symbol if not layout
          // setSelectedTimeframe("3m");
        }}
        style={{
          padding: "5px 8px",
          borderRadius: "5px",
          border: "1px solid #555",
          background: "#2e2e2e",
          color: "#fff",
          minWidth: "130px",
        }}
      >
        <option value="" disabled>Please choose a view</option>
        <option value="layout">By Symbol</option>
        <option value="timeframe">By Timeframe</option>
      </select>

      {/* Symbol Select */}
      {mode === "layout" && (
        <select
          value={selectedSymbol}
          onChange={(e) => setSelectedSymbol(e.target.value)}
          style={{
            padding: "5px 8px",
            borderRadius: "5px",
            border: "1px solid #555",
            background: "#2e2e2e",
            color: "#fff",
            minWidth: "100px",
          }}
        >
          <option value="">Symbol</option>
          {symbols.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      )}

      {/* Timeframe Select */}
      {mode === "timeframe" && (
        <select
          value={selectedTimeframe}
          onChange={(e) => setSelectedTimeframe(e.target.value)}
          style={{
            padding: "5px 8px",
            borderRadius: "5px",
            border: "1px solid #555",
            background: "#2e2e2e",
            color: "#fff",
            minWidth: "80px",
          }}
        >
          {timeframes.map((tf) => (
            <option key={tf} value={tf}>
              {tf}
            </option>
          ))}
        </select>
      )}

      {/* Icons */}
      {mode === "layout" && selectedSymbol && (
        <>
          <SiTradingview
            size={24}
            color="#4caf50"
            style={{ cursor: "pointer" }}
            title="Open in TradingView"
            onClick={() => {
              const tf = selectedTimeframe || "3m";
              const url = `https://www.tradingview.com/chart/?symbol=${selectedSymbol}&interval=${tf}`;
              window.open(url, "_blank");
            }}
          />
          <FiCamera
            size={24}
            color="#2196f3"
            style={{ cursor: "pointer" }}
            title="Take Screenshot"
            onClick={() => {
              const elem = document.body;
              html2canvas(elem).then((canvas) => {
                const a = document.createElement("a");
                const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
                a.download = `${selectedSymbol}_${timestamp}.png`;
                a.href = canvas.toDataURL("image/png");
                a.click();
              });
            }}
          />
        </>
      )}
    </div>
  );
}