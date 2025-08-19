import React, { Fragment } from 'react'
import Landing from '../component/Landing'
import Feature from '../component/Feature'
import Productive from '../component/Productive'
import Testimonials from '../component/Testimonials'
import GetStarted from '../component/GetStarted'




const Home = () => {
  return (
    <Fragment>

     <Landing/>
      <Feature/>
      <Productive/>
      <Testimonials/>
      <GetStarted/>
    </Fragment>
  )
}

export default Home
