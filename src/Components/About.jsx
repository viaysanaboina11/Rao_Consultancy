// import React from 'react'

// const About = () => {
//   return (
//     <div>
//        <section class="jobs">
//       <h3>About Us</h3>
//       <p>
//         Rao Job Consultancy is dedicated to connecting job seekers with top
//         employers across India. Our mission is to empower individuals with the
//         right opportunities and help companies find the best talent. With years
//         of experience in the industry, we strive to make the hiring process
//         simple and effective.
//       </p>
//     </section>
//     </div>
//   )
// }

// export default About;


import { MyContext, useData } from '../My Context'
import React, { useContext } from 'react'


const About = () => {
const datas=useContext(MyContext);
 const Holders=datas.JobHolder;
  return (
    <div className="about-container">
      {/* About Section */}
      <section className="about-intro">
        <h3>About Us</h3>
        <p>
          Rao Job Consultancy is dedicated to connecting job seekers with top
          employers across India. Our mission is to empower individuals with the
          right opportunities and help companies find the best talent. With
          years of experience in the industry, we strive to make the hiring
          process simple and effective.
        </p>
      </section>

      {/* Success Stories Section */}
      <section className="success-stories">
        <h3>Success Stories</h3>
        <div className="stories-grid">
          {Holders.map((story) => (
            <div className="story-card" key={story.id}>
              <img src={story.image} alt={story.name}  />
              <h4>{story.name}</h4>
              <p>
                <b>{story.role}</b> @ {story.company}
              </p>
              <p className="feedback">“{story.feedback}”</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;

