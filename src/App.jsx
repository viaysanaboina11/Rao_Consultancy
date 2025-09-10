import React from 'react'
import Header from './Components/Header/Header'
import './App.css';
import Footer from './Components/Footer';
import Home from './Components/Home';
import Jobs from './Components/Jobs';
import Companies from './Components/Companies';
import About from './Components/About';
import Contact from './Components/Contact';
import Apply from './Components/Apply';
import { ContextProvide, MyContext,useData } from './My Context';
import Software from './Components/Job Catogery/Software';
import Banking from './Components/Job Catogery/Banking';
import Marketing from './Components/Job Catogery/Marketing';
import Healthcare from './Components/Job Catogery/Healthcare';
import Education from './Components/Job Catogery/Education';
import Engineering from './Components/Job Catogery/Engineering';

const App = () => {
  const path=window.location.pathname;
  return (
    <>
     <Header/>
     <ContextProvide>
     {path=="/index.html"?<Home/>:path=="/jobs.html"?<Jobs/>:
     path=="/companies.html"?<Companies/>:
     path=="/about.html"?<About/>:
      path=="/contact.html"?<Contact/>:path=="/apply.html"?<Apply/>:path=="/Software.html"?<Software/>:
       path=="/Banking.html"?<Banking/>:path=="/Marketing.html"?<Marketing/>:
       path=="/Healthcare.html"?<Healthcare/>:path=="/Education.html"?<Education/>:
       path=="/Engineering.html"?<Engineering/>:<Home/>}
       </ContextProvide>
     <Footer/>
    </>
  )
}

export default App
