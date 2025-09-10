import { MyContext, useData } from '../../My Context'
import React, { useContext } from 'react'

const Marketing = () => {
    const datas=useContext(MyContext);
     const Marketing=datas.Marketing;
  return (
    <div>
        <span className="featured"><h2>Marketing Jobs</h2></span>
        <section className="jobs">
        {
        Marketing.map((item) =>{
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

export default Marketing