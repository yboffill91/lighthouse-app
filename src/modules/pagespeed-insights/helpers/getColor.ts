export const getColor = ({ score }: { score: number | null }) => {
  return score && score < 0.5
    ? 'destructive'
    : score && score >= 0.5 && score < 0.9
    ? 'warning'
    : score === null
    ? 'gray-400'
    : 'success';
};
