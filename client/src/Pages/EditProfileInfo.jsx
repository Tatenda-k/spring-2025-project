import React,{useState,useEffect} from 'react';
import { InfoFormRow,LocationSearch } from '../Components';
import {useDispatch,useSelector} from 'react-redux';
import {updateInfo,updateEmail,updateName,resetUpdatedArtist} from '../features/artist/artistSlice'
import {resetUpdatedUser,updateUserName,updateUserEmail} from '../features/user/userSlice';
import {toast} from 'react-toastify';


export default function EditProfileInfo({exitInfoEdit,user,userMode,email,username,name}){
    const dispatch = useDispatch();

    const{userLoading} = useSelector(state=>state.user);
    const{artistLoading} = useSelector(state=>state.artist);
    const{artist} = useSelector(state=>state.artist);
    const{artistUpdated} = useSelector(state=>state.artist);
    const{userUpdated} = useSelector(state=>state.user);

      const [formValues,setFormValues] = useState({
        // name:user?.name,
        biography:user?.biography||'', 
        email: email,
        name: name,
        username: username,
      });

      useEffect(()=>{
        console.log('user updated',userUpdated);
        if(artistUpdated || userUpdated){
            if(artistUpdated){
                dispatch(resetUpdatedArtist());
            }
            else if(userUpdated){
                dispatch(resetUpdatedUser());
            }
            exitInfoEdit();
        }
       
      },[artistUpdated,userUpdated])

      const [location,setLocation] = useState(user?.location);

      const onChange = (e)=>{
        console.log('onchange',e.target.name,e.target.value);
        const name = e.target.name;
        const value = e.target.value;
        setFormValues({...formValues,[name]:value})
    }
   
    const onSubmit =(e)=>{
      e.preventDefault();
      let newUser = {...formValues};
      newUser.city = location?.city;
      newUser.country = location?.country;
      newUser.state = location?.state;

      if(email && !userMode ){
         dispatch(updateEmail(newUser.email));
      }
      else if(name){
        // console.log('updating name for artist',newUser.name,artist.name);
        if(newUser.name !== artist.name){
        dispatch(updateName(newUser.name));
        }
      }
      else if(email && userMode){

        if(newUser.email !== email && newUser.email !==""){
        console.log('dispatching')
        dispatch(updateUserEmail(newUser.email));
           }

      }
      else if(username){
        console.log('updating username for user',newUser.username);
        if(newUser.username !== username && newUser.username !==""){
        console.log('dispatching')
        dispatch(updateUserName(newUser.username));
           }
       }
      else{
        console.log('dispatching artist info',newUser.username);
      dispatch(updateInfo(newUser));
      }
     
    }

    
    return(
<>
<div id="modal-overlay" className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
  <div id="modal-content" className="text-white rounded-lg shadow-xl w-[480px] p-6 bg-gray-900">
    <div id="modal-header" className="flex justify-between items-center mb-6 ">
      <h2 className="text-xl">Update {email && 'Email'} {username && 'Username'}{!email && !username && !name && 'Profile'}</h2>
      <button className="text-white text-bold hover:text-neutral-700 bg-transparent">
        <i className="fa-solid fa-xmark text-xl" onClick={exitInfoEdit}></i>
      </button>
    </div>

    <form id="update-profile-form" onSubmit={onSubmit}>
      <div className="space-y-4 ">
        {username && <InfoFormRow  required = 'required' name = 'username' value={formValues.username}  onChange = {onChange} />}
        {email && <InfoFormRow  required = 'required' name = 'email' value={formValues.email}  onChange = {onChange} />}
        {name && <InfoFormRow required = 'required'  name = 'name' value={formValues.name}  onChange = {onChange} />}
        
        {/* {!userMode && !email && !name && <InfoFormRow   name = 'name' value={formValues.name}  onChange = {onChange} />} */}
   
         {!userMode && !email && !name &&  <InfoFormRow   type = 'biography' paragraph='true' name = 'biography' value={formValues.biography}  onChange = {onChange} />}

        
          {!userMode && !email && !name && <LocationSearch  location={location} setLocation={setLocation} value={location} placeholder={'Enter a close location, will use city & state'}/>}
          {/* <InfoFormRow  type = 'text' name = 'Location'  handleChange = {handleChange} /> */}

      </div>

      <div className="flex justify-end gap-3 mt-6">
        <button type="button" className="px-4 py-2   rounded-lg  hover:cursor-pointer brightness-100  bg-[#778da9] hover:brightness-125 hover:bg-[#778da9]" onClick = {exitInfoEdit}>
         
          Cancel</button>
        <button type="submit" className="px-4 py-2  text-white rounded-lg  hover:cursor-pointer brightness-90  bg-[#502] hover:brightness-125 " >
       Save Changes {(artistLoading || userLoading) && (
                      <svg className="mr-2 size-4 animate-spin inline" viewBox="0 0 24 24">
                      <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                      ></circle>
                      <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      ></path>
                      </svg>
                  )}</button>
      </div>
    </form>
  </div>
</div>
</>


)}