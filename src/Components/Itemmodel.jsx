import React from 'react'

const Itemmodel = ({isopen, onclose, item}) =>  {
    if(!isopen || !item ) return null; 
  return (
  <div className='fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center'>
    <div className='bg-white rounded-lg p-6 max-w-md w-full shadow-lg relative'>
        <button onClick={onclose} className='absolute top-2 right-4 hover:text-white text-xl border w-8 h-8 rounded-full bg-primary text-white cursor-pointer'>
            &times;

        </button>
        <img src={item.Image} alt={item.title} className='rounded w-full h-48 object-cover mb-4' />
        <h2 className='text-xl font-semibold mb-2'>{item.title}</h2>
        <p className='text-gray-600 mb-2'>{item.description}</p>
        <p className='test-blod text-lg font-semibold text-pretty'>{item.price}</p>

    </div>
  </div>
  )
}

export default Itemmodel
