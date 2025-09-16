import React from 'react';
import Header from '../atoms/layout/Header';
import Footer from '../atoms/layout/Footer';

const HeaderOnly = (props: { children: React.ReactNode }) => {
    return (
        <>
            <Header/>
            <main>{props.children}</main>
            <Footer/>
        </>
    );
};

export default HeaderOnly;