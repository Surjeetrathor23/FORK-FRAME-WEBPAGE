import React from 'react'

function InputField(label, name , value , onchange, type='text', placeholder) {
    const today = new Date().toISOString().split('T')[0];
  return (
    <div className='mb-4'>
     <label htmlFor={name} className='block text-dark mb-2 font-semibold'>{label}</label>
     <input id={name} type={type}  value={value} onchange={onchange} placeholder={placeholder} min={type=== "date" ? today : undefined} className='w-full px-4 py-2 rounded border placeholder:text-xs'/>
      
    </div>
  )
}

export default InputField
