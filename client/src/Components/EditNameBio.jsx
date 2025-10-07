import React,{useState} from 'react';
import { InfoFormRow } from '../Components';
import {useDispatch,useSelector} from 'react-redux';
import {updateInfo} from '../features/artist/artistSlice'



export default function EditProfileInfo({exitInfoEdit,artist}){
    const dispatch = useDispatch();


      const [formValues,setFormValues] = useState({
        name:artist?.name,
        biography:artist?.biography||'',
      
      });

      const onChange = (e)=>{

        const name = e.target.name;
        const value = e.target.value;
        setFormValues({...formValues,[name]:value})
    }
   
   
    return(
        <>

    {/* <form id="update-profile-form" onSubmit={onSubmit}> */}
      <div className="space-y-4 z-50">
        <InfoFormRow  type = 'text' name = 'name' value={formValues.name}  onChange = {onChange} />

        {/* <div class="relative border border-neutral-200 rounded-lg p-4">
          <span class="absolute -top-2 left-2 bg-white px-1 text-sm text-neutral-600">Name</span>
          <input type="text" class="w-full outline-none" placeholder="Enter your name" />
        </div> */}
          <InfoFormRow  type = 'text' name = 'biography' value={formValues.biography}  onChange = {onChange} />
        
      </div>

      
    {/* </form> */}
</>


)}