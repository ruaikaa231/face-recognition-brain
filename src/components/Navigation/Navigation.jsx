import React from 'react';

// created arrow function that provides the text for
// the sign out feature; it accepts no parameters
const Navigation = () => {
    return (
        <nav style={{display: 'flex', justifyContent: 'flex-end'}}>
            {/* font 3, it'll be a link, dim when clicked, black color, will be underlined, padding of 3, pointer mouse when we hover over it */}
            <p className='f3 link dim black underline pa3 pointer'>Sign Out</p>
        </nav>
    )
}

export default Navigation;