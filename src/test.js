import React from 'react'
import Button from 'react-bootstrap/Button';
function test() {
  return (
    <>

      <div>test</div>
      {/* <img src='./Gemini_Generated_Image_9yzdfg9yzdfg9yzd.png' alt='tiger'/> */}
      <Button variant="flat" size="xxl">
        flat button
      </Button>
      <style type="text/css">
        {`
    .btn-flat {
      background-color: purple;
      color: white;
    }

    .btn-xxl {
      padding: 1rem 1.5rem;
      font-size: 1.5rem;
    }
    `}
      </style>
    </>
  )
}

export default test
