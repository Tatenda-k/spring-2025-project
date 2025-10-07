import React,{useRef} from 'react';

export default function DeletePopup({deleteClick,cancel,index,event,user,eventName,eventId,account,userName, deleteUser,artist}){

    // const{artistLoading} = useSelector(state=>state.artist);
    
     const handleClick = (index) => {
            if (event) {
              compareNames();
            } else if (account) {

              compareUserNames();
            } else {
              deleteClick(index);
            }
          };
        
        
    const inputRef = useRef(null);
    const compareNames = ()=>{
        const typedName = inputRef?.current?.value;
        if(typedName == eventName){
            inputRef.current.value = null;
            
            deleteClick(eventId);
        }
        else{
            console.log('names do not match',typedName,eventName);
            alert('names do not match')
        }
    }
        const compareUserNames = ()=>{
        const typedName = inputRef?.current?.value;
        console.log(typedName,",",userName);
        if(typedName == userName){
            inputRef.current.value = null;      
            deleteUser();
        }
        else{
            alert('names do not match')
        }
    }

    return (
        <>
<div id="popup-overlay" className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div id="popup-content" className="bg-gray-800 rounded-lg shadow-xl w-[400px] p-6">
        <div id="popup-header" className="flex items-center justify-between mb-4">
            <h3 className="text-lg text-white">Confirm Deletion</h3>
            <button className="text-white hover:text-white  bg-transparent hover:cursor-pointer" >
                <i   onClick={cancel} className="fa-solid fa-xmark text-xl"></i>
            </button>
        </div>
        
        <div id="popup-body" className="mb-6">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 flex items-center justify-center  rounded-full">
                    <i className="fa-solid fa-trash text-white text-xl"></i>
                </div>
                {!account ?<div>
                    <p className="text-white">Delete Item</p>
                    <p className="text-white text-sm">Are you sure you want to delete <span
                    className='text-[#a3b18a]'> {eventName || `this item`} </span> ?
                    This action cannot be undone.</p>
                </div>:
                <div>
                    <p className="text-white">Delete Account</p>
                    <p className="text-white text-sm">Are you sure you want to delete your account? This action cannot be undone.</p>
                </div>
                }
           
            </div>
             {  (event != null || account != null) && <div>
             <label className="block text-sm font-medium mb-2 text-white">Type in {event && `the event`} {user && `your username`} 
                        {artist && 'your name'} to confirm deletion</label>        
            <input maxLength="120" ref = {inputRef} required className="w-full px-1 py-1 border border-neutral-300 text-white rounded-sm focus:ring-2 focus:ring-neutral-400 focus:outline-none " ></input>
            </div>}
        </div>
        
        <div id="popup-footer" className="flex justify-end gap-3">
            <button onClick={cancel} className="px-4 py-2  rounded-lg  bg-[#778da9] hover:cursor-pointer">
                Cancel
            </button>
            <button onClick={()=>{ handleClick(index)}} className="px-4 py-2  text-white rounded-lg  hover:cursor-pointer">
              
                Delete
                {/* {artistLoading && (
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
                  )} */}
            </button>
        </div>
    </div>
</div>
</>
)}