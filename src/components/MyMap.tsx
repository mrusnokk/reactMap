import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix pro ikony markerů - použití CDN
const icon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface Place {
  display_name: string;
  lat: number;
  lon: number;
}

interface MyMapProps {
  places: Place[];
}

export default function MyMap({ places }: MyMapProps) {
  const defaultCenter: [number, number] = [49.8209, 18.2625];
  const center: [number, number] = places.length > 0 
    ? [places[places.length - 1].lat, places[places.length - 1].lon]
    : defaultCenter;

  return (
    <MapContainer 
      center={center} 
      zoom={8} 
      style={{ height: '70vh', width: '100%' }}
      key={`${center[0]}-${center[1]}`}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      
      {places.map((place, index) => (
        <Marker key={index} position={[place.lat, place.lon]} icon={icon}>
          <Popup>{place.display_name}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}