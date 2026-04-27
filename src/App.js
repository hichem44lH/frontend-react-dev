import React, { Component } from 'react';

class App extends Component {
  constructor(props) {
    super(props);
    // Initialize state with person info and show boolean
    this.state = {
      person: {
        fullName: 'andrew Late AKA bottom G',
        bio: 'A passionate React developer.',
        imgSrc: 'https://media.tenor.com/iR49RZj2ZKEAAAAe/andrew-tate-shock.png',
        profession: 'Frontend Developer'
      },
      show: false,
      secondsSinceMount: 0
    };
    this.intervalId = null; // Will hold the interval ID
  }

  componentDidMount() {
    // Start interval to update time since component mounted
    this.intervalId = setInterval(() => {
      this.setState(prevState => ({
        secondsSinceMount: prevState.secondsSinceMount + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Clear the interval when component unmounts
    clearInterval(this.intervalId);
  }

  toggleShow = () => {
    this.setState(prevState => ({ show: !prevState.show }));
  };

  render() {
    const { person, show, secondsSinceMount } = this.state;

    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        {/* Button to toggle profile display */}
        <button onClick={this.toggleShow}>
          {show ? 'Hide Profile' : 'Show Profile'}
        </button>

        {/* Show person profile if show is true */}
        {show && (
          <div style={{ marginTop: '20px' }}>
            <img src={person.imgSrc} alt="Person" style={{ width: '150px', borderRadius: '50%' }} />
            <h2>{person.fullName}</h2>
            <h4>{person.profession}</h4>
            <p>{person.bio}</p>
          </div>
        )}

        {/* Display time since component mounted */}
        <div style={{ marginTop: '20px' }}>
          <p>Time since mounted: {secondsSinceMount} seconds</p>
        </div>
      </div>
    );
  }
}

export default App;