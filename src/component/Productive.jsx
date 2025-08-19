import React from 'react'

const Productive = () => {
  return (
     <section className='pt-[150px]'>
        <div className='container grid grid-cols-1 md:grid-cols-2  gap-[30px] element-center'>
       <img src=".\images\illustration-stay-productive.png"></img>

       <div className='text-white '>
        <h1 className='font-semibold font-raleway text-[35px] mb-[15px] leading-[50px]'>Stay Productive,<br/>wherever you are</h1>
         <div className='font-normal text-sm tracking-[0.8px] w-[550px] max-w-full mb-[15px]'>
         <p className='mb-[15px]'>Never let location be an issue when accessing your files. Fylo has you covered for all of your file storage needs.</p>
         <p>Securely share files and folders with friends, family and colleagues for live collaboration. No email attachments required.</p>
         </div>

         <div className='flex items-center gap-[15px] border-b-2 border-[#67dbda] w-fit'>
         <a href="#" className='text-[#67dbda] hover:text-[#42b0d1] transition-colors duration-200 pb-[5px]'>See how Fylo works</a>
         <img src=".\images\icon-arrow.svg"className='w-[20px] h-[20px] object-contain animate-[moveX_1s_ease-in-out_infinite]'></img>

         </div>

       </div>
       </div>
     </section>
  )
}

export default Productive
