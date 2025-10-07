import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from 'react-redux';
import store from './store';
  import { ToastContainer, toast } from 'react-toastify';
  const apiKey = import.meta.env.VITE_API_KEY_GOOGLE_MAPS_API_KEY;
import { LoadScript,Autocomplete } from "@react-google-maps/api";
 const libraries = ["places"];
 import InactivityLogoutTimer from './Components/Lgout.jsx';




createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <LoadScript googleMapsApiKey={apiKey} libraries={libraries}
     loadingElement={<div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}></div>}
    >
    <Provider store= {store}>
    <App />
    <ToastContainer  theme="dark"/>
    </Provider>
    </LoadScript>
  // </StrictMode>,
)
