import React from 'react'

const Textareafield = ({label, name, value, onchange, placeholder})=> {
  return (
    <div className='mb-4 '>
        <label htmlFor={name} className='block text-dark font-semibold'>
            {label}
        </label>
        <textarea 
        id={name} name={name} value={value} onchange={onchange} placeholder={placeholder} rows='4' className='w-full px-4 py-2 rounded placeholder:text-xl'/>

        
      
    </div>
  )
}

export default Textareafield
