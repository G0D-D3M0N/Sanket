import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { mockVolunteers, mockRoutes } from '../../data/mockData';
import { getCurrentLocation } from '../../utils';

// Fix Leaflet marker icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom Icons
const volunteerIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const userIcon = new L.DivIcon({
  className: 'custom-div-icon',
  html: "<div style='background-color:#3B82F6; width:15px; height:15px; border-radius:50%; border:2px solid white; box-shadow: 0 0 0 10px rgba(59, 130, 246, 0.3); animation: pulse-blue 1.5s infinite;'></div>",
  iconSize: [30, 30],
  iconAnchor: [15, 15]
});

// Helper to update map view
const MapUpdater = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, 14);
  }, [center, map]);
  return null;
};

export const SafetyMap = ({ showVolunteers = true, showRoutes = true }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentLocation().then(loc => {
      setUserLocation([loc.lat, loc.lng]);
      setLoading(false);
    });
  }, []);

  const getRouteColor = (route) => {
    const hour = new Date().getHours();
    if (hour >= 20 || hour < 6) return route.timeBasedSafety.night.color;
    if (hour >= 18) return route.timeBasedSafety.evening.color;
    return route.timeBasedSafety.day.color;
  };

  const getColorHex = (colorName) => {
    switch (colorName) {
      case 'green': return '#10B981';
      case 'yellow': return '#F59E0B';
      case 'red': return '#EF4444';
      default: return '#3B82F6';
    }
  };

  if (loading) {
    return (
      <div className="h-[400px] w-full bg-gray-100 animate-pulse rounded-xl flex items-center justify-center">
        <span className="text-gray-400 font-medium">Loading Map...</span>
      </div>
    );
  }

  return (
    <div className="relative z-0 h-[600px] w-full rounded-xl overflow-hidden shadow-lg border border-gray-200">
      <MapContainer 
        center={userLocation || [19.0760, 72.8777]} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {userLocation && (
          <>
            <Marker position={userLocation} icon={userIcon}>
              <Popup>You are here</Popup>
            </Marker>
            <MapUpdater center={userLocation} />
          </>
        )}

        {showVolunteers && mockVolunteers.map(vol => (
          <Marker 
            key={vol.id} 
            position={[vol.location.lat, vol.location.lng]} 
            icon={volunteerIcon}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-lg">{vol.name}</h3>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                    vol.level === 'Platinum' ? 'bg-purple-100 text-purple-700' :
                    vol.level === 'Gold' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {vol.level} Volunteer
                  </span>
                  {vol.verified && <span className="text-blue-500 text-xs">✓ Verified</span>}
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  Rating: {vol.rating} ⭐ • {vol.distance} away
                </p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {vol.services.map(s => (
                    <span key={s} className="text-[10px] bg-gray-50 border border-gray-200 px-1.5 py-0.5 rounded text-gray-500">
                      {s}
                    </span>
                  ))}
                </div>
                <button className="w-full bg-blue-600 text-white py-1.5 rounded text-sm font-bold hover:bg-blue-700">
                  Request Help
                </button>
              </div>
            </Popup>
          </Marker>
        ))}

        {showRoutes && mockRoutes.map(route => {
          const colorName = getRouteColor(route);
          const colorHex = getColorHex(colorName);
          
          return (
            <Polyline 
              key={route.id}
              positions={route.coordinates.map(c => [c.lat, c.lng])}
              pathOptions={{ 
                color: colorHex,
                weight: 6,
                opacity: 0.8,
                lineCap: 'round'
              }}
            >
              <Popup>
                <div className="p-1">
                  <h3 className="font-bold">{route.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-bold px-2 py-0.5 rounded text-white" style={{ backgroundColor: colorHex }}>
                      Safety: {route.safetyRating}/5
                    </span>
                    <span className="text-xs text-gray-500">{route.reviewCount} reviews</span>
                  </div>
                </div>
              </Popup>
            </Polyline>
          );
        })}
      </MapContainer>
      
      {/* Legend */}
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md z-[1000] text-xs space-y-2 border border-gray-200">
        <div className="font-bold mb-1 text-gray-700">Route Safety</div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-1.5 bg-green-500 rounded-full"></div>
          <span>Safe</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-1.5 bg-yellow-500 rounded-full"></div>
          <span>Caution</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-1.5 bg-red-500 rounded-full"></div>
          <span>Danger</span>
        </div>
      </div>
    </div>
  );
};
