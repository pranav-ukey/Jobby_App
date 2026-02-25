import {Link} from 'react-router-dom'
import './index.css'

const JobCard = ({job}) => {
  const {
    id,
    title,
    companyLogoUrl,
    employmentType,
    location,
    rating,
    packagePerAnnum,
    jobDescription,
  } = job

  return (
    <Link to={`/jobs/${id}`} className="job-card-link">
      <div className="job-card">
        <div className="job-header">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div>
            <h1 className="job-title">{title}</h1>
            <p className="job-rating">{rating}</p>
          </div>
        </div>

        <div className="job-meta">
          <p>{location}</p>
          <p>{employmentType}</p>
          <p className="job-salary">{packagePerAnnum}</p>
        </div>

        <hr />
        <h1 className="description-heading">Description</h1>

        <p className="job-description">{jobDescription}</p>
      </div>
    </Link>
  )
}

export default JobCard

