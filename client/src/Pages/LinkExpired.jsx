import React from 'react';
import {ArtistNav} from '../Components'


export default function LinkExpired(){

   const register=async ()=>{
        console.log('clicked');
      const resp =  await axios.post('/api/v1/stripe/createAccount',{
    })
    console.log(resp.data);
    createLink(resp.data.id);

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

    return(
        <div id="main" className="min-h-screen bg-gray-900 pt-20 pb-12">
                <ArtistNav/>
        
        <div id="error-container" className="max-w-md w-full mx-auto p-8 mt-10 bg-gray-800 rounded-lg shadow-lg">
            <div id="icon-wrapper" className="text-center mb-6">
            <i className="fa-solid fa-link-slash text-6xl text-neutral-400"></i>
            </div>
            
            <div id="content" className="text-center">
            <h1 className="text-2xl mb-3 text-white">Link Has Expired</h1>
            <p className="text-neutral-600 mb-8">The connection link you're trying to access has expired or is no longer valid.</p>
            
            <div id="action-buttons" className="space-y-4">
                <button onClick={register} className="w-full py-3 px-4  text-white rounded-lg  transition-colors">
                Try Connecting Again
                </button>
                
                {/* <button className="w-full py-3 px-4 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors">
                <i className="fa-solid fa-arrow-left mr-2"></i>
                Return to Homepage
                </button> */}
            </div>
            </div>
            
            <div id="help-text" className="mt-8 text-center text-sm text-neutral-500">
            <p>Need assistance? <span  className="underline hover:text-neutral-700 cursor-pointer">Contact Support</span></p>
            </div>
        </div>
        </div>
    )
}