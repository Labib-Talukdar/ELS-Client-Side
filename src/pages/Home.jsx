import React from 'react';
import { Outlet } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            <h2>Hello home bar and</h2>
            <Outlet></Outlet>
        </div>
    );
};

export default Home;