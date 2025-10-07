import React, {useState,useEffect} from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { library, config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css'; // Import styles
import { EditProfilePicPopup,EditProfileInfo,Gallery,UserNav,DeletePopup,Footer} from '../Components'

config.autoReplaceSvg = 'nest'; // Options: 'nest', 'remove', 'replace'
import {useNavigate,Link} from "react-router-dom";
import {useSelector,useDispatch} from 'react-redux';
import axios from 'axios';
import {toast} from 'react-toastify';
import {logoutUser } from '../features/user/userSlice';
import {setLoggedOut } from '../features/user/userSlice';

export default function UserProfile(){ 
  const {user}  = useSelector(state=>state.user);
  
      const dispatch = useDispatch();
      const navigate = useNavigate();
      let [imageEdit,setImageEdit] = useState(false);
      const[infoEdit,setInfoEdit] = useState(false);
      const[events,setEvents] = useState([]);
      const[artists,setArtists] = useState([]);
      const[showDelete,setShowDelete] = useState(false);
      const[emailEdit,setEmailEdit] = useState(false);

      const[fetching,setFetching] = useState(true);

      const cancelClick = (e)=>{ setImageEdit(false);}

      const exitInfoEdit = ()=>{ setInfoEdit(false); setEmailEdit(false);}

      const editInfo = ()=>{setInfoEdit(true);}

      const imageClick=(e)=>{setImageEdit(true)};

        const cancelClickAccount = ()=>{
          setShowDelete(false);
        }
        const deleteAccount = async()=>{
          try{
            const resp = await axios.delete('/api/v1/auth/deleteUser',{role:'user'});
            console.log(resp.data);
            toast.success('Account deleted successfully');
            setInSession(false);

            logout();
          }
          catch(error){
            console.log(error);
            toast.error('error deleting account, refresh')
          }
        }
            const {loggedOut} = useSelector(state=>state.user);
              
            const[inSession,setInSession] = React.useState(true);
        
            const logout =()=>{
                  setInSession(false);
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
                            
      const createCustomer = async()=>{
        const email = user.email;
        await axios.post('/api/v1/stripe/createCustomer',{email});
      }
        
      useEffect(()=>{

        },[dispatch])

    
    useEffect (()=>{
         if(!user){
            navigate('/');
          }
    (async () => {
        try{
            const resp = await axios.post('/api/v1/dashboard/userEvents',{});
            setEvents(resp.data.events)
            console.log(resp.data.events);
 
        }
        catch(error){
            // console.log(error.response.data.message);
            toast.error(error.response.data.message)
        }
        finally {
            setFetching(false);
        }

                try{
            const resp = await axios.post('/api/v1/dashboard/userArtists',{});
            setArtists(resp.data.artists)
 
        }
        catch(error){
            // console.log(error.response.data.message);
            toast.error(error.response.data.message)
        }
        finally {
            setFetching(false);
        }
        })();
        return () => {
        };   

        },[user])


    return(
    <div>
 
<main id="main" className="min-h-[85vh] bg-gray-900">
    <UserNav  profile={user?.image} />
    { showDelete && <DeletePopup  account={true} userName={user?.username} user='user' deleteUser = {deleteAccount}  cancel={cancelClickAccount}/>}
    
    {imageEdit && <EditProfilePicPopup cancelClick={cancelClick} image = {user?.image} mode={'user'}/>}
    {infoEdit && <EditProfileInfo exitInfoEdit={exitInfoEdit}  userMode={true} username={user?.username}/>}
    {emailEdit && <EditProfileInfo exitInfoEdit={exitInfoEdit}  userMode={true} email={user?.email}/>}
  <div className="container mx-auto px-4 py-4 ">
    {/* <div id="welcome-section" className="mb-8">
      {<h1 className="text-3xl text-neutral-900">Welcome back, {user?.name.split(' ')[0]}!</h1>}
    </div> */}
    <div id="profile-section" className="bg-gray-800 rounded-lg shadow-sm p-6 mb-8 w-[70wh]  ">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl text-white">Profile Information</h2>
  
        <button
            onClick={() => {
            setShowDelete(true);
            }}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded self-start"
        >
            Delete Account
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="flex items-center space-x-4">

            {user?.image?<img onClick ={imageClick} src={user?.image || `fa fa-user-circle`} alt="Profile" className="w-24 h-24 rounded-full hover:cursor-pointer"/>:
            <i  onClick ={imageClick} className="fa-regular fa-user text-4xl text-neutral-500  hover:cursor-pointer"></i>
            }      
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-white">Username</label>
              <div className="flex items-center space-x-4">
              <p className="mt-1 text-white">{user?.username}</p>
                    <button className="text-white bg-transparent  hover:cursor-pointer" onClick ={editInfo}>
                        <i className="fa-solid fa-pen-to-square text-xl"></i>
                      </button>
              </div>
            </div>
            <div>
              <label className="block text-sm text-white">Email</label>
              <div className="flex items-center space-x-4">
              <p className="mt-1 text-white">{user?.email}</p>
                <button className="text-white bg-transparent  hover:cursor-pointer" onClick ={()=>{setEmailEdit(true);}}>
                  <i className="fa-solid fa-pen-to-square text-xl"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          
          {/* <button onClick = {createCustomer} className="text-neutral-600 hover:text-neutral-900">
                create StripeCustomer
              </button> */}
          
          {/* <div>
            <label className="block text-sm text-neutral-700">Genres</label>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-3 py-1 bg-neutral-200 rounded-full text-sm">#indie</span>
              <span className="px-3 py-1 bg-neutral-200 rounded-full text-sm">#folk</span>
              <span className="px-3 py-1 bg-neutral-200 rounded-full text-sm">#acoustic</span>
              <button className="text-neutral-600 hover:text-neutral-900">
                <i className="fa-solid fa-plus text-sm"></i>
              </button>
            </div>
          </div> */}



        </div>
      </div>
    </div>
      <div id="events-section" className=" rounded-lg shadow-sm p-6 mb-8 max-w-2xl text-white ">
              <h2 className="text-2xl mb-1 text-white">Events</h2>
              <div className="space-y-4">
                  {!fetching? events.length >0 ? (events.map((event,index)=>(
                      <div key={index} className=" bg-gray-800  rounded-lg p-6">
                      <div className="flex justify-between items-start">
                          <div>
                              <Link to = "/user/eventPage" state = {events[index]}>
                              <h3 className="text-xl mb-2">{event.Name}</h3>
                              </Link>
                              <div className="flex items-center gap-2 text-white mb-2">
                                  <i className="fa-regular fa-calendar"></i>
                                  <span>{event.Date}</span>
                              </div>
                              <div className="flex items-center gap-2 text-white mb-2">
                                <span><i className="fa-regular fa-clock mr-2"></i>{event.Start} - {event.End}</span>
                              </div>
                              <div className="flex items-center gap-2 text-white">
                                  <i className="fa-solid fa-map-marker-alt"></i>
                                  <span>{event.vicinity}</span>
                              </div>
                          </div>
                           
                      </div>
                  </div>))
                  ):<h1>
                    No events yet
                  </h1> :
                       <div className="space-y-4">
                   
                    {[...Array(2)].map((_, i) => (
                       <div key={i}
                    className=" rounded-lg p-6 mb-8 animate-pulse w-[70vw]">
                    <div className="flex items-start gap-4">
                        <div className="flex-1 space-y-2">
                        <div className="h-7 bg-neutral-300 rounded w-3/4"></div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="h-6 w-6 bg-neutral-300 rounded"></div>
                            <div className="h-6 bg-neutral-300 rounded w-1/4"></div>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-6 w-6 bg-neutral-300 rounded"></div>
                            <div className="h-6 bg-neutral-300 rounded w-1/2"></div>
                        </div>
                        </div>
                        <div className="h-10 w-1/6 bg-neutral-300 rounded-lg"></div>
                    </div>
                    </div>
                    ))}  
                   
                    </div>                
                  }
              </div>
          </div>
      <div id="artists-section" className=" rounded-lg shadow-sm p-6 mb-8 max-w-2xl text-white ">
                    <h2 className="text-2xl mb-1 text-white" >Following</h2>
                        <div className="space-y-4  flex flex-wrap">
              { !fetching ? (
                  // — not loading: show either artists or the “no artists” message
                  artists && artists.length > 0 ? (
                    artists.map((artist, index) => (
                      <div
                        key={index}
                        className=" rounded-lg p-6"
>
             {artist?.ProfilePicture && <img src={artist?.ProfilePicture} alt="Profile Picture" className="w-32 h-32 rounded-full"/>}
              {!artist?.ProfilePicture && 
                <i className="fa-solid fa-user-circle text-xl "></i>}          
                        <div className="flex justify-between items-start">
                          <div>
                            <Link
                              to="/user/artist/${artist?.ID}"
                              state={artists[index]}
                            >
                              <h3 className="text-xl mb-2">{artist.Name}</h3>
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <h1>No artists yet</h1>
                  )
                ) : (
                  // — loading: show skeletons
                  <div className="space-y-4 flex">
                    {[...Array(4)].map((_, i) => (
                       <div key={i} className="rounded-lg p-6 m-6 animate-pulse bg-gray-800 w-48 space-y-4">
                        <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto"></div>
                        <div className="h-4 bg-gray-700 rounded w-[10vw] mx-auto"></div>
                      </div>
                    ))}
                  </div>
                )
              }
            </div>
      
      </div>
   
  </div>
</main>
<Footer/>
    </div>
    )
}
