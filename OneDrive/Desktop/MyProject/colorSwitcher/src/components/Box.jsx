import React from 'react'

const Box = ({color,children}) => {
  return (
    <div style={{backgroundColor : color,}} className='h-[200px] w-[200px] flex justify-center items-center text-3xl border-2 rounded-3xl'>Box</div>
  )
}

export default Box
