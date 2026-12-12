import React from 'react';

// created arrow function that provides the text for
// the sign out feature; it accepts no parameters
const Navigation = ({ onRouteChange, isSignedIn }) => {
    if (isSignedIn) {
        return (
            <nav style={{display: 'flex', justifyContent: 'flex-end'}}>
                {/* font 3, it'll be a link, dim when clicked, black color, will be underlined, padding of 3, pointer mouse when we hover over it */}
                <p onClick={() => onRouteChange('signout')} className='f3 link dim black underline pa3 pointer'>Sign Out</p>
            </nav>
        );
    } else {
        return (
            <nav style={{display: 'flex', justifyContent: 'flex-end'}}>
                {/* font 3, it'll be a link, dim when clicked, black color, will be underlined, padding of 3, pointer mouse when we hover over it */}
                <p onClick={() => onRouteChange('signin')} className='f3 link dim black underline pa3 pointer'>Sign In</p>
                <p onClick={() => onRouteChange('register')} className='f3 link dim black underline pa3 pointer'>Register</p>
            </nav>
        );
    }
}

export default Navigation;