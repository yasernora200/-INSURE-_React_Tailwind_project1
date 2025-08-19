


const Landing = () => {
  return (
   <section className=' pt-[150px] '>
    <div className="container  ">
        <div className="element-center flex-col pt-[200px]">
       <div className="w-[750px] max-w-full ">
        <img src=".\images\illustration-intro.png" alt='landing-img' className="w-full h-fit mx-auto"></img>
       </div>

       <div className="text-center ">
         <h1 className="text-white font-semibold text-[30px] md:text-[40px] mb-[20px] font-raleway pt-[15px]">All your files in one secure location,<br/>accessible anywhere.</h1>
         <p className="text-slate-300 font-normal text-lg px-[15px] md:w-[550px] max-w-full mx-auto mb-[20px]">Fylo stores all your most important files in one secure location. Access them wherever you need, share and collaborate with friends family, and co-workers.</p>
       </div>
       <a href="#" className="btn py-[10px] px-[50px] rounded-[20px] text-white font-semibold" >Get Started</a>

       </div>
    </div>
      <div className=" w-full h-[200px]">
        <img src=".\images\bg-curvy-desktop.svg" className="w-full h-full"></img>
      </div>
   </section>

  )
}

export default Landing

