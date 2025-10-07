

import {useState} from 'react'
const FormRow = ({type =text, label, name, value, handleChange,onSubmit, password="",
     labelText,paragraph = "",login=false, required = true,icon = ""}) =>{
    const [showPassword,setShowPassword] = useState(false);
    const[Type, setType] = useState(type);

    const togglePassword = ()=>{
        setShowPassword(!showPassword);
        if(Type == 'password'){
            setType('text');
        }
        else{
            setType('password');
        }
    }
    
    return(
        <div>
            {}
            <label htmlFor = {name} className="block text-sm font-medium mb-2">
                {label || name}
            </label>
            <div className = "relative appearance-none">
            {icon && <i className={`fa-regular ${icon} absolute left-3 top-3 text-neutral-500`}></i>}
                { password &&  !showPassword && <i onClick = {togglePassword} className={`fa-regular fa-eye absolute right-3 top-3  hover:cursor-pointer text-neutral-500`}></i>}
                 {password &&  showPassword && <i onClick = {togglePassword} className={`fa-regular fa-eye-slash absolute right-3 top-3  hover:cursor-pointer text-neutral-500`}></i>}

            <input
            maxLength="40"
            {...required && {required}}
                id={name}
                type={Type}
                name={name}
                onChange={handleChange}
            
                value={value}
                className = {
                    login? `w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-400 focus:border-neutral-400` :
                    `w-full  pl-10 pr-4 px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-400 focus:outline-none ${paragraph}`}
            />
            </div>

        </div>
    )
};
export default FormRow