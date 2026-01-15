import React from 'react'
import SeeImage from '../image/seeimage.jpg'

/*
  ImageDemoImport.jsx

  This component demonstrates the recommended way
  to display images in modern React applications (Vite).

  Key Points:
  - Images are imported as ES modules.
  - This method is best for images inside the src folder.
  - Fully supported by Vite and modern bundlers.
  - Preferred approach in real-world React projects.

  Folder structure example:
  src/
    └── image/
        └── seeimage.jpg
*/

const ImageDemoImport = () => {
  return (
    <div>
      <img
        src={SeeImage}
        alt="see image!"
        height={200}
        width={200}
      />
    </div>
  )
}

export default ImageDemoImport