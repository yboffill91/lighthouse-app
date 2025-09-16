import { cn, titleFont } from '@/lib';

const HomePage = () => {
  return (
    <div>
      <p className={cn('')}>Prueba de Inter</p>
      <p className={cn('', titleFont.className)}>Prueba de Relaway</p>
    </div>
  );
};

export default HomePage;
