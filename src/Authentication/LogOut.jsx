import { signOut } from 'firebase/auth';
import React, { useContext, useEffect } from 'react';
import { auth } from './Firebase.Config';
import { useNavigate } from 'react-router';
import { Context } from '../ContextAPI/Context';

const LogOut = () => {
    const navigate = useNavigate()
    const {setUser} = useContext(Context)
    useEffect(() => {
        signOut(auth)
            .then(() => { 
                console.log('SignOut User'); 
                setUser(false)
                setTimeout(()=>
                {
                    navigate('/') 
                },500)
            })
            .catch((error) => { console.log(error.message); })
    }, [navigate])

    return (
        <div className='h-screen flex mx-auto justify-center items-center '>
            Logging out...
        </div>
    );
};

export default LogOut;