import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";
import React from 'react'

const Protected = ({children}) => {
    const { loading,user } = useAuth()


    if(loading){
        console.log('loading')
        return (<main><h1>Loading...</h1></main>)
    }
     
    if(!user){
        console.log('no user')
        return <Navigate to={'/login'} />
    }
    
    return children
}

export default Protected