import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import ProductSection from './ProductSection';
import Footer from './Footer';
import { Outlet } from 'react-router';

const Home = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer/>
        </div>
    );
};

export default Home;