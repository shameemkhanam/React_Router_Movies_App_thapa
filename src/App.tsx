import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router';
import Home from './pages/Home';
import About from './pages/About';
import Contact, { contactData } from './pages/Contact';
import AppLayout from './components/layout/AppLayout';
import ErrorPage from './pages/ErrorPage';
import Movies from './pages/Movies';
import { getMoviesData } from './api/GetApiData';
import MovieDetails from './pages/MovieDetails';
import { getMovieDetails } from './api/GetMovieDetails';

function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path:"/movies",
          element: <Movies />,
          loader: getMoviesData
        },
        {
          path:"/movie/:movieId",
          element: <MovieDetails />,
          loader: getMovieDetails
        },
        {
          path: "/contact",
          element: <Contact />,
          action: contactData
        },
      ]
    },

  ]);

  return <RouterProvider router={router} />;

}

export default App
