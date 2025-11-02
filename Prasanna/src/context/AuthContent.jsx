import { createContext, useEffect, useState } from "react";


export const AuthContext = createContext();

export const AuthContextProvider = ({children}) => {


    //to get the current user from local storage
    const [currentUser, setCurrentUser] = useState(
     JSON.parse(localStorage.getItem("user")) || null
    );

    // to update the user 
    const updateUser = (data)=> {
      setCurrentUser(data)
    };

    useEffect(()=> {
        localStorage.setItem("user", JSON.stringify(currentUser))
    }, [currentUser])



    return (
        <AuthContext.Provider value={{currentUser, updateUser}}>
            {children}
        </AuthContext.Provider>
    )
}