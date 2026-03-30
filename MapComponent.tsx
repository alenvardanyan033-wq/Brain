'use client';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';

const customIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

const favIcon = new L.Icon({
  // Золотой маркер для "Избранного" (одно из обязательных условий задачи)
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34]
});

export default function MapComponent({ items, onToggleFavorite }: { items: any[], onToggleFavorite: (id: string) => void }) {
  // Центрируем карту примерно на Москве
  const defaultCenter: [number, number] = [55.7558, 37.6173];

  return (
    <div className="h-[500px] w-full rounded-xl overflow-hidden border shadow-sm relative z-0">
      <MapContainer 
        center={defaultCenter} 
        zoom={5} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%', zIndex: 0 }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        />
        {items.map((item) => (
          <Marker 
            key={item.id} 
            position={[item.lat, item.lng]} 
            icon={item.isFavorite ? favIcon : customIcon}
          >
            <Popup>
              <div className="font-[var(--font-geist-sans)] p-1 min-w-[200px]">
                <h3 className="font-bold text-base leading-tight">{item.title}</h3>
                <p className="text-sm text-slate-600 mb-2 truncate">{item.company}</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {item.tags.map((tag: string) => (
                    <span key={tag} className="text-[10px] bg-blue-100/50 border border-blue-200 text-blue-700 px-2 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-xs font-semibold mb-2">{item.salary}</p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => onToggleFavorite(item.id)} 
                    className="text-xs flex-1 py-1.5 border rounded hover:bg-slate-50 text-center font-medium transition"
                  >
                    {item.isFavorite ? '🗑 Убрать' : '⭐ В избранное'}
                  </button>
                  <button className="text-xs flex-1 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 text-center font-medium transition">
                    Детали
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
