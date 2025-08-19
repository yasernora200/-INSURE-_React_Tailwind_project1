import React from 'react'

const Feature = () => {
  return (
   <section>

   <div className='container text-white element-center '>
    <div className=' grid grid-cols-1 md:grid-cols-2 gap-[100px] w-[865px] max-w-full text-center'>

    <div className='flex-col element-center'>
       <div className='w-[80px] h-[80px] object-contain'>
         <img src=".\images\icon-access-anywhere.svg"className='w-full h-full'></img>
      </div>
    <h4 className='text-xl font-semibold my-[15px] font-raleway'>Access your files, anywhere</h4>
    <p className='font-normal text-sm'>The ability to use smartphone, tablet, or computer to access your account means your files follow you everywhere.</p>
    </div >

      <div className='flex-col element-center'>

        <div class="w-[80px] h-[80px] ">
       <img src=".\images\icon-security.svg"className='w-full h-full'></img>
       </div>

    <h4 className='font-semibold my-[15px] font-raleway text-xl'>Security you can trust</h4>
    <p className='font-normal text-sm '>Factor authentication and user-controlled encryption are just a couple of the security features we allow to help secure your files.</p>
    </div>


      <div className='element-center flex-col '>
        <div className='w-[80px] h-[80px] object-contain'>
    <img src=".\images\icon-collaboration.svg" className='w-full h-full'></img>
     </div>

    <h4 className='font-semibold font-raleway text-xl my-[15px]'>Real-time collaboration</h4>
    <p className='font-normal text-sm'>Securely share files and folders with friends,family and colleagues for live collaboration. No email attach required. </p>
    </div>


      <div className='element-center flex-col'>
        <div className='w-[80px] h-[80px] object-contain'>
    <img src=".\images\icon-any-file.svg"className='w-full h-full'></img>
        </div>
    <h4 className='font-semibold font-raleway text-xl my-[15px]'>Store any type of file</h4>
    <p className='font-normal text-sm'>Whether you`re sharing holidays photos or work documents, Fylo has you coverd for allowing for all file types to be securely stored and shared. </p>
    </div>

    </div>

   </div>

   </section>
  )
}

export default Feature
