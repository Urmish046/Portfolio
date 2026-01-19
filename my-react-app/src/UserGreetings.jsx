import PropTypes from 'prop-types'  
import React from 'react'

export default function UserGreetings(props) {

    const welComeMessage = <h2 className="Welcome-message"> Welcome{props.username}</h2>
    const loginPrompt = <h2 className="login-message"> Please log in to continue</h2>

  return (
    <div>
        {props.isLoggedIn ? welComeMessage : loginPrompt}
    </div>
  )
}

UserGreetings.prototypes = {
    username: PropTypes.string,
    isLoggedIn: PropTypes.bool
}

UserGreetings.defaultProps = {
    username: "Guest",
    isLoggedIn: false
}