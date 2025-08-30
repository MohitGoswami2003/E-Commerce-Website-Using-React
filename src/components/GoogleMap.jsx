import React from 'react'

const GoogleMap = () => {
  return (
    <div className='map-area'>
      <div className="maps">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3487.747699773531!2d79.52002187462373!3d29.21938225749356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390a07fcceaa35f3%3A0xc881d4f2bb80d1f1!2sHaldwani%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1692899999999!5m2!1sen!2sin"
          width="600"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  )
}

export default GoogleMap
