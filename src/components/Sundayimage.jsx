import React from 'react'

const Sundayimage = () => {

  const clientName = "Potatoo"
  const agencyName = "Monster Creations"

  return (
    <div className="center bg-[#7E99C7] h-screen w-full flex items-center justify-center">
      <div className="h-80 w-80 bg-[#ffffff] p-[1.4vw] border-3 border-red-700">
        <h1 className='font-bold text-red-700'>Hey {(clientName)}</h1>
        <h2>We are {(agencyName)} - a creative agency crafting modern, high-performing, and visually striking websites that help brands stand out and make an impact online.</h2>
      </div>
      {/* <img className="h-60 w-60" src="https://cdn.cosmos.so/22e46039-6301-417c-9eb4-4f5820fb35b6?format=jpeg" alt="sunday" /> */}
    </div> 
  )
}

export default Sundayimage