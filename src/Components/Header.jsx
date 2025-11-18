import React from "react";
import { LOGO_URL } from "../utils/constants";
import Login from "./Login";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
const Header = () => {


    const onlineStatus = useOnlineStatus()
    return (

        <header className='flex items-center fixed top-0 left-0 bg-pink-200  lg:bg-yellow-200 sm:bg-green-200 shadow-2xl w-full justify-between  text-lg '>
            <div
                className='flex w-20 h-auto'>
                <img src={LOGO_URL} alt="vibes" />
            </div>
            <ul className='flex  py-4 gap-20 sm:gap-8 '>

                <li>
                    online status: {onlineStatus ?  "✅ "  :"🔴"}
                </li>
                <li className="cursor-pointer hover:text-sky-500 hidden sm:block">
                    <Link to= "/">Home</Link>
                </li>
                <li className="cursor-pointer hover:text-sky-500 hidden sm:block">
                    <Link to="/about">About us</Link>
                </li>
                <li className="cursor-pointer hover:text-sky-500 hidden md:block ">
                    <Link to="/contact us">Contact us</Link>
                </li>
                <li className="cursor-pointer hover:text-sky-500 ">Cart</li>
                <Login />
            </ul>
        </header>
    )
}
export default Header;