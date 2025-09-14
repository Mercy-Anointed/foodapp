import React, { useState, useEffect} from 'react';
import { useAppContext } from '../../context/AppContext';

const SellerLogin = () => {
    const {isSeller, setIsSeller, navigate} = useAppContext();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(()=> {
        if (isSeller){
            navigate("/seller")
        }
    },[isSeller, navigate])

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        setIsSeller(true)

    }

    return !isSeller && (
        <form onSubmit={onSubmitHandler} className='min-h-screen flex text-sm items-center text-gray-600'>
           
            <div className='flex flex-col items-start m-auto gap-5 p-8 py-12 min-w-80 sm:min-w-88
            rounded-lg shadow-xl border border-gray-200'>
                <p className='text-2xl font-medium m-auto'><span className='text-primary'>Seller</span> Login</p>
                <div className='w-full'>
                    <p>Email</p>   
                 <input onChange={(e) => setEmail(e.target.value) } type="email" placeholder='Enter your email' className='outline-primary border
                  border-gray-200 rounded w-full mt-1 p-2' value={email} required />
                </div>
                <div className='w-full'>
                    <p>Password</p>
                    <input onChange={(e) => setPassword(e.target.password)}  type="password" placeholder='Enter your password' className='outline-primary mt-1 border
                     border-gray-200 rounded w-full p-2' value={password} required/>
                </div>
                <button className='text-white bg-primary w-full rounded-md cursor-pointer py-2'>Login</button>
            </div>

        </form>
    );
};

export default SellerLogin;