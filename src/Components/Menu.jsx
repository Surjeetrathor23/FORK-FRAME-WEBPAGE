import React, { useState } from 'react'
import { foodmenu } from '../assets/assets'
import Itemmodel from './Itemmodel';

function Menu() {
    const[ selectedItem , setselectedItem] = useState(null);
    const [ ismodelopen, setismodelopen] = useState(false);

    const openmodel = (item)=>{
        setselectedItem(item);
        setismodelopen(true);
    }

    const closemodel = ()=> {
        setselectedItem(null);
        setismodelopen(false);

    }

    return (
        <div id='menu' className='py-20 bg-secondary'>
            <div className='container mx-auto px-6'>
                <div className='text-center '>
                    <h1 className='text-3xl mb-6font-bold text-dark'>Our story</h1>
                    <div className='w-20 h-1 bg-primary mx-auto mb-4'></div>
                    <p className='text-gray-700 mb-8'>Crafted with passion and the finest ingredients</p>
                </div>
                <div className='max-w-4xl mx-auto '>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
                        {
                            foodmenu.map((food, index) => (
                                <div onClick={()=> openmodel(food)} key={index} className='rounded-2xl shadow-2xl overflow-hidden hover:scale-105 transition duration-300 cursor-pointer'>
                                    <img className='w-full h-96 object-cover' src={food.Image} alt="" />


                                    <div className='p-4'>
                                        <div className='flex items-center justify-between mb-4'>
                                            <h1 className='text-xl text-dark font-semibold'>{food.title}</h1>
                                            <span className='text-sm text-primary font-semibold'>{food.price}</span>
                                            </div>
                                            <p className='text-sm text-gray-700'>{food.ingradients}</p>

                                    </div>
                                </div>
                            ))
                        }
                    </div>
                    {/* model */}
                    <Itemmodel isopen={ismodelopen} onclose={closemodel} item={selectedItem}/>
                     <div className='text-center '>
                        <button className='bg-primary px-8 py-3 rounded-full mt-12 text-white cursor-pointer'>view full menu</button>
                     </div>
                </div>

            </div>

        </div>
    )
}

export default Menu
