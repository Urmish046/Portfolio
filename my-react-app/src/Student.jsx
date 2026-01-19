//props are used to pass data from parent to child, ensures that the passed value is of corrcect type
//Format: PropTyes.number
//Default props: in case of no value is passed the default value will be used

 import PropTypes from 'prop-types'

function Student(props){
    return(
        <div>
            <p> Name: {props.name}</p>
            <p> Age: {props.age}</p>
            <p> Student: {props.isStudent ? "Yes" : "No"}</p>
        </div>
    )
    }

    Student.propTypes = {
        name: PropTypes.string,
        age: PropTypes.number,
        isStudent: PropTypes.bool
    }

    Student.defaultProps = {
        name: "Harry Doe",
        age: 0,
        isStudent: true

    }
    export default Student  