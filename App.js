import React, { useEffect, useState } from "react";
import QrScanner from "react-qr-scanner";

export default function EwidencjaBrakowApp() {
  const [packNumber, setPackNumber] = useState("");
  const [scanning, setScanning] = useState(false);

  return (
    <div>
      <h1>Ewidencja braków — tablet</h1>
      <input
        placeholder="Numer paczki (skanuj lub wpisz)"
        value={packNumber}
        onChange={(e) => setPackNumber(e.target.value)}
      />
      <button onClick={() => setScanning(true)}>📷 Skanuj paczkę</button>

      {scanning && (
        <div>
          <QrScanner
            delay={500}
            onScan={(data) => {
              if (data) {
                const text = data.text || data;
                if (text) {
                  setPackNumber(text);
                  setScanning(false);
                }
              }
            }}
            onError={(err) => console.error(err)}
            style={{ width: "300px", height: "300px" }}
          />
          <button onClick={() => setScanning(false)}>Zamknij</button>
        </div>
      )}
    </div>
  );
}
