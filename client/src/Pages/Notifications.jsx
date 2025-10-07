
import React from 'react';
import axios from 'axios'
import {useState,useEffect} from 'react';
import {UserNav,Footer} from '../Components';
import {toast} from 'react-toastify';
import {useSelector} from 'react-redux';

export default function  Notifications(){

    //pinned notifications
    //read, not read
    //mark as read- send a query
    //get notifications send, message Id, date, topic, body
    //follow artist button
        const{user} = useSelector(state => state.user);

    const[notifications,setNotifications] = useState([]);
    const[loading,setLoading] = useState(true);
    useEffect(()=>{
        (async () => {
        try{
            const data = await axios.get('/api/v1/dashboard/notifications',{});

            for(let i = 0;i < data.data.notifications.length;i++){
            const createdDate = new Date(data.data.notifications[i].CreatedAt);
            const now = new Date();
            const diffMs = now - createdDate; 
            const msPerDay = 1000 * 60 * 60 * 24;
            const daysPassed = Math.floor(diffMs / msPerDay);
            data.data.notifications[i].daysPassed = daysPassed;
            }
           setNotifications(data.data.notifications);
           setLoading(false);
        }
        catch(error){
            console.log(error);
            toast.error('error fetching data, refresh')
        }
        finally{
            setLoading(false);
        }
        })();
        return () => {
        }; 
    },[])


    return(
        <div>
 <div id="main-container" className="min-h-[90vh] bg-gray-900">
            <UserNav profile={user?.image}/>
    <main id="main" className="container mx-auto px-2 pt-10 pb-4">
            <div id="notifications-list" className="space-y-4">
            

                {/* <div className="mb-6">
                    <h2 className="text-sm text-neutral-500 mb-3">Yesterday</h2>
                    
                    <div className="bg-white rounded-lg shadow-sm p-4 border border-neutral-200">
                        <div className="flex items-start space-x-4">
                            <div className="p-2 bg-neutral-50 rounded-full">
                                <i className="fa-solid fa-plus text-neutral-700"></i>
                            </div>
                            <div className="flex-1">
                                <p className="text-neutral-900">New Event Added: Marketing Summit</p>
                                <p className="text-sm text-white mt-1">New event scheduled for May 20, 2025</p>
                                <p className="text-xs text-neutral-500 mt-2">Yesterday at 2:30 PM</p>
                            </div>
                        </div>
                    </div>
                </div> */}

                <div>
                    <h2 className="text-lg text-white mb-3">Notifications</h2>
                    {!loading && notifications && notifications.map(( notif,index)=>(
                        < div key={index} className="bg-gray-800 rounded-lg shadow-sm p-4  m-4">
                        <div className="flex items-start space-x-4">
                  
                            <div className="flex-1">
                                <p className="text-white">{notif.Title}</p>
                                <p className="text-sm text-white mt-1">{notif.Message}</p>
                                <p className="text-sm text-[#31572c] mt-2 ">{notif.daysPassed} days ago</p>
                            </div>
                        </div>
                    </div>))}
                    {notifications.length == 0  && !loading && <div className="text-center text-white pt-4">No notifications</div>}
                    {
                        loading && <div className="space-y-4 animate-pulse">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="border border-neutral-200 rounded-lg p-6  w-[80vw]">
                                    <div className="flex items-start gap-4">
                                        <div className="flex-1 space-y-2">
                                            <div className="h-7 bg-neutral-300 rounded w-3/4"></div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <div className="h-6 w-6 bg-neutral-300 rounded"></div>
                                                <div className="h-6 bg-neutral-300 rounded w-1/4"></div>
                                            </div>
                                           
                                        </div>
                                        <div className="h-10 w-1/6 bg-neutral-300 rounded-lg"></div>
                                    </div>
                                </div>
                            ))}  
                        </div>}                    
                </div>
            </div>
        </main>   
        </div>
        <Footer/>
        </div>
        )

}