import React from 'react'

const Testimonials = () => {
  return (
   <section className='pt-[150px] '>

     <div className="container relative">
      <div className='absolute left-[20px] top-[-35px]'>
      <img src=".\images\bg-quotes.png"></img>

      </div>


      <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[40px] relative z-10'>
        {/* 1-card */}
        <div className=' text-white bg-[#21293c] rounded-[5px] p-[30px] shadow-[8px_8px_1px_8px_#1c202c]'>
         
          <p className='font-normal text-sm tracking-[0.8px] mb-[30px]'>Fylo has imporved our team productively by an order of magnitude. since making the switch our team has become a well-oiled collaboration machine.</p>

          <div className='flex items-center gap-[15px]'>
            <img src=".\images\profile-1.jpg"className='w-[40px] h-[40px] object-contain rounded-full'></img>
            <div>
          <strong className='block mb-[5px]'>Yasser Gouda</strong>
          <p className='font-normal text-sm'>Fouder & CEO, Huddle</p>
            </div>
          </div>
       </div>

       {/* 1-card */}

       {/* 2-card */}

       <div className=' text-white bg-[#21293c] rounded-[5px] p-[30px] shadow-[8px_8px_1px_8px_#1c202c]'>

       <p className='font-normal text-sm tracking-[0.8px] mb-[30px]'>Fylo has imporved our team productively by an order of magnitude. since making the switch our team has become a well-oiled collaboration machine.</p>
       <div className='flex items-center gap-[15px]'>
        <img src=".\images\profile-2.jpg"className='w-[40px] h-[40px] object-contain rounded-full'></img>
       <div>
       <strong className='block mb-[5px]'>Elsayed Ali</strong>
       <p className='font-normal text-sm '>Fouder & CEO, Huddle</p>
       </div>

       </div>
       </div>
       
       {/* 2-card */}

        {/* 3-card */}

       <div className=' text-white bg-[#21293c] rounded-[5px] p-[30px] shadow-[8px_8px_1px_8px_#1c202c]'>
       <p className='font-normal text-sm tracking-[0.8px] mb-[30px]'>Fylo has imporved our team productively by an order of magnitude. since making the switch our team has become a well-oiled collaboration machine.</p>
       
       <div className='flex items-center gap-[15px]'>

        <img src=".\images\profile-3.jpg"className='w-[40px] h-[40px] object-contain rounded-full'></img>
       <div >
       <strong className='block mb-[5px]'>Noura Elmohareb</strong>
       <p className='font-normal text-sm'>Fouder & CEO, Huddle</p>
       </div>
        </div>
        </div>
       {/* 3-card */}

     </div>
    </div>

   </section>
  )
}

export default Testimonials
