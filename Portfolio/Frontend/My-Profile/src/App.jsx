import React from 'react'
import Hero from './Components/Section/Hero'
import Layout from './Components/Layouts/Layout'
import About from './Components/Section/About'
import Experience from './Components/Section/Experience'
import MyProject from './Components/Section/MyProject'
import SkillsQualification from './Components/Section/SkillsQualification'
import Contact from './Components/Section/Contact'
const App = () => {
  return (
    <>
      <Layout>
        <Hero />
        <About />
        <Experience />
        <MyProject />
        <SkillsQualification />
        <Contact/>
      </Layout>
    </>


  )
}

export default App