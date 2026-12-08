import React from 'react';
import './FaceRecognition.css'

// created arrow function that provides the text for
// the sign out feature; it accepts no parameters
const FaceRecognition = ({ imageUrl, boxes }) => {
    return (
        <div className='center ma'>
            <div className='absolute mt2'>
                <img id="inputimage" src={imageUrl} width="500px" height="auto" alt="image" />
                { // NEW: Loop through the array of boxes (NEW HuggingFace API)
                    boxes?.map((box, i) => {
                        return (
                            <div 
                                key={i} 
                                className='bounding-box' 
                                style={{top: box.topRow, right: box.rightCol, bottom: box.bottomRow, left: box.leftCol}}>
                            </div>
                        );
                    })
                }
            </div>
        </div>
    );
};

export default FaceRecognition;