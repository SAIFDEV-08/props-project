// the below code belong to Card.jsx
import React from 'react'
import { Bookmark } from "lucide-react"

const Card = (props) => {
  return (
    <div className='card'>
      <div className="top">
        <img src={props.logo} alt="company" />
        <button className='btn'>
          Save <Bookmark size={16} />
        </button>
      </div>

      <div className="center">
        <div className="center-top">
          <h3>{props.company}</h3>
          <span>{props.time}</span>
        </div>
        <div className="center-center">
          <h2>{props.role}</h2>
        </div>
        
        <div className="center-btn">
          <button className='btn'>{props.tag1}</button>
          <button className='btn'>{props.tag2}</button>
        </div>
      </div>
      <div className="bottom">
        <hr />
        <div className='bottom-center'>
          <div className='bottom-1'>
          <h1>{props.pay}</h1>
          <span>{props.location}</span>
        </div>
          <div className="bottom-2">
            <button className='btn'>Apply</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card

