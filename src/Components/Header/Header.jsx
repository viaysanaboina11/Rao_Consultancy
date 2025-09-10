import React from 'react';
import './Header.css';
import photo from '../../My Images/RaoJobConsultency.jpg';

const Header = () => {
  return (
    <>
    <header>
      <img src={photo} alt="" width="100px" />
      <h1>Rao Job Consultancy</h1>
      <nav>
        <a href="index.html">Home</a>
        <a href="jobs.html">Jobs</a>
        <a href="companies.html">Companies</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>
      
    </>
  )
}

export default Header
