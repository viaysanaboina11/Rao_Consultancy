// import React from 'react'
// import './Apply.css'

// const Apply = () => {
//   return (
//     <div>
//        <span className="featured"><h2>Apply for Job</h2></span>
//     <section className="jobs">
//       <form>
//         <label className='labelApply' ><b>Full Name:</b></label><br />
//         <input className='inputApply' 
//           type="text"
//           placeholder="Enter your full name"
//           required
//         /><br /><br />

//         <label className='labelApply'><b>Email:</b></label><br />
//         <input className='inputApply' 
//           type="email"
//           placeholder="Enter your email"
//           required
//         /><br /><br />

//         <label className='labelApply'><b>Phone Number:</b></label><br />
//         <input className='inputApply' 
//           type="text"
//           placeholder="Enter your phone number"
//           required
//         /><br /><br />

//         <label className='labelApply'><b>Upload Resume:</b></label><br />
//         <input className='inputApply'  type="file" required /><br /><br />

//         <label className='labelApply'><b>Message:</b></label><br />
//         <textarea
//           class="text"
//           rows="5"
//           placeholder="Write something about yourself"
//         ></textarea><br /><br />

//         <button className='apply-btn' id="submit" type="submit">Submit Application</button>
//       </form>
//     </section>
//     </div>
//   )
// }

// export default Apply
import React, { useState } from 'react'
import './Apply.css'

const Apply = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    resume: null,
    message: ''
  });

  const [errors, setErrors] = useState({});

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value
    });
  };

  // Validation Function
  const validate = () => {
    let newErrors = {};

    // Full Name (alphabets only, min 3 chars)
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (!/^[A-Za-z ]{3,}$/.test(formData.fullName)) {
      newErrors.fullName = 'Enter a valid name (at least 3 letters, no numbers)';
    }

    // Email
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    // Phone Number (10 digits only)
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit phone number';
    }

    // Resume (PDF/DOC/DOCX only)
    if (!formData.resume) {
      newErrors.resume = 'Please upload your resume';
    } else if (!/\.(pdf|doc|docx)$/i.test(formData.resume.name)) {
      newErrors.resume = 'Only PDF, DOC, or DOCX files are allowed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert('Application submitted successfully ✅');
      console.log('Form Data:', formData);
      // Here you can send data to backend API
    }
  };

  return (
    <div>
      <span className="featured"><h2>Apply for Job</h2></span>
      <section className='applyForm'>
        <form onSubmit={handleSubmit}>
          
          <label className='labelApply'><b>Full Name:</b></label><br />
          <input
            className='inputApply'
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <p className="error">{errors.fullName}</p>}
          <br /><br />

           <label className='labelApply'><b>Email:</b></label><br />
          <input
            className='inputApply'
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}
          <br /><br /> 

          <label className='labelApply'><b>Phone Number:</b></label><br />
          <input
            className='inputApply'
            type="text"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
          <br /><br />

          <label className='labelApply'><b>Upload Resume:</b></label><br />
          <input
            className='inputApply'
            type="file"
            name="resume"
            onChange={handleChange}
          />
          {errors.resume && <p className="error">{errors.resume}</p>}
          <br /><br />

          <label className='labelApply'><b>Message:</b></label><br />
          <textarea
            className="text"
            name="message"
            rows="5"
            placeholder="Write something about yourself"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          <br /><br />

          <button className='applybtn' id="submit" type="submit">
           <h2> Submit Application</h2>
          </button>
        </form>
      </section>
    </div>
  )
}

export default Apply
