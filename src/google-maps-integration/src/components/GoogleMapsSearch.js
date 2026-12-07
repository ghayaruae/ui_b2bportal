import React, { useState } from 'react';
import { GoogleMap, LoadScript, Autocomplete } from '@react-google-maps/api';

const GoogleMapsSearch = ({ setCompleteAddress, setCity, setPincode }) => {
  const [address, setAddress] = useState('');

  const onPlaceChanged = (autocomplete) => {
    const place = autocomplete.getPlace();
    if (place && place.address_components) {
      const addressComponents = place.address_components;
      const city = addressComponents.find(component => component.types.includes('locality'))?.long_name || '';
      const zipCode = addressComponents.find(component => component.types.includes('postal_code'))?.long_name || '';
      setCompleteAddress(place.formatted_address);
      setCity(city);
      setPincode(zipCode);
    }
  };

  return (
    <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY}>
      <GoogleMap
        id="example-map"
        mapContainerStyle={{ height: "400px", width: "800px" }}
        zoom={10}
        center={{ lat: -34.397, lng: 150.644 }}
      >
        <Autocomplete onPlaceChanged={onPlaceChanged}>
          <input
            type="text"
            placeholder="Search for a location"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </Autocomplete>
      </GoogleMap>
    </LoadScript>
  );
};

export default GoogleMapsSearch;