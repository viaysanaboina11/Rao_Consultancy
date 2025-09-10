import React from 'react'
import tcs from './../My Images/Tata_Consultancy_Services_old_logo.svg.png'
import infosys from './../My Images/Infosys_logo.svg.png'
import acc from './../My Images/Accenture-Logo-2020-present.png'
import cap from './../My Images/Capgemini-Logo.wine.png'
import wipro from './../My Images/Wipro_Primary_Logo_Color_RGB.svg.png'

const Companies = () => {
  return (
    <div>
      <section class="categories">
  <h3>Top Companies Hiring</h3>
  <div class="category-grid">
    <a href="https://www.tcs.com/careers" target="_blank">
      <div class="category">
        <img src={tcs} alt="TCS" />
        <span>TCS</span>
      </div>
    </a>
    <a href="https://www.infosys.com" target="_blank">
      <div class="category">
        <img src={infosys} alt="Infosys" />
        <span>Infosys</span>
      </div>
    </a>
    <a href="https://www.accenture.com" target="_blank">
      <div class="category">
        <img src={acc} alt="Accenture" />
        <span>Accenture</span>
      </div>
    </a>
    <a href="https://www.capgemini.com" target="_blank">
      <div class="category">
        <img src={cap} alt="Capgemini" />
        <span>Capgemini</span>
      </div>
    </a>
    <a href="https://www.wipro.com" target="_blank">
      <div class="category">
        <img src={wipro} alt="Wipro" />
        <span>Wipro</span>
      </div>
    </a>
    <a href="https://www.amazon.in" target="_blank">
      <div class="category">
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" />
        <span>Amazon</span>
      </div>
    </a>
    <a href="https://about.google/" target="_blank">
      <div class="category">
        <img src="https://1000logos.net/wp-content/uploads/2021/05/Google-logo.png" alt="Google" />
        <span>Google</span>
      </div>
    </a>
    <a href="https://www.microsoft.com/en-in" target="_blank">
      <div class="category">
        <img src="https://1000logos.net/wp-content/uploads/2021/04/Microsoft-logo.png" alt="Microsoft" />
        <span>Microsoft</span>
      </div>
    </a>
  </div>
</section>

    </div>
  )
}

export default Companies