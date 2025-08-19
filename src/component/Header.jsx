import React, { useEffect, useRef } from 'react';



const Header = () => {
  //  Start Scroll
  const headerRef = useRef();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        headerRef.current.style.background = "#0c1524";
        headerRef.current.classList.remove("p-[60px]");
        headerRef.current.classList.add("p-[30px]");
      } else {
        headerRef.current.style.background = "#1C2230";
        headerRef.current.classList.remove("p-[30px]");
        headerRef.current.classList.add("p-[60px]");
      }
    };

    window.addEventListener("scroll", handleScroll);

   
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

// End Scroll





  return (
      <header ref={headerRef}
      className='bg-mainColor z-50 left-0  top-0 fixed w-full transition-all duration-200 p-[60px]  '>
      <div className='container mx-auto flex justify-between  items-center   gap-7 sm:gap-2 flex-col sm:flex-row'>
      <img src="./images/logo.svg"></img>
      
      <ul className='text-gray-300 flex gap-7 flex-row items-center '>

      <li><a href="#">Features</a></li>
      <li><a href="#">Team</a></li>
      <li><a href="#" className='text-nowrap'>Sign In</a></li>

      </ul>


     </div>
      </header>
  )
}

export default Header
