import React from 'react'

const Button = ({color,setselectedColor,children}) => {
 
  function handleColor(){
    setselectedColor(color);
  }
  return (
      <>
        <button onClick={handleColor} style={{backgroundColor : color}} className='mx-4 py-2 px-4 rounded-2xl m-4 bg-red-300 text-2xl'>{children}</button>
      </>
  )
}

export default Button
