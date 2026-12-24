import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { clampAge } from '../age';
import { AgeBalloons } from '../components/age-balloons';

describe('AgeBalloons', () => {
  it('steps the age and can be cleared and retyped', async () => {
    const user = userEvent.setup();
    render(<AgeBalloons />);
    const age = screen.getByLabelText('Turning');

    await user.click(screen.getByRole('button', { name: 'One year older' }));
    expect(age).toHaveValue(31);

    await user.clear(age);
    await user.type(age, '7');
    expect(age).toHaveValue(7);
  });

  it('keeps ages between 1 and 100', () => {
    expect([clampAge(-4), clampAge(140), clampAge(Number.NaN)]).toEqual([1, 100, 1]);
  });
});
