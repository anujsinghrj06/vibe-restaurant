import React, { useState } from 'react';
import Shimmer from './Shimmer';
import { useParams } from 'react-router-dom';
import useRestaurantMenu from '../utils/useRestaurantMenu';
import { useDispatch } from 'react-redux';
import { additem } from '../utils/cartSlice';

export default function ResturantMenu() {
  const { resId } = useParams();


  const [showItem, setShowItem] = useState(false);


 
  const resInfo = useRestaurantMenu(resId);


  if (resInfo === null) return <Shimmer />;


  const recipe = resInfo || {};
  const name = recipe.name || 'Unnamed Recipe';
  const image = recipe.image || '';
  
  const handleClick = () => setShowItem(prev => !prev); 

  const dispatch = useDispatch()
  const handelItem =(recipe)=>{
 dispatch(additem(recipe))
  }


  return (
    <div className="p-6">
      <div className="w-full max-w-3xl bg-gray-200 mx-auto rounded-2xl shadow-2xl p-6">

        <button className='bg-red-800 shadow-2xl px-2 py-2 cursor-pointer rounded-2xl text-white'
        onClick={()=>handelItem(recipe)}
        
        >ADD+</button>
        <div className="cursor-pointer" onClick={handleClick}>
          <h1 className="text-3xl font-bold mb-4">{name}</h1>


          {image ? (
            <img
              src={image}
              alt={name}
              className="w-64 h-40 object-cover shadow-2xl rounded-2xl mb-4"
            />
          ) : (
            <div className="w-64 h-40 bg-gray-300 rounded-2xl mb-4 flex items-center justify-center">No image</div>
          )}

          <div className='justify-between'>🔽</div>
          <div className="mb-2 font-semibold">Ingredients {recipe.ingredients.length > 0 ? ':' : ''}</div>
          {showItem && (
            <p className="mb-4">{recipe.ingredients.join(', ')}</p>
          )}


          <div className="mb-2 font-semibold">Instructions{recipe.instructions.length > 0 ? ':' : ''}</div>
          {showItem && (
            <p className="mb-4">{recipe.instructions.join(' ')}</p>
          )}

     
          <div className="text-sm text-gray-600">Click the card to {showItem ? 'hide' : 'show'} details</div>
        </div>


        
      </div>
    </div>
  );
}