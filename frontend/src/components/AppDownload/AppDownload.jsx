  import React from 'react'
  import './AppDownload.css'
  import { assets } from '../../assets/assets'

  const AppDownload = () => {
    return (
      <div className='app-download' id='app-download'>
        <p>for Better Experience Download <br/>Zomato App</p>
        <div className="app-download-platforms">
            <img src={assets.googleplay_icon} alt="" />
            <img src={assets.appstore_icon} alt="" />
        </div>
      </div>
    )
  }
  
  export default AppDownload
  