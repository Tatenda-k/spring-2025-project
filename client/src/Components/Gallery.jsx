
import React,{useState,useRef,useEffect} from 'react';
import DeletePopup from './DeletePopup';
import {useSelector,useDispatch} from 'react-redux';
import { deleteGallery,updateGallery } from '../features/artist/artistSlice';
import axios from 'axios';
import {toast} from 'react-toastify';

export default function Gallery({index,imageId,imageLink,poster,eventId}){
    const{isLoading} = useSelector(state=>state.artist);
    const dispatch = useDispatch();
    const[deletePop,setDeletePop] = useState(false);

    const fileInputRef = useRef(null);
    const[image,setImage]  = useState(imageLink);
    const[newImage,setNewImage] = useState(null);
  
     const approveImage = async()=>{
        
        const temp = newImage;
        if(poster){
          try{
              let formdata = new FormData();
              formdata.append('image',temp);
              formdata.append('eventId',eventId);
              const resp = await axios.post(`/api/v1/events/eventPoster`,formdata,{});
              console.log(resp.data.image);
              setImage(resp.data.image);
          }
          catch(error){
            toast.error();
          }
        }    
        else {
            dispatch(updateGallery({index,temp}));
            setImage(null);        
              }

        setNewImage(null);

        if(fileInputRef.current){
          fileInputRef.current.value = "";
            }
      }

     const deleteClick=async(index)=>{
        
        setDeletePop(false);
        setNewImage(null);
        setImage(null);
        if(poster){
          try{
          await axios.delete(`/api/v1/events/deletePoster?eventId=${eventId}`,)       
          }
          catch(error){
              toast.error('error deleting image')
          }

          return
        }
        else{
        dispatch(deleteGallery(index));
        }
         if(fileInputRef.current){
              fileInputRef.current.value = "";
                }
                console.log('delete was clicked');
        }


      const uploadImage=()=>{
        fileInputRef.current?.click();
      }
      const cancel = ()=>{
        setDeletePop(false);
      }
      const disproveImage=()=>{
        setImage(imageLink);
        setNewImage(null);
         if(fileInputRef.current){
                    fileInputRef.current.value = "";
                }
      }
      
      useEffect(() => {
        setImage(imageLink);
        }, [imageLink]);

     
    return(
        <>
        {deletePop && <DeletePopup  index={index} deleteClick= {deleteClick} cancel={cancel}/>}
        <div className= { ` ${poster ? 'w-[20vw] h-[20vh]': 'aspect-square' } bg-neutral-200 rounded-lg flex items-center justify-center relative group `}>

          {newImage && (
    <div
      className="
        absolute inset-0 z-10 flex 
        items-center justify-center 
        opacity-100 
        group-hover:opacity-0 
        transition-opacity duration-200
        bg-white/75
      "
    >
      <button className="px-4 py-2 bg-[#502] text-white rounded-lg">
        Confirm Image
      </button>
    </div>
  )}

  {newImage && (
    <div
      className="
        absolute bottom-2 left-1/2 transform z-20
        -translate-x-1/2 
        opacity-0 invisible 
        group-hover:visible group-hover:opacity-100 
        transition-opacity duration-200 
        bg-white/50 shadow-lg rounded p-2
      "
    >
      <div className="flex space-x-2">
        <button
          onClick={approveImage}
          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
        >
          Approve
        </button>
        <button
          onClick={disproveImage}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        >
          Dismiss
        </button>
      </div>
    </div>
  )}

        {image ?
          <div className="bg-neutral-400 w-full h-full rounded-lg">
              <div className="group w-full h-full">

            <img src={image} className = "object-cover w-full h-full rounded-lg  hover:text-red-600"/>
           <button className="bg-transparent absolute top-2 right-2 text-black-500  opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-black/40 rounded-full p-2">
          {  !newImage &&  <i onClick={()=>{setDeletePop(true);}}className="fa-solid fa-trash hover:cursor-pointer"></i>}
             </div>
            </button>
            </div>
          </div>:
          <div className="aspect-square bg-neutral-200 rounded-lg flex items-center justify-center">
          <button onClick={uploadImage} className=" bg-transparent text-neutral-600  hover:cursor-pointer">
            <i className="fa-solid fa-plus text-2xl"></i>
            <h3>{poster && `upload poster`}</h3>
          </button>
        </div>
            }
        <input className='hidden'
            type="file"
            name="myImage"
            ref={fileInputRef}
            accept="image/*"
            onChange={(event) => {
            console.log("input ref lickced");

            const file = event.target.files[0];
              if (!file) return; // No file selected
              const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
              if (!allowedTypes.includes(file.type)) {
              alert('Only JPG and PNG images are allowed');
              event.target.value = ''; // Clear the invalid file
              return;
              }
                
            setImage(URL.createObjectURL(file)); // Update the state with the selected file
            setNewImage(file);
            }}
        />
        </div>        
        </>
    )

}