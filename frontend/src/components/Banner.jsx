import React from 'react'
import { useNavigate } from 'react-router-dom'

// Accept props to make the component dynamic
const Banner = ({
  title,
  subtitle,
  buttonText,
  buttonLink,
  imageSrc,
  imageAlt,
}) => {
  const navigate = useNavigate()

  // Extracted the click handler for better readability
  const handleButtonClick = () => {
    if (buttonLink) {
      navigate(buttonLink)
      window.scrollTo(0, 0) // Using `window.scrollTo` is more explicit
    }
  }

  return (
    <div className='flex bg-primary rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-20 md:mx-10 overflow-hidden'>
      {/* ------- Left Side ------- */}
      <div className='flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5 z-10'>
        <div className='text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold text-white'>
          {/* Use props for dynamic text */}
          <p>{title}</p>
          <p className='mt-4'>{subtitle}</p>
        </div>
        <button
          onClick={handleButtonClick}
          className='bg-white text-sm sm:text-base text-[#595959] px-8 py-3 rounded-full mt-8 hover:scale-105 transition-all'
        >
          {buttonText}
        </button>
      </div>

      {/* ------- Right Side ------- */}
      <div className='hidden md:block md:w-1/2 lg:w-[370px] relative'>
        {/* Use props for the image and its alt text for accessibility */}
        <img
          className='w-full absolute bottom-0 right-0 max-w-md'
          src={imageSrc}
          alt={imageAlt} // Important for accessibility!
        />
      </div>
    </div>
  )
}

// Set default props as a fallback in case some aren't provided
Banner.defaultProps = {
  title: 'Default Title',
  subtitle: 'This is the default subtitle.',
  buttonText: 'Learn More',
  buttonLink: '/',
  imageAlt: 'Banner image',
}

export default Banner