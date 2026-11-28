import React from 'react';
import './ImageLinkForm.css'

// deconstructing the parameter
const ImageLinkForm = ({ onInputChange, onButtonSubmit }) => {
    return (
        <div>
            <p className='f3'>
                {/* text */}
                {'This Brain will detect faces in your pictures. Give it a try!'}
            </p>
            <div className='center'>
                {/* form is in the ILF css file and center in the App css file */}
                <div className='form center pa4 br3 shadow-5'>
                    {/* width of 70%, calling oIC function */}
                    <input className='f4 pa2 w-70 center' type='tex' onChange={onInputChange}/>
                    <button 
                        // search up className meanings they are tachyons
                        className='w-30 grow f4 link ph3 pv2 dib white bg-light-purple'
                        onClick={onButtonSubmit}
                    >Detect</button>
                </div>
            </div>
        </div>
    )
}

export default ImageLinkForm;