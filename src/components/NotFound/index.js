import {Component} from 'react'
import ThemeContext from '../../context/ThemeContext'
import './index.css'

class NotFound extends Component {
  render() {
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const activeClassName = isDarkTheme ? 'dark' : 'light'
          return (
            <div className="app-container">
            
              <div className={`body-container ${activeClassName}`}>
                <img
                  alt="not found"
                  className="not-found-image"
                  src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
                />
                <h1 className="not-found-title">Lost Your Way?</h1>
                <p className="not-found-para">
                  We cannot seem to find the page you are looking for
                </p>
              </div>
            </div>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default NotFound
