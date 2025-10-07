import {Link,useNavigate,NavLink} from 'react-router-dom';
import React,{useEffect} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {logoutArtist } from '../features/artist/artistSlice';
import {setLoggedOut } from '../features/artist/artistSlice';
import {toast} from 'react-toastify';
import Logout from './Lgout';

export   default function ArtistNavigation(){ 

         const{artist,loggedOut,inSession} = useSelector(state => state.artist);

        const dispatch = useDispatch();
        const navigate = useNavigate();

      const logout = ()=>{
        console.log('log out clicked');
        dispatch(logoutArtist());   
       
        // navigate('/');
      }

        useEffect(()=>{
          console.log('logged out',loggedOut);
          if(loggedOut){
             if(inSession){
                toast.error('Your session has expired, please log in again');
              }

            console.log('looged out');
             dispatch(setLoggedOut()); 
            navigate('/')
          }
        },[loggedOut])
    return (
  <nav
  id="header"
  className="fixed top-0 w-full backdrop-blur-sm bg-gray-500  z-50"
>
  <div className="flex items-center justify-between  px-4">
    
    <div className="flex items-center space-x-8">
      <i className="fa-solid fa-music text-2xl p-4" />
      <NavLink
          to="/artist"
          end
          className={({ isActive }) =>
            isActive
              ? 'text-[#344e41] font-bold'
              : 'text-white hover:text-neutral-700'
            }
          >
            <i className="fa-solid fa-house text-xl"></i>
        </NavLink>

      <NavLink to ='/artist/createEvent' 
              className={({ isActive }) =>
            isActive
              ? 'text-[#344e41] font-bold'
              : 'text-white hover:text-neutral-700'
            }
      end>
      <i className="fa-solid fa-calendar-plus text-xl"></i>
      </NavLink>  

       <NavLink 
        to = "/artist/myEvents"  className={({ isActive }) =>
            isActive
              ? 'text-[#344e41] font-bold'
              : 'text-white hover:text-neutral-700'
            }
            end>
              
      <i className="fa-solid fa-calendar-days text-xl"></i>
      </NavLink> 
      <NavLink to='/artist/stripeSetup' 
      className={({ isActive }) =>
            isActive
              ? 'text-[#344e41] font-bold'
              : 'text-white hover:text-neutral-700'
            }
      end>
        <i className="fa-solid fa-landmark text-xl"></i>

      </NavLink>
    </div>

    {/* Right side (logout + profile) */}
    <div className="flex items-center space-x-4 pr-4">
      <button
        onClick={logout}
        className="py-2 px-3 text-sm bg-[#502] rounded hover:font-bold text-white"
      >
        Logout
      </button>
     {artist?.image && <img
        onClick = {()=>navigate('/artist')}
        src={artist?.image }
        alt="Profile"
        className="w-8 h-8 rounded-full hover:cursor-pointer"
      />}
      {!artist?.image && <i onClick = {()=>navigate('/artist')} className="fa-regular fa-user text-2xl text-white hover:cursor-pointer"></i>}
    </div>

  </div>
  <Logout/>
</nav>


)}

