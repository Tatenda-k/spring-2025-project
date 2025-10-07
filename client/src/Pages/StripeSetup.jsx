import React,{useState,useEffect} from 'react';
import axios from 'axios';
//we need the artist's email
import{ArtistNav,Loader,Footer} from '../Components';
import {toast} from 'react-toastify';
import{logoutArtist} from '../features/artist/artistSlice';
import {useDispatch} from 'react-redux';

export default function StripeSetup(){

    const dispatch = useDispatch();

    const[complete,setComplete] = useState(false);
    const[accountExists,setAccountExists] = useState(true);
    const[loading,setLoading] = useState(true);
    //check account.pending     "details_submitted": false,
    
    useEffect(()=>{
        getStatus();
    },[])

    const getStatus=async()=>{


    try{
       const res =  await axios.get('/api/v1/stripe/checkAccountStatus',{});
       if(res.data){
            setAccountExists(true);
       }
       if(res.data.completed == true){
        setComplete(true);
       }
        }
        catch(error){
            toast.error('error fetching account status, refresh')
            if(error.response.status === 401){
                toast.error('session expired, please login again')
                dispatch(logoutArtist());
            }
        }
        finally{
       setLoading(false);
        }
    }

    const register=async ()=>{
        console.log('clicked');

        try{
        const resp =  await axios.post('/api/v1/stripe/createAccount',{
        })
        console.log(resp.data);

        createLink(resp.data.id);
        }
        catch(error){
            console.log(error.response.data.message);
            toast.error('error creating account, refresh')
            if(error.response.status === 401){
                toast.error('session expired, please login again')
                dispatch(logoutArtist());
            }
        }
        finally{
            setLoading(false);
        }

    }

    const createLink =async (id)=>{
        if(id){
      const resp =  await axios.post('/api/v1/stripe/accountLink',{id })
       console.log(resp.data);
        window.location.href = resp.data.url;
        }
        else{
            console.log('no id');
        }
        }

        if(loading){
            return(
                <>
                 <ArtistNav/>
                <Loader/>
                </>
            )
        }

        if(complete){
            return(
                <div>
                <div id="main" className="min-h-[90vh] bg-gray-900 text-white flex flex-col justify-center items-center px-4">
                        <ArtistNav/>

                <div id="success-container" className="max-w-md w-full bg-gray-800  rounded-lg shadow-lg p-8 text-center">
                    <div id="icon-wrapper" className="mb-6">
                        <i className="fa-solid fa-circle-check text-6xl "></i>
                    </div>
                    
                    <h1 className="text-2xl  mb-4">
                        Stripe Account Setup Complete
                    </h1>
                    
                    <p className=" mb-6">
                        Your Stripe account has been successfully configured. You're all set and ready to start accepting payments.
                    </p>
                    
                    <div id="status-indicator" className="flex items-center justify-center gap-2 mb-8">
                        <span className="w-2 h-2 bg-neutral-700 rounded-full"></span>
                        <span className="text-sm ">Active and Ready</span>
                    </div>
                </div>
                
             </div>
             <Footer/>
            </div>
            )
        }
else if(!complete){
    return(
        <div>
      <div id="main" className="min-h-screen bg-gray-900 pt-20 pb-12">
    
    <ArtistNav/>
    <main id="content" className="container mx-auto px-4 py-8 min-h-[85vh]">
        <div id="setup-container" className="bg-gray-800 rounded-lg shadow-sm p-8">
            <div id="setup-header" className="text-center mb-8">
                <i className="fa-solid fa-credit-card text-4xl text-white mb-4"></i>
                <h1 className="text-2xl text-white mb-2">Set up your Stripe account</h1>
                <p className="text-white">Connect your Stripe account to start accepting payments</p>
            </div>

            <div id="setup-steps" className="space-y-6 mb-8">
                <div className="flex items-start space-x-4 p-4 bg-gray-800 rounded-lg">
                    <div className="flex-shrink-0">
                        <i className="fa-solid fa-1 text-lg text-white"></i>
                    </div>
                    <div>
                        <h3 className="text-white">Create a Stripe account</h3>
                        <p className="text-sm text-white">If you don't have one, you'll need to create a new Stripe account</p>
                    </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-gray-800 rounded-lg">
                    <div className="flex-shrink-0">
                        <i className="fa-solid fa-2 text-lg text-white"></i>
                    </div>
                    <div>
                        <h3 className="text-white">Verify your identity</h3>
                        <p className="text-sm text-white">Complete the verification process to ensure secure transactions</p>
                    </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-gray-800 rounded-lg">
                    <div className="flex-shrink-0">
                        <i className="fa-solid fa-3 text-lg text-white"></i>
                    </div>
                    <div>
                        <h3 className="text-white">Connect your bank account</h3>
                        <p className="text-sm text-white">Add your bank details to receive payments</p>
                    </div>
                </div>
            </div>

            <div id="setup-action" className="text-center">
                <button onClick={register} className=" text-white px-6 py-3 rounded-lg transition-colors">
                    <i className="fa-brands fa-stripe mr-2"></i>
                    Connect with Stripe
                </button>
                <p className="mt-4 text-sm text-white">By connecting, you agree to Stripe's Terms of Service</p>
            </div>
        </div>

        {/* <div id="help-section" className="mt-8 text-center">
            <p className="text-white">Need help? <button className="text-white underline">Contact support</button></p>
        </div> */}
    </main>
   
    </div>
    <Footer/>
    </div>
    )}
    
}