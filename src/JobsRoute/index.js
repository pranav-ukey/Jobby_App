import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import FiltersGroup from '../FiltersGroup'
import JobCard from '../JobCard'
import './index.css'

class Jobs extends Component {
  state = {
    profileDetails: {},
    jobsList: [],
    searchInput: '',
    employmentTypes: [],
    salaryRange: '',
    profileApiStatus: 'INITIAL',
    jobsApiStatus: 'INITIAL',
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobsList()
  }

  getProfileDetails = async () => {
    this.setState({profileApiStatus: 'IN_PROGRESS'})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const profile = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({profileDetails: profile, profileApiStatus: 'SUCCESS'})
    } else {
      this.setState({profileApiStatus: 'FAILURE'})
    }
  }

  getJobsList = async () => {
    this.setState({jobsApiStatus: 'IN_PROGRESS'})
    const jwtToken = Cookies.get('jwt_token')
    const {employmentTypes, salaryRange, searchInput} = this.state
    const employmentParam = employmentTypes.join(',')
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentParam}&minimum_package=${salaryRange}&search=${searchInput}`

    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedJobs = data.jobs.map(job => ({
        id: job.id,
        title: job.title,
        companyLogoUrl: job.company_logo_url,
        employmentType: job.employment_type,
        location: job.location,
        rating: job.rating,
        packagePerAnnum: job.package_per_annum,
        jobDescription: job.job_description,
      }))
      this.setState({jobsList: updatedJobs, jobsApiStatus: 'SUCCESS'})
    } else {
      this.setState({jobsApiStatus: 'FAILURE'})
    }
  }

  onSearchChange = event => this.setState({searchInput: event.target.value})

  onSearchClick = () => this.getJobsList()

  onChangeEmploymentType = typeId => {
    this.setState(
      prevState => {
        const {employmentTypes} = prevState
        const updatedList = employmentTypes.includes(typeId)
          ? employmentTypes.filter(each => each !== typeId)
          : [...employmentTypes, typeId]
        return {employmentTypes: updatedList}
      },
      () => this.getJobsList(),
    )
  }

  onChangeSalaryRange = salaryId => {
    this.setState({salaryRange: salaryId}, this.getJobsList)
  }

  // ✅ Fix 1: Retry both API calls separately when profile fails or jobs fail
  onRetryProfile = () => {
    this.getProfileDetails()
  }

  onRetryJobs = () => {
    this.getJobsList()
  }

  // ✅ Failure view component (shared)
  renderFailureView = retryFn => (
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
      <button type="button" className="retry-button" onClick={retryFn}>
        Retry
      </button>
    </div>
  )

  // ✅ Loading view (for test coverage)
  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  // ✅ No jobs view (test expects image alt="no jobs")
  renderNoJobsView = () => (
    <div className="no-jobs-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        className="no-jobs-img"
      />
      <h1 className="no-jobs-heading">No Jobs Found</h1>
      <p className="no-jobs-description">
        We could not find any jobs. Try other filters
      </p>
    </div>
  )

  render() {
    const {
      profileDetails,
      jobsList,
      searchInput,
      profileApiStatus,
      jobsApiStatus,
    } = this.state
    const {employmentTypesList, salaryRangesList} = this.props
    const {name, profileImageUrl, shortBio} = profileDetails

    return (
      <>
        <Header />
        <div className="JobsPgContainer">
          <div className="profileAndFilterContainer">
            {/* ✅ Profile loading/failure/success handling */}
            {profileApiStatus === 'IN_PROGRESS' && this.renderLoaderView()}
            {profileApiStatus === 'FAILURE' &&
              this.renderFailureView(this.onRetryProfile)}
            {profileApiStatus === 'SUCCESS' && (
              <div className="profileContainer">
                <img src={profileImageUrl} alt="profile" className="profile" />
                <h1 className="ProfileName">{name}</h1> {/* ✅ Fix 2: main heading */}
                <p className="profileShortBio">{shortBio}</p>
              </div>
            )}
            <hr className="rule" />
            <FiltersGroup
              employmentTypesList={employmentTypesList}
              salaryRangesList={salaryRangesList}
              onChangeEmploymentType={this.onChangeEmploymentType}
              onChangeSalaryRange={this.onChangeSalaryRange}
            />
          </div>

          <div className="jobs-list-section">
            <div className="search-container">
              <input
                type="search"
                placeholder="Search"
                value={searchInput}
                onChange={this.onSearchChange}
                className="search-input"
              />
              <button
                type="button"
                className="search-button"
                onClick={this.onSearchClick}
                data-testid="searchButton"
              >
                🔍
              </button>
            </div>

            {/* ✅ Jobs list conditions */}
            {jobsApiStatus === 'IN_PROGRESS' && this.renderLoaderView()}

            {jobsApiStatus === 'FAILURE' &&
              this.renderFailureView(this.onRetryJobs)}

            {jobsApiStatus === 'SUCCESS' && (
              <>
                {jobsList.length === 0 ? (
                  this.renderNoJobsView()
                ) : (
                  <ul className="jobs-list">
                    {jobsList.map(job => (
                      <li key={job.id}>
                        <JobCard job={job} />
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs


