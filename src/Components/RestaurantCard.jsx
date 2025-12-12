import React, { useContext } from "react";
import { CDN_URL  } from "../utils/constants"
import UserContext from "../utils/UserContext";
const RestaurantCard = (props) => {
    const { resdata } = props;
    const data = useContext(UserContext)

    const {
        name,
        cuisine,
        rating,
        image

    } = resdata

    return (
        <div className="max-w-sm bg-gray-100  py-4 px-4 cursor-pointer space-y-5 text-1xl mt-6 ml-10 shadow-lg rounded-xl overflow-hidden hover:bg-gray-300 hover:scale-105 transition-transform duration-300 transform-view">
            <img
                src={image}
                alt={name}
                className="w-full h-48 object-top rounded-2xl shadow-2xl"
            />

            
            <h1>{name}</h1>
            <h4>{cuisine}</h4>
            <h1>{rating}</h1>
            <h1>{data.userloggedin}</h1>
        </div>
    )
}
export default RestaurantCard;