import React from 'react'

/*
  ImageDemoPublic.jsx

  This component demonstrates how to display an image
  from the public directory in a Vite-based React app.

  Important Notes:
  - Vite does NOT support require() for images.
  - When using the public folder, the image path must start with "/".
  - No import is required for images inside the public directory.

  Folder structure example:
  public/
    └── image/
        └── seeimage.jpg
*/

const ImageDemoPublic = () => {
  return (
    <div>
      <img
        src="/image/seeimage.jpg"
        alt="see image!"
        height={200}
        width={200}
      />
    </div>
  )
}

export default ImageDemoPublic