const TWO_DIGITS = 'text-[500px]';
const THREE_DIGITS = 'text-[340px]';

export interface AgeTextProps {
  age: number;
  className: string;
}

export const AgeText = ({ age, className }: AgeTextProps) => (
  <text
    x="500"
    y={age > 99 ? 345 : 398}
    textAnchor="middle"
    className={`${age > 99 ? THREE_DIGITS : TWO_DIGITS} font-black tracking-[-0.04em] tabular-nums [font-stretch:125%] ${className}`}
  >
    {age}
  </text>
);
