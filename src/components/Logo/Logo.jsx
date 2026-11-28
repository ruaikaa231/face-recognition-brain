import React from 'react';
// this tilt import was from the npm website
import Tilt from 'react-parallax-tilt';
import './Logo.css'
import brain from './brain.png'

// created arrow function that provides the text for
// the sign out feature; it accepts no parameters
const Logo = () => {
    return (
        <div className='ma4 mt0'>
            <Tilt className='Tilt br2 shadow-2' options={{ max: 70 }} style={{ height: 200, width: 200 }}>
                {/* tilt inner basically makes the brain pop out to
                give the image a 3D effect */}
                <div className="Tilt-inner pa3"> 
                    {/* the padding was included to center the logo in the parent div */}
                    <img style={{ paddingTop: '8px', paddingLeft: '8px', height: '150px', width: '150px' }} alt='logo' src={brain} />
                </div>
            </Tilt>
        </div>
    )
}

export default Logo;