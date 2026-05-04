import { OGCard } from './components/OGCard';
import { OGCompass } from './components/OGCompass';

type Props = {
  coordinate: {
    x: number;
    y: number;
  };
};

export function ResultOGImage({ coordinate }: Props) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#020617',
        padding: 60,
        boxSizing: 'border-box',
        direction: 'rtl',
      }}
    >
      <OGCard>
        <OGCompass coordinate={coordinate} />
      </OGCard>
    </div>
  );
}
