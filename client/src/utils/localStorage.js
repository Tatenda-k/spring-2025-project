export const addUserToLocalStorage = (user) => {
  
    localStorage.setItem('user', JSON.stringify(user));
}
  
  export const removeUserFromLocalStorage = () => {
    localStorage.removeItem('user');
  };

  
  export const getUserFromLocalStorage = () => {
  
    const result = localStorage.getItem('user');
 
    console.log('getting user from local storage user')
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