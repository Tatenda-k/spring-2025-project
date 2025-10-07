import React,{useEffect,useState} from 'react';
import axios from 'axios';
import {toast} from 'react-toastify';
import {Link} from 'react-router-dom';

export default function AccountLinkedCheck(){
    const[response,setResponse] = useState(false);
    const[loading,setLoading] = useState(true);

    useEffect(()=>{

        (async () => {
            try{
            const resp = await axios.get('/api/v1/stripe/checkAccountStatus',{});

            setResponse(resp.data.completed);
            setLoading(false);
            console.log(resp.data);
            }
            catch(error){
                console.log(error);
                toast.error('error fetching response, refresh')

            }
        })();
        return () => {
        };

    },[])

    if(loading){
         return (
      <div className="flex justify-center items-center h-screen bg-gray-900 text-white">
        <div className="w-64 h-32 bg-gray-400 rounded animate-pulse"></div>
      </div>
    );

    }
    

    return(
         <div className="flex justify-center flex-col items-center h-screen bg-gray-900 text-white p-2">
        {response ? `Account linked`: `Please link your account`}
         <Link to ='/artist/stripeSetup' className="  bg-[#502] brightness:125 inline-flex items-center justify-center px-4 py-2 border border-neutral-900 rounded-lg text-white hover:brightness-90 transition-colors">
                  
                      Return   
        </Link>
        </div>
    )


}