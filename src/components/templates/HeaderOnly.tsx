import React from 'react';
import Header from '../atoms/layout/Header';

const HeaderOnly = (props: { children: React.ReactNode }) => {
    return (
        <>
            <Header/>
            <main>{props.children}</main>
        </>
    );
};

export default HeaderOnly;