import React, { useEffect, useState } from 'react';
import api from '../../api';
import { Outlet } from 'react-router-dom';



const TeacherDashboard = () => {

    const [ setDashboardData] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        api.get("/teacher/dashboard")
        .then(res => {
            setDashboardData(res.data);
            setLoading(false)
        })
        .catch(err=> {
            console.error(err)
            setLoading(false);
        });
    }, []); // this empty brackt lode be confirm page only on time 

    if(loading){
        return <div>Loading</div>
    }
    return (
        <div>
            <h1>Hello TeacherDashboard</h1>

           <Outlet></Outlet>
        </div>
    );
};

export default TeacherDashboard;