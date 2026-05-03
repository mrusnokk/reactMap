// src/pages/Home.tsx
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonSegment, IonSegmentButton, IonLabel } from '@ionic/react';
import { useState } from 'react';
import MyMap from '../components/MyMap';
import CityForm from '../components/CityForm';
import PlaceList from '../components/PlaceList';

interface Place {
  display_name: string;
  lat: number;
  lon: number;
}

const Home: React.FC = () => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [segment, setSegment] = useState<'search' | 'map'>('search');

  const handleAddPlace = (place: Place) => {
    setPlaces([...places, place]);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Vyhledávání míst</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSegment value={segment} onIonChange={(e) => setSegment(e.detail.value as 'search' | 'map')}>
            <IonSegmentButton value="search">
              <IonLabel>Vyhledávání</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="map">
              <IonLabel>Mapa</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {segment === 'search' ? (
          <>
            <CityForm onAddPlace={handleAddPlace} />
            <PlaceList places={places} />
          </>
        ) : (
          <MyMap places={places} />
        )}
      </IonContent>
    </IonPage>
  );
};

export default Home;