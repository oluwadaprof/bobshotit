import { useCalm } from '../../../hooks/use-calm';
import { setCalm } from '../../../lib/motion';

export const MotionToggle = ({ className }: { className?: string }) => {
  const isCalm = useCalm();

  return (
    <button type="button" onClick={() => setCalm(!isCalm)} className={className}>
      {isCalm ? 'Turn motion on' : 'Pause all motion'}
    </button>
  );
};
