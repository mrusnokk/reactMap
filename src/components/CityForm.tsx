// src/components/CityForm.tsx
import { IonButton, IonInput, IonItem, IonLabel, useIonToast } from '@ionic/react';
import { useState } from 'react';

interface Place {
  display_name: string;
  lat: number;
  lon: number;
}

interface CityFormProps {
  onAddPlace: (place: Place) => void;
}

export default function CityForm({ onAddPlace }: CityFormProps) {
  const [cityName, setCityName] = useState('');
  const [loading, setLoading] = useState(false);
  const [presentToast] = useIonToast();

  const handleSearch = async () => {
    if (!cityName.trim()) {
      presentToast({
        message: 'Zadejte název místa',
        duration: 2000,
        color: 'warning'
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cityName)}`
      );
      const data = await response.json();

      if (data.length === 0) {
        presentToast({
          message: 'Místo nebylo nalezeno',
          duration: 2000,
          color: 'danger'
        });
        return;
      }

      const firstResult = data[0];
      const place: Place = {
        display_name: firstResult.display_name,
        lat: parseFloat(firstResult.lat),
        lon: parseFloat(firstResult.lon)
      };

      onAddPlace(place);
      setCityName('');
      presentToast({
        message: 'Místo úspěšně přidáno',
        duration: 1500,
        color: 'success'
      });
    } catch (error) {
      presentToast({
        message: 'Chyba při vyhledávání',
        duration: 2000,
        color: 'danger'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '16px' }}>
      <IonItem>
        <IonLabel position="stacked">Název místa</IonLabel>
        <IonInput
          value={cityName}
          onIonInput={(e) => setCityName(e.detail.value || '')}
          placeholder="Např. Ostrava, Praha..."
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
      </IonItem>
      <IonButton 
        expand="block" 
        onClick={handleSearch}
        disabled={loading}
        style={{ marginTop: '16px' }}
      >
        {loading ? 'Hledám...' : 'Vyhledat'}
      </IonButton>
    </div>
  );
}