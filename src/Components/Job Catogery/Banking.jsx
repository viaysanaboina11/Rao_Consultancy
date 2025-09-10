import { MyContext, useData } from '../../My Context'
import React, { useContext } from 'react'

const Banking = () => {
    const datas=useContext(MyContext);
     const Banking=datas.Banking;
  return (
    <div>
        <span className="featured"><h2>Banking Jobs</h2></span>
        <section className="jobs">
        {
        Banking.map((item) =>{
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

export default Banking