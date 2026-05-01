import { useEffect, useRef } from 'react';
import L from 'leaflet';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl
});

const spots = [
  { name: '東京湾', position: [35.623, 139.771], note: 'シーバス・アジ狙い' },
  { name: '横浜沖', position: [35.443, 139.638], note: '堤防釣りの人気エリア' },
  { name: '江の島', position: [35.300, 139.480], note: '季節で青物も狙えるポイント' }
];

export default function App() {
  const containerRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [35.55, 139.65],
      zoom: 10,
      zoomControl: true
    });

    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    spots.forEach((spot) => {
      L.marker(spot.position)
        .addTo(map)
        .bindPopup(`<strong>${spot.name}</strong><br>${spot.note}`);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <main className="app-shell">
      <header className="app-header">
        <p>Fishing Map</p>
        <h1>Angler App</h1>
      </header>
      <section ref={containerRef} className="map" aria-label="釣りポイント地図" />
    </main>
  );
}
