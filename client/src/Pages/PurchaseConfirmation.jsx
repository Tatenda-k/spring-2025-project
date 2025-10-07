import React,{useState,useEffect} from 'react';
import axios from 'axios';
import {useSelector,useDispatch} from 'react-redux';
import {toast} from 'react-toastify';
import {UserNav} from '../Components';
import {logoutUser} from '../features/user/userSlice';



export default function PurchaseConfirmation(){

      const {user}  = useSelector(state=>state.user);
      const dispatch = useDispatch();


        const[loading,setLoading] = useState(true);
        const[valid,setValid] = useState(false);

        useEffect(()=>{
            const queryParams = new URLSearchParams(window.location.search);
            const sessionId = queryParams.get('session_id');
                (async () => {
                try{
                await axios.post(`/api/v1/stripe/createTicket/${sessionId}`);
                 setValid(true);
                }
                catch(error){
                    if(error.response.status === 401){
                    
                    toast.error(error.response.data?.message)
                        dispatch(logoutUser());
                }
                }
                finally{
                    setLoading(false);
                }
            })();
            return () => {
            };       
            },[])

    return(
        <div id="root" className="min-h-screen bg-gray-900 text-white mx-auto ">
           <UserNav />
        <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
            
    { valid && <div id="success-card" className="max-w-md w-full bg-gray-800 rounded-2xl shadow-lg p-8 text-center">
        <div id="success-icon" className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <i className="fa-solid fa-check text-3xl text-green-500"></i>
        </div>

        <h1 className="text-2xl font-semibold text-white mb-3">Purchase Successful!</h1>
        
        <div id="success-message" className="text-white mb-8">
            <p className="mb-4">Thank you for your purchase. Your tickets have been sent to your email address.</p>
            <p className="text-sm">Please check your inbox and spam folder if you don't see it.</p>
        </div>

        <div id="email-preview" className=" rounded-xl p-4 mb-8">
            <div className="flex items-center gap-3 mb-3">
                <i className="fa-regular fa-envelope text-white"></i>
                <p className="text-sm text-white">Your tickets are on their way to:</p>
            </div>
            <p className=" font-medium">{user?.email}</p>
        </div>

        <div id="action-buttons" className="space-y-4">
            <a href="/user" className="block w-full bg-[#502]  text-white font-medium py-3 px-6 rounded-lg transition-colors">
                Return to Homepage
            </a>
            
        </div>
    </div>}
    {!valid && !loading &&  <div id="success-card" className="max-w-md w-full bg-gray-800 rounded-2xl shadow-lg p-8 text-center">
        <div id="success-icon" className="mx-auto w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-6">
          
        </div>

        <h1 className="text-2xl font-semibold text-white mb-3">Error!</h1>
        
        <div id="success-message" className="text-white mb-8">
            <p className="mb-4">There was an error processing your tickets. Please contact support</p>
        </div>

        
        <div id="action-buttons" className="space-y-4">
            <a href="/user" className="block w-full bg-[#502]  text-white font-medium py-3 px-6 rounded-lg transition-colors">
                Return to Homepage
            </a>
            
        </div>
    </div>

    }
    {loading && <span className="relative flex size-7">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75"></span>
        <span className="relative inline-flex size-7 rounded-full bg-sky-500"></span>
    </span>}
   </div>
</div>
    )
}