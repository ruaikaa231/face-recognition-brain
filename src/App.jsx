import React,  { Component } from 'react';
import ParticlesBg from 'particles-bg'
import Navigation from './components/Navigation/Navigation';
import Logo from './components/Logo/Logo';
import ImageLinkForm from './components/ImageLinkForm/ImageLinkForm';
import Rank from './components/Rank/Rank';
import './App.css'

class App extends Component {
  // creating a state
  constructor() {
    // so we can use the 'this' keyword
    super()
    this.state = {
      // user input
      input: '',
    }
  }

  onInputChange = (event) => {
    // to get the event value, include .target.value
    console.log(event.target.value);
  }

  onButtonSumbit = () => {
    console.log('click')
  }

  render() {
    return (
      <div className="App">
        <ParticlesBg type="square" bg={true} />       
        {/* 4 Components */}
        <Navigation />
        <Logo />
        <Rank />
        {/* we need to say this.onInputChange since oIC is a function
        that is apart of the App.jsx file */}
        <ImageLinkForm 
          onInputChange={this.onInputChange}
          onButtonSumbit={this.onButtonSumbit} />
        {/* <FaceRecognition /> */}
      </div>

    )
  }
}
export default App
