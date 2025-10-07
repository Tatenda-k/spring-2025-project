//out of tune music picture

import {useNavigate,Link} from "react-router-dom";
//chexk

function Error() {


    return (
        <div>
            <div id="error-page" className="min-h-screen bg-gray-900 text-white flex items-center justify-center px-4">
            <div className="max-w-2xl w-full text-center space-y-8">
                <div className="space-y-4">
                <i className="fa-solid fa-guitar-electric  text-7xl"></i>
                <h1 className="text-4xl text-white">Server Error</h1>
                </div>
                <div className="text-white text-xl">
                <span>Error 500</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to ='/' className="  bg-[#502] brightness:125 inline-flex items-center justify-center px-6 py-3 border border-neutral-900 rounded-lg text-white hover:brightness-90 transition-colors">
                    <i className="fa-solid fa-house mr-2"></i>
                    Return Home
                </Link>
                
                </div>
                {/* <div className="pt-12">
                <div className="flex justify-center space-x-4">
                    <a href="#" className="text-neutral-600 hover:text-white">
                    <i className="fa-solid fa-circle-question text-xl"></i>
                    </a>
                    <a href="#" className="text-neutral-600 hover:text-white">
                    <i className="fa-solid fa-headphones text-xl"></i>
                    </a>
                    <a href="#" className="text-neutral-600 hover:text-white">
                    <i className="fa-solid fa-envelope text-xl"></i>
                    </a>
                </div>
                </div> */}
            </div>
            </div>
        </div>
    )

}


export default Error;