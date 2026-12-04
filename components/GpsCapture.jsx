import { useState } from 'react';
import { MapPin, LocateFixed, AlertTriangle } from 'lucide-react';

export function GpsCapture({ onCapture }) {
  const [status, setStatus] = useState('idle');
  const [coords, setCoords] = useState(null);

  const activar = () => {
    if (!navigator.geolocation) {
      setStatus('unsupported');
      return;
    }
    setStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const c = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
          timestamp: new Date(pos.timestamp).toLocaleString('es-ES'),
        };
        setCoords(c);
        setStatus('granted');
        onCapture?.(c);
      },
      () => setStatus('denied'),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  if (status === 'granted' && coords) {
    return (
      <div className="banner success" style={{ marginBottom: 16 }}>
        <LocateFixed size={16} />
        Ubicación capturada ({coords.lat.toFixed(5)}, {coords.lng.toFixed(5)} · ±{Math.round(coords.accuracy)} m) — {coords.timestamp}
      </div>
    );
  }

  return (
    <div style={{ marginBottom: 16 }}>
      <button type="button" className="btn secondary" onClick={activar} disabled={status === 'loading'}>
        <MapPin size={16} /> {status === 'loading' ? 'Obteniendo ubicación…' : 'Activar ubicación GPS'}
      </button>
      {status === 'denied' && (
        <div className="banner privacy" style={{ marginTop: 10 }}>
          <AlertTriangle size={16} /> Permiso de ubicación denegado. Puedes continuar, pero el
          parte no incluirá el sello de geolocalización.
        </div>
      )}
      {status === 'unsupported' && (
        <div className="banner privacy" style={{ marginTop: 10 }}>
          <AlertTriangle size={16} /> Este dispositivo no admite geolocalización.
        </div>
      )}
      <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
        La ubicación solo se adjunta al parte del incidente, cifrada y visible únicamente para el
        Delegado/a de Protección o la autoridad competente.
      </p>
    </div>
  );
}
