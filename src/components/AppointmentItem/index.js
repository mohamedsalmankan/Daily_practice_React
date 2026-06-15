// Write your code here
import './index.css'
import {format} from 'date-fns'

const AppointmentItems = props => {
  const {details, isFavourite} = props
  const {appointments, title, date, isStared, id} = details
  const formattedDate = format(new Date(date), 'dd MMMM yyyy, EEEE')
  console.log(date, isStared)
  const favourite = () => {
    isFavourite(id)
  }
  return (
    <li className="AppointmentItems-container">
      <div className="flexex">
<p className="card-heading">{title}</p>        <button
          type="button"
          data-testid="star"
          className="star-button"
          onClick={favourite}
        >
          <img
            src={
              isStared
                ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'
            }
            className="img-card"
            alt="star"
          />
        </button>
      </div>
<p className="para">Date: {formattedDate}</p>    </li>
  )
}

export default AppointmentItems
