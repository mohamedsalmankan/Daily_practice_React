// Write your code here
import {v4 as uuidv4} from 'uuid'
import {format} from 'date-fns'
import {Component} from 'react'
import AppointmentItems from '../AppointmentItem'
import './index.css'

class Appionments extends Component {
  state = {
    title: '',
    date: '',
    appointments: [],
  }

  titleChange = event => {
    this.setState({title: event.target.value})
  }

  datesChange = event => {
    this.setState({date: event.target.value})
  }

  addNewAppointment = event => {
    event.preventDefault()
    const {title, date} = this.state
    const newAppointment = {
      id: uuidv4(),
      date,
      title,
      isStared: false,
    }
    this.setState(prevState => ({
      appointments: [...prevState.appointments, newAppointment],
      title: '',
      date: '',
    }))
  }

  isFavourite = id => {
    this.setState(prevState => ({
      appointments: prevState.appointments.map(eachItem => {
        if (eachItem.id === id) {
          return {
            ...eachItem,
            isStared: !eachItem.isStared,
          }
        }
        return eachItem
      }),
    }))
  }

  Filter = () => {
    this.setState(prevState => ({
      appointments: prevState.appointments.filter(
        eachItem => eachItem.isStared === true,
      ),
    }))
  }

  render() {
    const {title, date, appointments} = this.state
    return (
      <div className="container">
        <div className="card-container">
          <div className="flex">
            <div>
              <form className="formses" onSubmit={this.addNewAppointment}>
                <h1 className="heading">Add Appointment</h1>
                <label className="forms-text" htmlFor="title">
                  Title
                </label>
                <input
                  className="input"
                  value={title}
                  type="text"
                  onChange={this.titleChange}
                  id="title"
                />
                <label className="forms-text" htmlFor="date">
                  DATE
                </label>
                <input
                  className="input"
                  type="date"
                  value={date}
                  onChange={this.datesChange}
                  id="date"
                />
                <button type="submit" className="btn">
                  Add
                </button>
              </form>
            </div>
            <div className="image-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
                className="img"
                alt="appointments"
              />
            </div>
          </div>
          <hr />
          <div className="bottom-container">
            <h1 className="heading">Appointments</h1>
            <button className="button" type="button" onClick={this.Filter}>
              Starred
            </button>
          </div>
          <ul className="cards">
            {appointments.map(eachItem => (
              <AppointmentItems
                key={eachItem.id}
                details={eachItem}
                isFavourite={this.isFavourite}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Appionments
