
import MobileImage from './assets/images/image-header-mobile.jpg'
import DesktopImage from './assets/images/image-header-desktop.jpg'
import './App.css'


function App() {

  return (
    <>
      <div className='w-full max-w-[375px] mx-auto min-h-screen flex flex-col justify-center items-center p-5   z-20 xl:max-w-[1440px] xl:flex-row-reverse xl:justify-center xl:items-center'>
        <div className=' bg-[hsl(244,37%,16%)] xl:flex xl:flex-row-reverse xl:justify-center xl:items-center'>
        <div className='relative rounded-t-2xl xl:w-1/2'>
          <img src={MobileImage} alt="mobile-image" className='w-full h-full object-cover rounded-t-xl xl:hidden' />
          <img src={DesktopImage} alt="desktop-image" className='w-full h-full object-cover rounded-r-xl hidden xl:block' />
          <div className='absolute inset-0 bg-[hsl(277,64%,61%)] mix-blend-multiply opacity-75'></div>
        </div>
        <div className='text-white text-center bg-[hsl(244,37%,16%)] p-5 rounded-b-xl xl:w-1/2'>
          <p className='text-2xl font-bold px-8 font-heading xl:text-5xl xl:px-8 xl:text-start'>Get <span className='text-[hsl(277,64%,61%)]'>insights</span> that help your business grow.</p>
          <p className='text-gray-400 px-5 xl:text-start xl:text-lg xl:mt-10 xl:pl-8 xl:w-[70%] xl:leading-8'>Discover the benefits of data analytics and make better decisions regarding revenue, customer experience, and overall efficiency.</p>
          <div className='flex flex-col justify-center items-center gap-4 mt-5 mb-5 xl:flex-row xl:justify-start xl:items-start xl:gap-4 xl:mt-10 xl:mb-10 xl:pl-8'>
            <div className='flex flex-col justify-center items-center xl:w-1/3 xl:items-start'>
              <p className='text-xl font-bold font-heading xl:text-2xl'>10k+</p>
              <p className='text-gray-400 text-sm font-heading uppercase'>companies</p>
            </div>
            <div className='flex flex-col justify-center items-center xl:w-1/3 xl:items-start'>
              <p className='text-xl font-bold font-heading xl:text-2xl'>314</p>
              <p className='text-gray-400 text-sm font-heading uppercase'>templates</p>
            </div>
            <div className='flex flex-col justify-center items-center xl:w-1/3 xl:items-start'>
              <p className='text-xl font-bold font-heading xl:text-2xl'>12m+</p>
              <p className='text-gray-400 text-sm font-heading uppercase'>queries</p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </>
  )
}

export default App
