import ErrorPage from "./Pages/Error"
import Landing from "./Pages/Landing"
import Login from './Pages/Login';
import ArtistHome from "./Pages/ArtistHome";
import ProtectedRoute from './Pages/ProtectedRoute';
import NotFound from './Pages/NotFound';
import CreateEvent from "./Pages/CreateEvent";
import ArtistEvents from "./Pages/ArtistEvents";
import{UserDashboard,EventPage,UserProfile,ArtistPage,StripeSetup,LinkExpired,AboutUs,Faq,
   AccountLinkedCheck,PurchaseConfirmation,Notifications} from './Pages';
import "@fortawesome/fontawesome-free/css/all.min.css";

import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  
  {
    path: '/',
    element: <Landing/>,
    errorElement: <ErrorPage />,

  },
  {
    path: '/about',
    element: <AboutUs/>,
    errorElement: <ErrorPage />,

  },
  {
    path: '/faq',
    element: <Faq/>,
    errorElement: <ErrorPage />,

  },
  {
    path:"user",
    element :<ProtectedRoute pathRole={"user"}/>,
    children :[
      {
        path:'profile',
        element:<UserProfile/>,
        errorElement: <ErrorPage />,

      },
       {
        index: true,
        element:<UserDashboard/>,
        errorElement: <ErrorPage />,

      },
       {
        path:'eventPage',
        element:<EventPage/>,
        errorElement: <ErrorPage />,
      },
       ,{
        path:'success/*',
        element:<PurchaseConfirmation/>,
        errorElement: <ErrorPage />,
      },
      {
        path:'artist/*',
        element:<ArtistPage/>,
        errorElement: <ErrorPage />,
      },
       {
        path:'notifications',
        element:<Notifications/>,
        errorElement: <ErrorPage />,
      },{
        path:'*',
        element:<NotFound/>,

      }

     
    ]
    

  },
  {
    path:"artist",
    element :<ProtectedRoute pathRole={"artist"}/>,
    children :[
      {
        index: true,
        element:<ArtistHome/>,
        errorElement: <ErrorPage />,
      },
      {
      path: 'createEvent',
      element: < CreateEvent/>,
      errorElement: <ErrorPage />,
      },
      {
      path: 'myEvents',
      element: < ArtistEvents/>,
      errorElement: <ErrorPage />,
      },
       {
        path:'stripeSetup',
        element:<StripeSetup/>,
        errorElement: <ErrorPage/>
      },
       {
        path:'linkExpired',
        element:<LinkExpired/>,
        errorElement: <ErrorPage/>
      },
      {
        path:'checkAccountStatus',
        element:<AccountLinkedCheck/>,
        errorElement: <ErrorPage/>
      },
      {
        path:'*',
        element:<NotFound/>,

      }
    ]
  },
  {
    path: '/signUp',
    element: <Login />,
    errorElement: <ErrorPage />,

  },

]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;