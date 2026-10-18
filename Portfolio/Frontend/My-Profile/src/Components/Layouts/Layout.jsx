import React from 'react'
import Navbar from './Navbar'
// import Footer from './footer'

const Layout = ({ children }) => {
    return (
<>
        <div className=' min-h-screen bg-slate-900'>
            <Navbar />
        
                <main className='flex-1'>
                    {children}
                </main>
                
            </div>
      
            </>
            );
};

 export default Layout