export const addUserToLocalStorage = (user) => {
  
    localStorage.setItem('artist', JSON.stringify(user));
}
  
  export const removeUserFromLocalStorage = () => {
    console.log('removing artist from local storage')
    localStorage.removeItem('artist');
  };

  
  export const getUserFromLocalStorage = () => {
    const result = localStorage.getItem('artist');
   
    
    if(result){
     try{
      console.log(result);
      let user=  JSON.parse(result);
      return user
    }
      catch(error){
        console.log(error,"Error parsing user data from local storage ");
      }
    }
      return null;
  };