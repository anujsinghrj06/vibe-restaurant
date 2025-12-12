import React, { useContext } from "react";
import { LOGO_URL } from "../utils/constants";
import Login from "./Login";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";
const Header = () => {


    const onlineStatus = useOnlineStatus()

    const data = useContext(UserContext)

    const cartItems = useSelector((store)=>store.cart.item)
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
                <li className="cursor-pointer hover:text-sky-500 ">{data.userloggedin}</li>
                <li className="cursor-pointer hover:text-sky-500 "><Link to="/cart">Cart ({cartItems.length})
                </Link></li>
                <li clas></li>
                <Login />
            </ul>
        </header>
    )
}
export default Header;