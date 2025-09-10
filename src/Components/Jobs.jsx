
import React, { useContext } from 'react'
import Apply from './Apply'
import { MyContext, useData } from '../My Context'

const Jobs = () => {
   const datas=useContext(MyContext);
   const jobdata=datas.Availablejobs;
  return (
    <div>
        <span className="featured"><h2>Available Jobs</h2></span>
        <section className="jobs">
        {
        jobdata.map((item) =>{
           return  <div className="job-card" key={item.id}>
        <h4 >{item.title}</h4>
        {Object.entries(item).map(([Key,Value])=>{
          if(Key=="title"||Key=="id")return null;
          return (
            <p key={Key}>
             <b>{Key .charAt(0).toUpperCase() + Key.slice(1)} :</b>{Value}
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

export default Jobs
 {/* <section class="jobs">
       <div class="job-card">
        <h4>Full Stack Developer</h4>
        <p><b>Company:</b> TechWorld Pvt Ltd</p>
        <p><b>Location:</b> Hyderabad</p>
        <p><b>Experience:</b> 3-5 years</p>
        <button class="apply"><a href="apply.html">APPLY</a></button>
      </div>

      <div class="job-card">
        <h4>Data Analyst</h4>
        <p><b>Company:</b> DataEdge Analytics</p>
        <p><b>Location:</b> Pune</p>
        <p><b>Experience:</b> 1-3 years</p>
        <button class="apply"><a href="apply.html">APPLY</a></button>
      </div>

      <div class="job-card">
        <h4>UI/UX Designer</h4>
        <p><b>Company:</b> Creative Studios</p>
        <p><b>Location:</b> Bangalore</p>
        <p><b>Experience:</b> 2+ years</p>
        <button class="apply"><a href="apply.html">APPLY</a></button>
      </div>

      <div class="job-card">
        <h4>HR Manager</h4>
        <p><b>Company:</b> Global HR Solutions</p>
        <p><b>Location:</b> Chennai</p>
        <p><b>Experience:</b> 5-7 years</p>
        <button class="apply"><a href="apply.html">APPLY</a></button>
      </div>
    </section>
       */}