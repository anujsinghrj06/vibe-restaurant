import React, { useContext, useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import SearchBox from "./SearchBox";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";

const Home = () => {
  const [list, setList] = useState([]);
  const [originalList, setOriginalList] = useState([]);

  const handleTopRated = () => {
    const filteredList = list.filter((res) => Number(res?.rating > 4.9));
    console.log("fillter", filteredList)
    setList(filteredList);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/recipes");
    const json = await data.json();
    setList(json?.recipes);
    setOriginalList(json?.recipes);
    console.log(json);
  };


  const onlineStatus = useOnlineStatus()
  const {userloggedin,setUserName} = useContext(UserContext)

  if (onlineStatus === false)
    return (
      <h1 className=" items-center text-5xl">
        oops!! looks like interenet conection is not stable 
      </h1>
    )

  return list.length === 0 ? (
    <Shimmer />
  ) : (
    <>
      <div className="flex px-45 gap-8 mt-24">
        <SearchBox list={list} setList={setList} originalList={originalList} />

        <label className="px-2">Username
        <input
        className="border-black px-2 border"
         type="text" 
         value={userloggedin}
        onChange={(e)=>setUserName(e.target.value)}
        />
</label>
        <button
          className="bg-amber-500 text-white px-8 py- 6 rounded-lg shadow-md hover:bg-amber-600 transition-all"
          onClick={handleTopRated}
        >
          Top Rated Recipes
        </button>
      </div>

      <div className="flex flex-wrap justify-center py-10">
        {list.map((recipe) => (
          <Link key={recipe.id} to={`/restaurant/${recipe.id}`}>
            <RestaurantCard resdata={recipe} />
          </Link>
        ))}
      </div>
    </>
  );
};

export default Home;
