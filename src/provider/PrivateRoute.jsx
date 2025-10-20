import React, { use, useEffect } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Navigate, useLocation } from 'react-router';
import Loading from '../components/Loading';

const PrivateRoute = ({ children }) => {
    const location = useLocation()
    const { user, loading } = use(AuthContext)


    if (loading) {
        return <Loading />
    }
    if (user && user?.email) {
        return children
    }
    else {
        return <Navigate state={location.pathname} to='/auth/login'></Navigate>
    }



}


export default PrivateRoute;