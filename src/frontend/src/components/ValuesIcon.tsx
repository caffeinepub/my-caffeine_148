interface ValuesIconProps {
  type: 'shield' | 'handshake' | 'equality' | 'rights';
  className?: string;
}

export default function ValuesIcon({ type, className = '' }: ValuesIconProps) {
  const positions = {
    shield: 'object-position: 0% 0%',
    handshake: 'object-position: 100% 0%',
    equality: 'object-position: 0% 100%',
    rights: 'object-position: 100% 100%'
  };

  const altTexts = {
    shield: 'Security icon - shield symbol',
    handshake: 'Dignity icon - handshake symbol',
    equality: 'Equality icon - balance scale symbol',
    rights: 'Rights icon - scroll symbol'
  };

  return (
    <div className={`values-icon-container ${className}`}>
      <img
        src="/assets/generated/values-icons-set.dim_256x256.png"
        alt={altTexts[type]}
        className="values-icon"
        style={{ objectPosition: positions[type].split(': ')[1] }}
      />
    </div>
  );
}
