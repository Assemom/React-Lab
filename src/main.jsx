import { lazy, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@/index.css';

import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router';

import { Provider } from 'react-redux';
import { store } from '@/store/store';

import MainLayout from '@/layouts/MainLayout';
import HomePage from '@/pages/HomePage';
import LoginPage from '@/pages/LoginPage';
import NotFound404Page from '@/pages/NotFound404Page';
import ProductPage from '@/pages/ProductPage';
import CartPage from '@/pages/CartPage';
import Register from './pages/Register';

const router = createBrowserRouter([
  {
    path: '*',
    element: <NotFound404Page />,
  },

  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },

      {
        path: 'products',
        element: <ProductPage />,
      },

      {
        path: 'products/:id',
        lazy: async () => {
          const module = await import(
            '@/pages/ProductDetailsPage'
          );

          return {
            Component: module.default,
          };
        },
      },

      {
        path: 'cart',
        element: <CartPage />,
      },
    ],
  },

  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <Register />,
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);