import avatarSaludo from '../assets/avatar-guardian.png';
import avatarCelebrando from '../assets/avatar-celebrando.png';
import avatarAlerta from '../assets/avatar-alerta.png';
import avatarConsolando from '../assets/avatar-consolando.png';

const POSES = {
  saludo: avatarSaludo,
  celebrando: avatarCelebrando,
  alerta: avatarAlerta,
  consolando: avatarConsolando,
};

export function Mascot({ text, pose = 'saludo', size = 56 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
      <img src={POSES[pose]} alt="L.King" style={{ width: size, height: size, objectFit: 'contain', flexShrink: 0 }} />
      {text && (
        <div style={{ background: '#eaf1f9', borderRadius: 14, padding: '10px 14px', fontSize: 13 }}>
          <strong style={{ color: 'var(--primary)' }}>L.King:</strong> {text}
        </div>
      )}
    </div>
  );
}
