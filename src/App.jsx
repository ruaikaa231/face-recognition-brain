import React,  { Component } from 'react';
import ParticlesBg from 'particles-bg'
import Navigation from './components/Navigation/Navigation';
import FaceRecognition from './components/FaceRecognition/FaceRecognition';
import Logo from './components/Logo/Logo';
import Signin from './components/Signin/Signin';
import Register from './components/Register/Register';
import ImageLinkForm from './components/ImageLinkForm/ImageLinkForm';
import Rank from './components/Rank/Rank';
import './App.css';
// 
import { pipeline, env } from '@huggingface/transformers';
env.allowLocalModels = false;
// 
class App extends Component {
  // creating a state
  constructor() {
    // so we can use the 'this' keyword
    super()
    this.state = {
      // user input
      input: '',
      imageUrl: '',
      boxes: [],
      route: 'signin',
      isSignedIn: false,
      user: {
        id: '',
        name: '',
        email: '',
        entries: 0,
        joined: ''
      }
    }
  }

  loadUser = (data) =>
    this.setState({user: {
      id: data.id,
      name: data.name,
      email: data.email,
      entries: data.entries,
      joined: data.joined
    }})

  // Convert HuggingFace API data to mimic Clarifai API data
  createClarifaiBoundingBox = (pixelBox, imageWidth, imageHeight) => {
    return {
      left_col: pixelBox.xmin / imageWidth,
      top_row: pixelBox.ymin / imageHeight,
      right_col: pixelBox.xmax / imageWidth,
      bottom_row: pixelBox.ymax / imageHeight
    };
  }

  calculateFaceLocation = (data) => {
    // Get ALL items labeled "person" instead of just the first one
    const personItems = data.filter(item => item.label === "person");
    
    // With new HuggingFace API we need display width as well as original image width
    const image = document.getElementById('inputimage');
    const originalWidth = Number(image.naturalWidth);
    const originalHeight = Number(image.naturalHeight);
    const width = Number(image.width);
    const height = Number(image.height);

    // Loop through every person found and calculate their box
    const boundingBoxes = personItems.map(person => {
      const clarifaiFace = this.createClarifaiBoundingBox(person.box, originalWidth, originalHeight);
      return {
        leftCol: clarifaiFace.left_col * width,
        topRow: clarifaiFace.top_row * height,
        rightCol: width - (clarifaiFace.right_col * width),
        bottomRow: height - (clarifaiFace.bottom_row * height)
      };
    });

    return boundingBoxes;
  }



  onInputChange = (event) => {
    // to get the event value, include .target.value
    this.setState({input: event.target.value});
  }

  displayFaceBox = (boxes) => {
    this.setState({boxes: boxes});
  }

  onButtonSubmit = () => {
    // console.log('clock it')
    this.setState({imageUrl: this.state.input});
    const sendImageToHuggingFaceWithFetch = async (imageUrl) => {
      // const response = await fetch(imageUrl);
      // const imageBlob = await response.blob();
      // const contentType = response.headers.get("content-type");

      // const apiResponse = await fetch("https://router.huggingface.co/hf-inference/models/facebook/detr-resnet-50",
      //   {
      //     method: "POST",
      //     headers: {
      //       Authorization: `Bearer ${""}`,
      //       "Content-Type": contentType,
      //     },
      //     body: imageBlob,
      //   },
      // );
      if (!this.detector) {
      this.detector = await pipeline('object-detection', 'Xenova/detr-resnet-50');
      }

      const result = await this.detector(imageUrl);
      // console.log(result);
      if (result) {
        fetch('http://localhost:3000/image', {
            method: 'put',
            headers: {'Content-type': 'application/json'},
            body: JSON.stringify({
                id: this.state.user.id
            })
        })
          .then(response => response.json())
          .then(count => {
            this.setState(Object.assign(this.state.user, { entries: count }))
          })
      }
      this.displayFaceBox(this.calculateFaceLocation(result));

      // const result = await apiResponse.json();
      // console.log(result) // try to experiment and see what the image detects!
      // this.displayFaceBox(this.calculateFaceLocation(result))
    }; 
    sendImageToHuggingFaceWithFetch(this.state.input)
  }
  
  onRouteChange = (route) => {
    if (route === 'signout') {
      this.setState({isSignedIn: false})
    } else if (route === 'home') {
      this.setState({isSignedIn: true})
    }
    this.setState({route: route});
  }

  render() {
    // destructuring so that we don't have to write this.state
    const { isSignedIn, imageUrl, route, boxes } = this.state;
    return (
      <div className="App">
        <ParticlesBg type="square" bg={true} />       
        {/* 4 Components */}
          <Navigation isSignedIn={isSignedIn} onRouteChange={this.onRouteChange} />
        {/* in order to include if statements, we need the brackets to make it JS */}
        {route === 'home'
            ? <div>
                <Logo />
                <Rank name={this.state.user.name} entries={this.state.user.entries}  />
                {/* we need to say this.onInputChange since oIC is a function
                that is apart of the App.jsx file */}
                <ImageLinkForm 
                  onInputChange={this.onInputChange}
                  onButtonSubmit={this.onButtonSubmit} />
                <FaceRecognition imageUrl={imageUrl} boxes={boxes}/>
              </div>
            
            // need to wrap it because we're returning many things
            : (
                route === 'signin'
                ? <Signin 
                    loadUser={this.loadUser}
                    onRouteChange={this.onRouteChange} />
                : <Register 
                    onRouteChange={this.onRouteChange}
                    loadUser={this.loadUser} />
            )
        }
      </div>

    )
  }
}
export default App
