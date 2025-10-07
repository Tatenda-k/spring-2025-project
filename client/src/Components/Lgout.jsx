import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {logoutUser,setLoggedOut } from '../features/user/userSlice';
import {toast} from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';


const InactivityLogoutTimer = () => {

    const {loggedOut,user,inSession} = useSelector(state=>state.user);

    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

       useEffect(()=>{
                if(loggedOut){
                  if(inSession){
                    toast.error('Your session has expired, please log in again');
                  }
                  dispatch(setLoggedOut()); 
                  console.log('looged out is true');            
                  navigate('/')
                }
            },[loggedOut])

    const checkForInactivity = () => {
        const expireTimeString = localStorage.getItem('expireTime');
        const expireTime = expireTimeString ? parseInt(expireTimeString) : 0;

        if (expireTime < Date.now() &&( location.pathname !== '/' && location.pathname !== '/about' && location.pathname !== '/faq')) {
            console.log('logging out due to inactivity');
            localStorage.removeItem('token');
            
             dispatch(logoutUser());       
        }
    };

    const updateExpiryTime = () => {
        //const expireTime = Date.now() + 2 * 60 * 60 * 1000; // 2 hours in milliseconds
        const expireTime = Date.now() + 30 *60 * 1000;
        console.log('setting token')
        localStorage.setItem('expireTime', expireTime.toString());
    };

    useEffect(() => {
        const interval = setInterval(() => {
            checkForInactivity();
        }, 5000); // Check for inactivity every 5 seconds

        return () => clearInterval(interval);
    }, []);

useEffect(() => {
    const events = ['click', 'keypress', 'scroll', 'mousemove'];

    const update = () => {
        updateExpiryTime();
    };

    events.forEach(event => window.addEventListener(event, update));

    return () => {
        events.forEach(event => window.removeEventListener(event, update));
    };
}, []);

    return null; 
};

export default InactivityLogoutTimer;