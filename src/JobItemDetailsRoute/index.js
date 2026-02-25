import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import SimilarJobItem from './SimilarJobItem'
import Header from '../Header'
import './index.css'

class JobItemDetails extends Component {
  state = {
    job: null,
    similar: [],
    isLoading: true,
    error: false,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({isLoading: true, error: false})
    const token = Cookies.get('jwt_token')
    const {match} = this.props
    const {id} = match.params
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const jobDetails = data.job_details

      const updatedJob = {
        id: jobDetails.id,
        title: jobDetails.title,
        companyLogoUrl: jobDetails.company_logo_url,
        companyWebsiteUrl: jobDetails.company_website_url,
        employmentType: jobDetails.employment_type,
        jobDescription: jobDetails.job_description,
        location: jobDetails.location,
        packagePerAnnum: jobDetails.package_per_annum,
        rating: jobDetails.rating,
        lifeAtCompany: jobDetails.life_at_company,
        skills: jobDetails.skills,
      }

      const updatedSimilar = data.similar_jobs.map(each => ({
        id: each.id,
        title: each.title,
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        location: each.location,
        rating: each.rating,
        jobDescription: each.job_description,
      }))

      this.setState({
        job: updatedJob,
        similar: updatedSimilar,
        isLoading: false,
        error: false,
      })
    } else {
      this.setState({isLoading: false, error: true})
    }
  }

  onRetry = () => {
    this.getJobDetails()
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-view-image"
      />
      <h1 className="failure-view-heading">Oops! Something Went Wrong</h1>
      <p className="failure-view-description">
        We cannot seem to find the page you are looking for
      </p>
      <button type="button" className="retry-button" onClick={this.onRetry}>
        Retry
      </button>
    </div>
  )

  renderJobDetails = () => {
    const {job, similar} = this.state
    if (!job) {
      return null
    }

    const {
      title,
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      lifeAtCompany,
      skills,
    } = job

    return (
      <div className="job-details-container">
        <Header />

        <div className="job-details-card">
          <div className="job-header">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="company-logo"
            />
            <div className="title-rating-container">
              <h1 className="job-title">{title}</h1>
              <p className="rating">⭐ {rating}</p>
            </div>
          </div>

          <div className="location-employment-package">
            <p className="location">{location}</p>
            <p className="employment-type">{employmentType}</p>
            <p className="package">{packagePerAnnum}</p>
          </div>

          <hr className="separator" />

          <div className="description-container">
            <div className="description-header">
              <h1 className="description-heading">Description</h1>
              <a
                href={companyWebsiteUrl}
                target="_blank"
                rel="noreferrer"
                className="visit-link"
              >
                Visit
              </a>
            </div>
            <p className="description">{jobDescription}</p>
          </div>

          <div className="skills-section">
            <h1 className="skills-heading">Skills</h1>
            <ul className="skills-list">
              {skills.map(eachSkill => (
                <li key={eachSkill.name} className="skill-item">
                  <img
                    src={eachSkill.image_url}
                    alt={eachSkill.name}
                    className="skill-image"
                  />
                  <p className="skill-name">{eachSkill.name}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="life-at-company-section">
            <h1 className="life-at-company-heading">Life at Company</h1>
            <div className="life-at-company-container">
              <p className="life-at-company-description">
                {lifeAtCompany.description}
              </p>
              <img
                src={lifeAtCompany.image_url}
                alt="life at company"
                className="life-at-company-image"
              />
            </div>
          </div>
        </div>

        <h1 className="similar-jobs-heading">Similar Jobs</h1>
        <ul className="similar-jobs-list">
          {similar.map(each => (
            <SimilarJobItem key={each.id} job={each} />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {isLoading, error} = this.state

    return (
      <div className="job-item-details-bg-container">
        {isLoading
          ? this.renderLoaderView()
          : error
          ? this.renderFailureView()
          : this.renderJobDetails()}
      </div>
    )
  }
}

export default JobItemDetails

