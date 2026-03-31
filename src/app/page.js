"use client";

import { useState, useEffect } from "react";
import SymbolSelector from "../components/SymbolSelector";
import ImageGrid from "../components/ImageGrid";
import TimeframeGrid from "../components/TimeframeGrid";

export default function HomePage() {
  const [mode, setMode] = useState(""); // default "" یعنی Please choose a view
  const [symbols, setSymbols] = useState([]);
  const [selectedSymbol, setSelectedSymbol] = useState("");
  const [selectedTimeframe, setSelectedTimeframe] = useState("3m");

  // load symbols once
  useEffect(() => {
    async function loadSymbols() {
      try {
        const res = await fetch("/api/symbols", { cache: "no-store" });
        const data = await res.json();
        if (Array.isArray(data)) setSymbols(data);
        else if (Array.isArray(data.symbols)) setSymbols(data.symbols);
        else console.error("Unexpected symbols format:", data);
      } catch (err) {
        console.error("Failed to load symbols:", err);
      }
    }
    loadSymbols();
  }, []);


  const handleSymbolClick = (symbol) => {
    setMode("layout"); // وقتی روی یک symbol در TimeframeGrid کلیک میشه، حالت رو به layout تغییر بده
    setSelectedSymbol(symbol); // symbol کلیک شده رو انتخاب کن
  };

  return (
    <div>
      <SymbolSelector  mode={mode} setMode={setMode} symbols={symbols}  selectedSymbol={selectedSymbol} setSelectedSymbol={setSelectedSymbol} selectedTimeframe={selectedTimeframe} setSelectedTimeframe={setSelectedTimeframe}/>
      {mode === "layout" && selectedSymbol!="" && (
        <ImageGrid symbol={selectedSymbol} />
      )}
      {mode === "timeframe" && selectedTimeframe!="" && (
        <TimeframeGrid timeframe={selectedTimeframe} onSymbolClick={handleSymbolClick} />
      )}
    </div>
  );
}