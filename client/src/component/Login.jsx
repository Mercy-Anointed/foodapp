import React from 'react';
import { useAppContext } from '../context/AppContext';


const Login = () => {
    const {setShowUserLogin, setUser} = useAppContext();
    const [state, setState] = React.useState("login");
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const onSubmitHandler = async  (event) => {
        event.preventDefault();
        setUser({
            email:"test@food.com",
            name: "great food"
        })
     setShowUserLogin(false);   
    }
    return (
        <div onClick={()=> setShowUserLogin(false)} className='fixed top-0 left-0 right-0 bottom-0 z-30 flex items-center text-sm text-gray-600 bg-black/50 '>
       
        <form onSubmit={onSubmitHandler} onClick={(e) =>e.stopPropagation()} className='flex flex-col gap-4 w-80 p-8 py-12 items-start sm:w-[352px] rounded-lg bg-white
        shadow-xl border border-gray-200 m-auto'>
           <p className='text-2xl font-medium m-auto'>
            <span className='text-primary'>User</span> {state === "login" ? "Login" : "Sign Up"}
            </p> 
            {state === "register" && (
                <div className='w-full'>
                    <p >Name</p>
                    <input className='border border-gray-200 p-2 mt-1 outline-primary- w-full rounded' type="text" value={name} onChange={(e) => setName(e.target.value)} 
                    placeholder='type here' required/>
                </div>
            )}
            <div className='w-full'>
                <p>Email</p>
                <input className='border border-gray-200 p-2 mt-1 outline-primary w-full rounded' type="email" value={email} onChange={(e) => setEmail(e.target.value)} 
                placeholder='type here' required/>
            </div>

            <div className='w-full'>
                <p>Password</p>
                <input className='border border-gray-200 p-2 mt-1 outline-primary w-full rounded' type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder='type here' required/>
            </div>

            {state === "register" ? (
              <p>Already have account?
                <span onClick={() => setState("login")} className='text-primary cursor-pointer'>Click here</span>
              </p>  
            ) : (
                <p>
                    Create an account? <span onClick={() => setState("register")} className='text-primary cursor-pointer'>Click here</span>
                </p>
            )}

            <button className='bg-primary hover:bg-primary-dull transition-all text-white w-full py-2 rounded-md cursor-pointer'>
            {state === "register" ? "Create Account" :  "Login"}
            </button>
        </form>
        </div>
    );
};

export default Login;