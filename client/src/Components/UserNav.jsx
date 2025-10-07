import {NavLink,useNavigate} from 'react-router-dom';
import React,{useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {logoutUser,setLoggedOut } from '../features/user/userSlice';
import {toast} from 'react-toastify';
import Logout from './Lgout';

export default function UserNav(){

  const {loggedOut,user,inSession} = useSelector(state=>state.user);
  
        const dispatch = useDispatch();
        const navigate = useNavigate();

        const logout =()=>{
            dispatch(logoutUser());        
            console.log('done');                          
            }  
            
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
            
    return(
     <header id="header" className="sticky top-0 z-50 bg-gray-500 ">
        <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
                 <NavLink to="/user"
                   end
                className={({ isActive }) =>
                    isActive
                    ? 'text-[#344e41] font-bold'
                    : 'text-white hover:text-neutral-700'
                    }>
              <i className="fa-solid fa-house text-xl "></i>
                 </NavLink>

            </div>
            <div className="flex items-center gap-6">
            {/* <i className="fa-solid fa-receipt text-xl "></i> */}
            <NavLink to ="/user/notifications"
              end
            className={({ isActive }) =>
                isActive
                ? 'text-[#344e41] font-bold'
                : 'text-white hover:text-neutral-700'
                }>
            <i className="fa-solid fa-bell text-xl "></i>
            </NavLink>
            <NavLink to ="/user/profile"
                 end
                className={({ isActive }) =>
                    isActive
                    ? 'text-[#344e41] font-bold'
                    : 'text-white hover:text-neutral-700'
                    }>
              {user?.image && <img src={user?.image} alt="Profile" className="w-8 h-8 rounded-full"/>}
              {!user?.image && 
                <i className="fa-solid fa-user-circle text-xl "></i>}
            {/* <img src={user?.image || `fa fa-user-circle`} alt="Profile" className="w-8 h-8 rounded-full"/> */}
            </NavLink>
            <button
                onClick={logout}
                className="py-2 px-4 bg-[#502] rounded hover:font-bold text-white"
            >Log out</button>
            </div>
        </div>       
        </div>
        <Logout/>
    </header>)

}