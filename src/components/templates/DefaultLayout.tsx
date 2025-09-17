import React from 'react';
import Header from '../atoms/layout/Header';
import Footer from '../atoms/layout/Footer';

const DefaultLayout = (props: { children: React.ReactNode }) => {
    return (
        <>
            <Header/>
            <main>{props.children}</main>
            <div className="fixed bottom-0 inset-x-0">
            <Footer />
            </div>
        </>
    );
};

export default DefaultLayout;