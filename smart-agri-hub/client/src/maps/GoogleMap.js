import React, { useState, useEffect } from 'react';

const GoogleMap = ({ latitude, longitude, markers = [], zoom = 12, onMapClick = null }) => {
  const [map, setMap] = useState(null);
  const mapRef = React.useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const googleMap = new window.google.maps.Map(mapRef.current, {
      zoom,
      center: { lat: latitude, lng: longitude },
      mapTypeId: window.google.maps.MapTypeId.ROADMAP,
    });

    setMap(googleMap);

    // Add user location marker
    new window.google.maps.Marker({
      position: { lat: latitude, lng: longitude },
      map: googleMap,
      title: 'Your Location',
      icon: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png',
    });

    // Add custom markers
    markers.forEach((marker) => {
      new window.google.maps.Marker({
        position: { lat: marker.latitude, lng: marker.longitude },
        map: googleMap,
        title: marker.title,
      });
    });

    // Handle map clicks
    if (onMapClick) {
      googleMap.addListener('click', (e) => {
        onMapClick(e.latLng.lat(), e.latLng.lng());
      });
    }
  }, [latitude, longitude, markers, zoom, onMapClick]);

  return (
    <div
      ref={mapRef}
      style={{
        width: '100%',
        height: '400px',
        borderRadius: '8px',
        overflow: 'hidden',
      }}
    />
  );
};

export default GoogleMap;
