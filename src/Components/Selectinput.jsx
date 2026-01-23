import React from 'react'

const Selectinput = ({label, name, value, onchange, options})=> {
  return (
    <div className='mb-4 '>
        <label htmlFor={name} className='block text-dark mb-2 font-semibold'>{label}</label>
        <select name={name} value={value} id={name} onchange={onchange} className='w-full px-4 py-2 rounded border text-xs'></select>
      
    </div>
  )
}

export default Selectinput
{label, name, value, onchange, options}