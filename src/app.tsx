import { RouterProvider } from 'react-router-dom';

import { Preloader } from './modules/preloader';
import { router } from './router';

export const App = () => (
  <>
    <Preloader />
    <RouterProvider router={router} />
  </>
);
