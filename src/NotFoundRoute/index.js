import React from 'react'
import {Link} from 'react-router-dom'
import './index.css'

const NotFound = () => (
  <div className="not-found">
    <img
      src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
      alt="not found"
      className="notFoundImg"
    />
    <h2>Page Not Found</h2>
    <p className="small" style={{marginTop: 8}}>
      We are sorry, the page you requested could not be found
    </p>
    <div style={{marginTop: 16}}>
      <Link to="/">
        <button className="btn">Go Home</button>
      </Link>
    </div>
  </div>
)

export default NotFound
