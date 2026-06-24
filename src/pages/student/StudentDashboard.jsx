import React from 'react';
import { Outlet } from 'react-router-dom';

const StudentDashboard = () => {
    return (
        <div>
            <h1>Hello student dashboard</h1>
            <Outlet></Outlet>
        </div>
    );
};

export default StudentDashboard;