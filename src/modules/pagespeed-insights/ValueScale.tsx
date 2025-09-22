'use client';
import { cn } from '@/lib/utils';

interface ValueScaleProps {
  value: number | null;
  initial?: number;
  success: number;
  warning: number;
  destructive: number;
  className?: string;
  showLabels?: boolean;
  height?: number;
}

export function ValueScale({
  value,
  initial = 0,
  success,
  warning,
  destructive,
  className,
  showLabels = true,
  height = 5,
}: ValueScaleProps) {
  const actualValue = value ?? 0;

  // Calcular el valor final según la lógica especificada
  const final = destructive > actualValue ? destructive : actualValue + 0.5;

  // Calcular el porcentaje de posición del valor en la escala
  const getPercentage = (val: number) => {
    return Math.min(
      Math.max(((val - initial) / (final - initial)) * 100, 0),
      100
    );
  };

  const valuePercentage = getPercentage(actualValue);
  const successPercentage = getPercentage(success);
  const warningPercentage = getPercentage(warning);
  const destructivePercentage = getPercentage(destructive);

  // Determinar el color del indicador del valor
  const getValueColor = () => {
    if (actualValue <= success) return 'bg-success';
    if (actualValue <= warning) return 'bg-warning';
    return 'bg-destructive';
  };

  return (
    <div
      className={cn(
        'w-full space-y-2 mt-2 pt-2 container max-w-sm bg-card p-2 rounded-lg',
        className
      )}
    >
      {/* Escala principal */}
      <div
        className='relative w-full bg-destructive rounded-full overflow-hidden'
        style={{ height }}
      >
        {/* Segmento success (inicial a success) */}
        <div
          className='absolute top-0 left-0 h-full bg-success transition-all duration-300'
          style={{
            width: `${successPercentage}%`,
          }}
        />

        {/* Segmento warning (success a warning) */}
        <div
          className='absolute top-0 h-full bg-warning transition-all duration-300'
          style={{
            left: `${successPercentage}%`,
            width: `${warningPercentage - successPercentage}%`,
          }}
        />

        {/* Segmento destructive (warning a destructive) */}
        <div
          className='absolute top-0 h-full bg-destructive transition-all duration-300'
          style={{
            left: `${warningPercentage}%`,
            width: `${destructivePercentage - warningPercentage}%`,
          }}
        />

        {/* Indicador del valor actual */}
        <div
          className='absolute top-0 h-full w-1 bg-black shadow-lg transition-all duration-300 z-10'
          style={{
            left: `${valuePercentage}%`,
            transform: 'translateX(-50%)',
          }}
        >
          {/* Punta del indicador */}
          <div className='absolute -top-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-black rotate-45' />
        </div>
      </div>

      {/* Etiquetas de valores */}
      {showLabels && (
        <div className='relative w-full'>
          <div className='flex justify-between text-xs text-gray-600'>
            <span>{initial}</span>
            <span className='text-success'>{success}</span>
            <span className='text-warning'>{warning}</span>
            <span className='text-destructive'>{destructive}</span>
            {final !== destructive && (
              <span className='text-gray-500'>{final.toFixed(1)}</span>
            )}
          </div>

          {/* Valor actual */}
          <div
            className='absolute -top-8 transform -translate-x-1/2 transition-all duration-300'
            style={{ left: `${valuePercentage}%` }}
          >
            <div
              className={cn(
                'px-2 py-1 rounded text-xs font-medium text-white shadow-lg',
                getValueColor()
              )}
            >
              {actualValue.toFixed(1)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
