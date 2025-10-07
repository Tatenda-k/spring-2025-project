import React,{useState,useRef,useEffect} from 'react';
import {useSelector,useDispatch} from 'react-redux';
import { updateProfileImage,updateGallery} from '../features/artist/artistSlice';
import {updateUserImage} from '../features/user/userSlice';

export default function EditProfilePicPopup({cancelClick, profile,image,mode}){

      const {artistLoading}  = useSelector(state=>state.artist);
      const {userLoading}  = useSelector(state=>state.artist);
        
      const [selectedImage, setSelectedImage] = useState(image);
      console.log(typeof selectedImage);
    
      const dispatch = useDispatch();
   
      const fileInputRef = useRef(null);

      const removeClick=()=>{
      {setSelectedImage(null);
                if(fileInputRef.current){
                    fileInputRef.current = "";
                }
             }
        }
      const uploadImage=()=>{
        fileInputRef.current?.click();
      }
      const saveChanges=()=>{
        const temp = selectedImage;
        setSelectedImage(null);
        console.log('mode',mode);
        if(mode == 'user'){
        
            dispatch(updateUserImage(temp));
        }
        else{
            if(mode == 'gallery'){
        dispatch(updateGallery(temp));
            }
            else{
                dispatch(updateProfileImage(temp));
            }
        }
        if(fileInputRef.current){
        fileInputRef.current = "";
                }
        cancelClick();
      }

    return (

<div id="popup-overlay" className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div id="popup-content" className=" rounded-lg shadow-xl w-[480px] p-6  relative  bg-gray-800">
         <button className="text-white bg-transparent hover:text-neutral-700 absolute top-4 right-4"  onClick={cancelClick} aria-label="close popup">
                <i    className="fa-solid fa-xmark text-xl"></i>
            </button>
        <div className="flex items-start gap-6">
            
            <div id="profile-image-section" className="flex flex-col items-center gap-2">
                <div className="w-32 h-32 rounded-full border-2 border-grey-200 flex items-center justify-center ">
                    {selectedImage && selectedImage!= image && <img  src={URL.createObjectURL(selectedImage)} alt="Profile" className=" object-cover p-0 w-32 h-32 rounded-full hover:cursor-pointer"/>}
                    {!selectedImage &&   <i className="fa-regular fa-user text-4xl text-neutral-500"></i>}
                    {selectedImage && typeof(selectedImage) == `string` && <img  src={selectedImage} alt="Profile" className="w-32 h-32 rounded-full hover:cursor-pointer"/>}
                </div>
                <div className="flex flex-row  ">
                <button type = "button" onClick={uploadImage}  aria-label="upload image" className=" bg-transparent text-sm text-white hover:cursor-pointer ">
                    <i className="fa-solid fa-camera mr-2"></i>         
                </button >
                <button type="button" onClick={removeClick}  aria-label = "delete image" className="bg-transparent text-sm text-white hover:cursor-pointer ">
                     <i className="fa-solid fa-trash mr-2"></i>
                </button>
                <input className='hidden'
                    type="file"
                    name="myImage"
                    accept=".png,.jpg,.jpeg"
                    ref={fileInputRef}
                    onChange={(event) => {
                    const file = event.target.files[0];
                    if (!file) return; // No file selected
                    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
                    if (!allowedTypes.includes(file.type)) {
                    alert('Only JPG and PNG images are allowed');
                    event.target.value = ''; // Clear the invalid file
                    return;
                    }
                    setSelectedImage(event.target.files[0]); 
                    }}
                />
                </div>
            </div>
            <div id="profile-form" className="flex-1 text-white">
                <h2 className="text-xl mb-4">Edit Image</h2>
                <form className="space-y-4">
                    <div className="flex justify-start gap-3 mt-6">
                        <button type="button"  onClick={ ()=>{  if(fileInputRef.current){
                                fileInputRef.current = "";}
                                        cancelClick();}}  
                        className="px-4 py-2 text-sm  bg-[#778da9] hover:brightness-125 rounded-md hover:bg-[#778da9] hover:cursor-pointer hover">Cancel</button>
                        <button type="button" onClick={saveChanges} className="px-4 py-2 text-sm hover:brightness-125 bg-[#502] text-white rounded-md hover:bg-[#502] hover:cursor-pointer hover">Save Changes
                            {(artistLoading || userLoading) && (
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
                                )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</div>

)}