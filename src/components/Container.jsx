
import React from 'react'

const Container = ({ children, className }) => {
  return <div className={`max-w 330 mx-auto px-15 ${className}`}>{children}
  </div>
    
  
};

export default Container;


