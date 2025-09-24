export const getColor = ({ score }: { score: number | null }) => {
  return score === null
    ? 'muted'
    : score < 0.5
    ? 'destructive'
    : score >= 0.5 && score < 0.9
    ? 'warning'
    : 'success';
};
