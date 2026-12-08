import React,  { Component } from 'react';
import ParticlesBg from 'particles-bg'
import Navigation from './components/Navigation/Navigation';
import FaceRecognition from './components/FaceRecognition/FaceRecognition';
import Logo from './components/Logo/Logo';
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
    }
  }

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
      console.log(result);
      this.displayFaceBox(this.calculateFaceLocation(result));

      // const result = await apiResponse.json();
      // console.log(result) // try to experiment and see what the image detects!
      // this.displayFaceBox(this.calculateFaceLocation(result))
    }; 
    sendImageToHuggingFaceWithFetch(this.state.input)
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
          onButtonSubmit={this.onButtonSubmit} />
        <FaceRecognition imageUrl={this.state.imageUrl} boxes={this.state.boxes}/>
      </div>

    )
  }
}
export default App
