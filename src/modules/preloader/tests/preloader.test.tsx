import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { Preloader } from '../components/preloader';

const addPhoto = () => {
  const image = document.createElement('img');
  image.setAttribute('loading', 'eager');
  Object.defineProperty(image, 'complete', { value: false });
  image.decode = () =>
    new Promise<void>((resolve) => image.addEventListener('load', () => resolve()));
  document.getElementById('content')?.append(image);
  return image;
};

const wait = (time: number) => act(() => new Promise((resolve) => setTimeout(resolve, time)));

describe('Preloader', () => {
  it('holds the page until its first photos have loaded', async () => {
    const page = document.createElement('main');
    page.id = 'content';
    document.body.append(page);
    const photo = addPhoto();

    render(<Preloader />);
    await wait(1700);
    expect(screen.getByRole('status')).toBeInTheDocument();

    fireEvent.load(photo);
    await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument(), {
      timeout: 2000,
    });
  });
});
