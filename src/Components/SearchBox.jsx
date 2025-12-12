import React, { useState } from 'react'

const SearchBox = ({ list, setList, originalList }) => {
    const [searchtext,setSearchText]= useState([])

    const handelsearch = ()=>{
        if (!searchtext){
            setList(originalList)
            return;

        }
        
        const filterdrecipes = originalList.filter((res) => res.name.toLowerCase().includes(searchtext.toLowerCase()));
        setList(filterdrecipes)
    } 
  return (
    <div>
          <div className="flex items-center  gap-1">

              <input type="text"
                  className="border  border-gray-400 cursor-pointer rounded-2xl px-4 py-2"
                  placeholder="Search recipies"
                  value={searchtext}
                  onChange={(e)=>{
                   setSearchText(e.target.value)
                 }}
              />
              <button className="bg-green-400 cursor-pointer  hover:bg-amber-600 rounded-2xl px-2 py-2"
               onClick={
                   handelsearch
               }
              > search</button>
          </div>
    </div>
  )
}

export default SearchBox
