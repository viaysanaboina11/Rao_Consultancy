import { MyContext, useData } from '../../My Context'
import React, { useContext } from 'react'

const Healthcare = () => {
    const datas=useContext(MyContext);
     const Healthcare=datas.Healthcare;
  return (
    <div>
        <span className="featured"><h2>Healthcare Jobs</h2></span>
        <section className="jobs">
        {
        Healthcare.map((item) =>{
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

export default Healthcare