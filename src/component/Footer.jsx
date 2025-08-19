import { FaFacebookF,FaTwitter,FaInstagram  } from "react-icons/fa";

function Footer() {
  return (
  <section className="bg-[#0c1524] pt-[320px] md:pt-[200px] pb-[100px] text-white">

  <div className="container ">
    <a href="#"><img src=".\images\logo.svg" alt='img-logo' className="w-[175px] h-[66px] object-contain"></img></a>
  {/* head div */}
  <div className="mt-[30px] flex justify-between flex-wrap flex-col md:flex-row gap-[30px]">


  {/* 1-div */}

   <div className="flex items-start gap-[15px] w-[340px] max-w-full">
    <img src=".\images\icon-location.svg"className="w-[18px] h-[18px] object-contain"alt='location-img'></img>
    <p className="font-normal text-sm tracking-[0.8px]">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Temporibus sed maiores assumenda atque nulla vitae reiciendis in nihil excepturi eligendi.</p>
   </div>

 {/* 1-div */}
  


{/* 2-div */}

<div>

<div className="flex items-center gap-[15px] mb-[15px]">
<img src=".\images\icon-phone.svg"className="w-[18px] h-[18px] object-contain"alt='phone-img'></img>
<p>+2012121221</p>
</div>

<div className="flex items-center gap-[15px]">
<img src=".\images\icon-email.svg"className="w-[18px] h-[18px] object-contain"alt='email-img'></img>
<p>example@gmail.com</p>

</div>



</div>

{/* 2-div */}

{/* 3-div */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
<ul>
  <li  className="text-base hover:text-[#42b0d1] transition-colors duration-200 mb-[5px]"><a href="#">About US</a></li>
  <li  className="text-base hover:text-[#42b0d1] transition-colors duration-200 mb-[5px]"><a href="#">Jobs</a></li>
  <li  className="text-base hover:text-[#42b0d1] transition-colors duration-200 mb-[5px]"><a href="#">Press</a></li>
  <li  className="text-base hover:text-[#42b0d1] transition-colors duration-200"><a href="#">Blog</a></li>
</ul>

<ul>
  <li  className="text-base hover:text-[#42b0d1] transition-colors duration-200 mb-[5px]"><a href="#">Contact US</a></li>
  <li  className="text-base hover:text-[#42b0d1] transition-colors duration-200 mb-[5px]"><a href="#">Terms</a></li>
  <li  className="text-base hover:text-[#42b0d1] transition-colors duration-200"><a href="#">Privacy</a></li>

</ul>

</div>
{/* 3-div */}

{/* 4-div */}

<ul className="flex gap-[15px] w-full justify-center md:w-auto">

<li className="w-[40px] h-[40px] border border-white rounded-full element-center"><a href="#"><FaFacebookF className=" hover:text-[#42b0d1] transition-colors duration-200 "/></a></li>
<li className="w-[40px] h-[40px] border border-white rounded-full element-center"><a href="#"><FaTwitter className="hover:text-[#42b0d1] transition-colors duration-200"/></a></li>
<li className="w-[40px] h-[40px] border border-white rounded-full element-center"><a href="#"><FaInstagram className="hover:text-[#42b0d1] transition-colors duration-200"/></a></li>

</ul>
{/* 4-div */}





  </div>
{/* head dev */}






  </div>





  </section>
  )
}

export default Footer
