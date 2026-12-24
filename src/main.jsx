import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './components/Root'
import Home from './components/Home'
// import ProductDetail from './components/ProductDetail'
import GadgetDetail from './components/GadgetDetail'
import Dashboard from './components/Dashboard'
import Cart from './components/Cart'
import Wishlist from './components/Wishlist'
import News from './components/News'
import ErrorPage from './components/ErrorPage'
// import Statistics from './components/Statistics'
// import ProductDetail from './components/ProductDetail'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path:'/',
        element: <Home></Home>
      },
      {
        path: 'productDetail/:productId',
        element: <GadgetDetail></GadgetDetail>,
        loader: () => fetch('/gadgetsData.json')
      },
      {
        path: 'dashboard',
        element: <Dashboard></Dashboard>,
        children:[
          {
            path:'cart',
            element: <Cart></Cart>
          },
          {
            path: 'wishlist',
            element: <Wishlist></Wishlist>
          }
        ]
      },
      {
        path: 'news',
        element: <News></News>
      },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
