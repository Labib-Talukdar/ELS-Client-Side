import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({Children,role}) => {

    const { user} = useAuth();

    if(!user){
        return <Navigate to="/login" replace></Navigate>
    }

    if(role && user.role !== role) {
        return <Navigate to="/"></Navigate>
    }
    return Children
       
    
};

export default ProtectedRoute;