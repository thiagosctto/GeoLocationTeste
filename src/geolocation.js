import React, { useEffect, useState } from 'react';

export default function Localizacao() {
  const [local, setLocal] = useState(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocal({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Erro ao obter localização:", error);
        }
      );
    } else {
      console.log("Geolocalização não suportada pelo navegador.");
    }
  }, []);

  return (
    <div>
      {local ? (
        <p>Latitude: {local.latitude}, Longitude: {local.longitude}</p>
      ) : (
        <p>Carregando localização...</p>
      )}
    </div>
  );
}
