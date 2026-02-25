import './index.css'

const FiltersGroup = ({
  employmentTypesList,
  salaryRangesList,
  onChangeEmploymentType,
  onChangeSalaryRange,
}) => {
  const handleEmploymentChange = event => {
    onChangeEmploymentType(event.target.value)
  }

  const handleSalaryChange = event => {
    onChangeSalaryRange(event.target.value)
  }

  return (
    <div className="filters-container">
      <h1 className="filter-heading">Type of Employment</h1>
      <ul className="filters-list">
        {employmentTypesList.map(each => (
          <li key={each.employmentTypeId} className="checkbox-item">
            <input
              type="checkbox"
              id={each.employmentTypeId}
              value={each.employmentTypeId}
              onChange={handleEmploymentChange}
            />
            <label htmlFor={each.employmentTypeId}>{each.label}</label>
          </li>
        ))}
      </ul>

      <h1 className="filter-heading">Salary Range</h1>
      <ul className="filters-list">
        {salaryRangesList.map(each => (
          <li key={each.salaryRangeId} className="radio-item">
            <input
              type="radio"
              id={each.salaryRangeId}
              name="salary"
              value={each.salaryRangeId}
              onChange={handleSalaryChange}
            />
            <label htmlFor={each.salaryRangeId}>{each.label}</label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FiltersGroup
