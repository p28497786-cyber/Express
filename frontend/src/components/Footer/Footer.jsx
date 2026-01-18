import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
    return (

        <div className="footer" id='footer'>
            <div className="footer-content">
                <div className="footer-content-left">
                    <img src={assets.logo_2} alt="" height={100} />
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat incidunt voluptatem accusantium recusandae sed possimus, saepe laborum veritatis vel neque quaerat ab sunt distinctio dignissimos vitae consequatur harum quia laboriosam!</p>
                    <div className="footer-social-icons">
                <img src={assets.facebook_icon} height={30} alt="" />
                <img src={assets.twitter_icon} height={30} alt="" />
                <img src={assets.linkedin_icon_icon} alt="" />
                    </div>
                </div>
                <div className="footer-content-center">
             <h2>COMPANY</h2>
             <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
             </ul>
                </div>
                <div className="footer-content-right">
                  <h2>GET IN TOUCH</h2>
                  <ul>
                    <li>+1-768-67-56</li>
                    <li>conntact@tomato.com</li>
                  </ul>
                </div>
            </div>
            <hr />
            <p className="footer-copyright">copyright 2024 Tomato.com-All Right Reserved</p>
        </div>

    )
}

export default Footer
