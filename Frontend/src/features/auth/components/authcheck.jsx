import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";
import React from 'react'

const AuthCheck = ({children}) => {
    const { loading,user } = useAuth()


    if(loading){
        console.log('loading')
        return (<main><h1>Loading...</h1></main>)
    }
     
    if(user){
        console.log('user found')
        return <Navigate to={'/'} />
    }
    
    return children
}

export default AuthCheck