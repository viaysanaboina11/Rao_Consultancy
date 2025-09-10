import React, { useContext } from 'react'
import Apply from './Apply'
import { MyContext, useData } from '../My Context'

const Home = () => {
 const datas=useContext(MyContext);
 const jobdata=datas.data;
  return (
    <div>
         <section className="hero">
      <h2>Find Your Dream Job Today</h2>
      <div className="search-box">
        <input
        className="search"
          type="text"
          placeholder="Search by job title, skills, or company"
        />
        <button>Search</button>
      </div>
    </section>
    <section className="categories">
      <h3>Browse Job Categories</h3>
      <div className="category-grid">
        <a href="Software.html"><div className="categoryHome">IT & Software</div></a>
        <a href="Banking.html"><div className="categoryHome">Banking</div></a>
        <a href="Marketing.html"><div className="categoryHome">Marketing</div></a>
        <a href="Healthcare.html"><div className="categoryHome">Healthcare</div></a>
        <a href="Education.html"><div className="categoryHome">Education</div></a>
        <a href="Engineering.html"><div className="categoryHome">Engineering</div></a>
      </div>
    </section>

    <span className="featured"><h2>Featured Jobs</h2></span>
    <section className="jobs">
        {
        jobdata.map((item) =>{
           return  <div className="job-card" key={item.id}>
        <h4 >{item.title}</h4>
        {Object.entries(item).map(([Key,Value])=>{
          if(Key=="title"||Key=="id")return null;
          return (
            <p key={Key}>
             <b>{Key.charAt(0).toUpperCase() + Key.slice(1)} :</b>{Value}
            </p>
          );
        })}
        <button className="apply"><a href="apply.html">APPLY</a></button>
      </div>
        })
     }
    </section> 
    </div>
  )
}

export default Home
 {/* <div className="job-card">
        <h4>Software Engineer</h4>
        <p><b>Company:</b> ABC Pvt Ltd</p>
        <p><b>Location:</b> Hyderabad</p>
        <p><b>Experience:</b> 2-4 years</p>
        <button className="apply"><a href="apply.html">APPLY</a></button>
      </div> */}
