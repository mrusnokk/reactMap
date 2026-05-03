// src/components/PlaceList.tsx
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonItem, IonLabel, IonList } from '@ionic/react';

interface Place {
  display_name: string;
  lat: number;
  lon: number;
}

interface PlaceListProps {
  places: Place[];
}

export default function PlaceList({ places }: PlaceListProps) {
  if (places.length === 0) {
    return (
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Historie vyhledávání</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          Zatím jste nevyhledali žádné místo.
        </IonCardContent>
      </IonCard>
    );
  }

  return (
    <IonCard>
      <IonCardHeader>
        <IonCardTitle>Historie vyhledávání ({places.length})</IonCardTitle>
      </IonCardHeader>
      <IonCardContent style={{ padding: 0 }}>
        <IonList>
          {places.map((place, index) => (
            <IonItem key={index}>
              <IonLabel>
                <h2>{place.display_name}</h2>
                <p>Souřadnice: {place.lat.toFixed(4)}, {place.lon.toFixed(4)}</p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonCardContent>
    </IonCard>
  );
}