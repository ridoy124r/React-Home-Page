import React from 'react'

import HeroImage from './heroImage'
import HeroContent from './HeroContent'
const Hero = () => {
  return (
    <div className='flex  max-w-[1288px] mx-auto items-center h-[calc(100vh-72px)]'>
        
      <HeroContent/>
        <HeroImage/>

    </div>
  )
}

export default Hero