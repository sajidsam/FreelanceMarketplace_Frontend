import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import BackToTopButton from '../Components/BackToTopButton';

const HomeLayout = () => {
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
            <BackToTopButton />
        </>
    );
};

export default HomeLayout;
