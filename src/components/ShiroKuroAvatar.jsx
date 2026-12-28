import { useState } from 'react';
import { AVATAR_SRC } from '../data/chatData';

const FALLBACK_LABEL = {
  both: 'S&K',
  Shiro: 'S',
  Kuro: 'K',
};

export default function ShiroKuroAvatar({ speaker = 'both', size = 32, className = '' }) {
  const [failed, setFailed] = useState(false);
  const frame = speaker === 'Shiro' ? 'sk-avatar-shiro' : speaker === 'Kuro' ? 'sk-avatar-kuro' : '';
  const fontSize = Math.max(10, Math.round(size * 0.34));

  return (
    <span
      className={`sk-avatar ${frame} ${className}`}
      style={{ width: size, height: size, flexShrink: 0 }}
      aria-hidden="true"
    >
      {!failed ? (
        <img
          src={AVATAR_SRC}
          alt=""
          draggable="false"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="sk-avatar-fallback" style={{ fontSize }}>
          {FALLBACK_LABEL[speaker] || 'S&K'}
        </span>
      )}
    </span>
  );
}
