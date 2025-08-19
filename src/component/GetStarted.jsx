import React from 'react'

const GetStarted = () => {
  return (
    <section className='mt-[350px]'>
   <div className="container relative">
     <div className='absolute bg-[#1c2230] left-[50%] translate-x-[-50%] top-[-150px] element-center rounded-[5px] flex-col w-[865px] min-h-[275px] max-w-full text-center text-white p-[30px]'>
      <h3 className='font-semibold text-[25px] md:text-[35px] mb-[15px]'>Get early access today</h3>
       <p className='w-[620px] max-w-full mx-auto mb-[30px]'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
        Temporibus excepturi quod iusto recusandae reprehenderit quae repellat non sequi vel fuga.</p>
       <form className='w-full flex justify-between items-center flex-warp px-[60px] gap-[30px]'>

      <input type="email" placeholder='email@example.com'className='w-full md:flex-1 h-[50px] rounded-[30px] pl-[30px] outline-none border-none text-black font-md'></input>
       <button type="submit"className='w-full md:w-[200px] h-[50px] bg-[#42b0d1] hover:bg-[#8cdae4] transition-all duration-200 rounded-[30px] '>Get started for free</button>


       </form>

     </div>


   </div>



    </section>
  )
}

export default GetStarted
