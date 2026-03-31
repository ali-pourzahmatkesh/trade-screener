// src/app/api/symbols/route.js
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "symbols.json");
    const data = fs.readFileSync(filePath, "utf-8");

    // فرض کنیم symbols.json یه آرایه هست، مثلا: ["ETHUSD","XAUUSD"]
    const symbols = JSON.parse(data);

    // فقط همون آرایه رو JSON کنیم
    return new Response(JSON.stringify(symbols), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Error reading symbols.json:", err.message);
    return new Response(JSON.stringify([]), {
      headers: { "Content-Type": "application/json" },
      status: 500,
    });
  }
}