import React, {useState,useEffect} from 'react';
import {toast} from 'react-toastify';
import axios from 'axios';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { library, config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css'; // Import styles
import {ArtistNav, EditProfilePicPopup,EditProfileInfo,Gallery,ProfileSectionSkeleton,DeletePopup} from '../Components'
// Set FontAwesome Config (Equivalent to window.FontAwesomeConfig)
config.autoReplaceSvg = 'nest'; // Options: 'nest', 'remove', 'replace'
import {useNavigate} from "react-router-dom";
import {useSelector,useDispatch} from 'react-redux';
import {getGalleryImages} from '../features/artist/artistSlice';
import Footer from '../Components/Footer';
import {logoutArtist } from '../features/artist/artistSlice';
import {setLoggedOut } from '../features/artist/artistSlice';



// Add icons to the library (optional, but recommended)

//display their information, and give them a chance to update
//get a home page from ux...
//once they click update, render the other screen
//navitate - my events, create event
//click on an event - go to manage event
export default function ArtistHome(){ 
  const {artist}  = useSelector(state=>state.artist);
  const {gallery} = useSelector(state=>state.artist);
  const{imagesLoading} = useSelector(state=>state.artist);
  const {isLoading} = useSelector(state=>state.artist);
  const[showDelete,setShowDelete] = useState(false);
  const[EmailEdit,setEmailEdit] = useState(false);
  const[nameEdit,setNameEdit] = useState(false);
  
      const dispatch = useDispatch();
      const navigate = useNavigate();
      let [imageEdit,setImageEdit] = useState(false);
      const[infoEdit,setInfoEdit] = useState(false);

      const cancelClick = (e)=>{
        setImageEdit(false);
      }
      const exitInfoEdit = ()=>{
        setInfoEdit(false);
        setEmailEdit(false);
      }
      const editInfo = ()=>{
        console.log('edit info clicked');
        setInfoEdit(true);
      }
      const imageClick=(e)=>{
        setImageEdit(true);
      }

       const {loggedOut} = useSelector(state=>state.user);
      
          const[inSession,setInSession] = React.useState(true);
      
          const logout =()=>{
                setInSession(false);
                  dispatch(logoutArtist());        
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
                  
      useEffect(()=>{
          dispatch(getGalleryImages());

      },[dispatch])
     useEffect (()=>{
        if(!artist){
          navigate('/');
        }
      },[artist])

      const cancelClickAccount = ()=>{
        setShowDelete(false);
      }
      const deleteAccount = async()=>{
        try{
          const resp = await axios.delete('/api/v1/auth/deleteUser',{role:'artist'});
          console.log(resp.data);
          toast.success('Account deleted successfully');
          logout();
        }
        catch(error){
          toast.error(error.response.data.message);
          console.log(error);
          toast.error('error deleting account')
        }
      }
      
    return(
    <div>
      <main id="main" className="min-h[-95vh] pt-20 pb-12 bg-gray-900 text-white">
          <ArtistNav  profile={artist?.image} />
        { showDelete && <DeletePopup  account={true} userName={artist?.name} artist='artist' deleteUser = {deleteAccount}  cancel={cancelClickAccount}/>}
          
          {imageEdit && <EditProfilePicPopup cancelClick={cancelClick} image = {artist?.image}/>}
          {infoEdit && <EditProfileInfo exitInfoEdit={exitInfoEdit} user={artist}/>}
          {EmailEdit && <EditProfileInfo exitInfoEdit={()=>{setEmailEdit(false)}} user={artist} email={artist?.email}/>}
          {nameEdit && <EditProfileInfo exitInfoEdit={()=>{setNameEdit(false)}} user={artist} name={artist?.name}/>}
   
        <div className="container mx-auto px-4  ">
          <div id="welcome-section" className="mb-8">
            {<h1 className="text-3xl text-white">Welcome back, {artist?.name?.split(' ')[0]}!</h1>}
          </div>{ !isLoading ? 
          <div id="profile-section" className="bg-gray-800 rounded-lg shadow-sm p-6 mb-8 " >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl">Profile Information</h2>
             
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-4 overflow-hidden">
                  {artist?.image?<img onClick ={imageClick} src={artist?.image} alt="Profile" className=" w-32 h-32 rounded-full hover:cursor-pointer"/>:
                  <i  onClick ={imageClick} className="fa-regular fa-user text-4xl text-neutral-500  hover:cursor-pointer"></i>
                  }
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <div>
                      <label className="block text-sm text-white">Name</label>
                      <p className="mt-1 text-white">{artist?.name}</p>
                    </div>
                    <button
                      className="text-white bg-transparent hover:text-white hover:cursor-pointer mt-6" 
                      onClick={()=>{setNameEdit(true)}}
                    >
                      <i className="fa-solid fa-pen-to-square text-xl"></i>
                    </button>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div>
                      <label className="block text-sm text-white">Email</label>
                      <p className="mt-1 text-white">{artist?.email}</p>
                    </div>

                    <button
                      className="text-white bg-transparent hover:text-white hover:cursor-pointer mt-6" 
                      onClick={() => {setEmailEdit(true)}}
                    >
                      <i className="fa-solid fa-pen-to-square text-xl"></i>
                    </button>
                  </div>                  
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div>
                  <label className="block text-sm text-white ">Location</label>
                  <p className="mt-1 text-white">{artist?.location}</p>
                  </div>
                  <button className="text-white  bg-transparent  hover:text-white hover:cursor-pointer ml-25" onClick ={editInfo}>
                    <i className="fa-solid fa-pen-to-square text-xl"></i>
                  </button>
                </div>

               <div>
                  <label className="block text-sm text-white">Biography</label>
                  <div className="mt-1 text-white h-32 overflow-auto   scrollbar-hide">
                    {artist?.biography}
                  </div>
                </div>

                <div>
                      <button
                            onClick={() => {setShowDelete(true); }}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded self-start"
                        >
                            Delete Account
                        </button>
                </div>
                
              </div>
            </div>
          </div>:<ProfileSectionSkeleton/>}
          <div id="gallery-section" className="bg-gray-800 rounded-lg shadow-sm p-6">
            <h2 className="text-2xl mb-6">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {
                gallery?.map((item,index)=>(
            imagesLoading? 
                      <div key={index} className="bg-gray-800 rounded-lg shadow-sm p-6 animate-pulse">       
                          <div className="aspect-square bg-gray-300 rounded-lg"></div>
                       </div>:
                  <Gallery key = {index} index={index} imageLink={item} />          
                ))
              }
            </div>
          </div>
        </div>
       
      </main>
       <Footer/>
    </div>
    )
}