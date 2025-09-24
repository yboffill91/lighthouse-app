import { AlertCircle, CheckCircle, MinusCircle, XCircle } from 'lucide-react';
import { getColor } from './helpers/getColor';

export const IconScore = ({ score }: { score: number | null }) => {
  const color = getColor({ score });

  return (
    <div className={`size-4 p-px rounded-full text-${color} flex-center`}>
      {score === null ? (
        <MinusCircle />
      ) : score < 0.5 ? (
        <XCircle />
      ) : score < 0.9 ? (
        <AlertCircle />
      ) : (
        <CheckCircle />
      )}
    </div>
  );
};
