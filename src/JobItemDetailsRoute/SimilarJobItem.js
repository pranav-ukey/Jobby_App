import React from 'react'
import {Link} from 'react-router-dom'

const SimilarJobItem = ({job}) => (
  <li className="job-card">
    <img
      src={job.companyLogoUrl}
      alt="similar job company logo"
      className="company-logo"
    />
    <h1 className="job-title">{job.title}</h1>
    <p className="rating">⭐ {job.rating}</p>
    <p className="location">{job.location}</p>
    <p className="employment-type">{job.employmentType}</p>

    {/* add description heading */}
    <h1 className="description-heading">Description</h1>
    <p className="description">{job.jobDescription}</p>

    <div style={{marginTop: 8}}>
      <Link to={`/jobs/${job.id}`}>
        <button className="btn" type="button">
          View
        </button>
      </Link>
    </div>
  </li>
)

export default SimilarJobItem

