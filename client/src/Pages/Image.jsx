import React from 'react';
import ImageUploading from 'react-images-uploading';

export default function App() {
  const [image, setImage] = React.useState();
  const maxNumber = 1;

  const onChange = (imageSingle) => {
    // data for submit
    console.log(imageSingle);
    setImage(imageSingle);
  };

  return (
    <div className="App">
      <ImageUploading
        // multiple
        value={image}
        onChange={onChange}
        maxNumber={maxNumber}
        dataURLKey="data_url"
      >
        {({
          imageSingle,
          onImageUpload,
          onImageRemoveAll,
          onImageUpdate,
          onImageRemove,
          isDragging,
          dragProps,
        }) => (
          // write your building UI
          <div className="upload__image-wrapper">
            <button
              style={isDragging ? { color: 'red' } : undefined}
              onClick={onImageUpload}
              {...dragProps}
            >
              Click or Drop here
            </button>
            &nbsp;
            <button onClick={onImageRemoveAll}>Remove all images</button>
            {/* {imageSingle.map((image, index) => ( */}
              <div key={index} className="image-item">
                <img src={image['data_url']} alt="" width="100" />
                <div className="image-item__btn-wrapper">
                  <button onClick={() => onImageUpdate(index)}>Update</button>
                  <button onClick={() => onImageRemove(index)}>Remove</button>
                </div>
              </div>
            {/* ))} */}
          </div>
        )}
      </ImageUploading>
    </div>
  );
}