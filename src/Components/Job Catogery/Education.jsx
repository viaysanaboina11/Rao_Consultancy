import { MyContext, useData } from '../../My Context'
import React, { useContext } from 'react'

const Education = () => {
    const datas=useContext(MyContext);
     const Education=datas.Education;
  return (
    <div>
        <span className="featured"><h2>Education Jobs</h2></span>
        <section className="jobs">
        {
        Education.map((item) =>{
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

export default Education