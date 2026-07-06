import { useRef } from "react";
import "./ImageUploader.css";

function ImageUploader({
  images,
  setImages,
}) {
  const fileInputRef = useRef(null);

  const handleFiles = (files) => {
    if (!files || files.length === 0) return;

    const validFiles = Array.from(files).filter((file) =>
      file.type.startsWith("image/")
    );

    const newImages = validFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2),
    }));

    setImages((prev) => [...prev, ...newImages]);
  };

  const handleChange = (e) => {
    handleFiles(e.target.files);
  };

  const removeImage = (index) => {
    const updated = [...images];

    URL.revokeObjectURL(updated[index].preview);

    updated.splice(index, 1);

    setImages(updated);
  };

  const openFilePicker = () => {
    fileInputRef.current.click();
  };

  const handleDrop = (e) => {
    e.preventDefault();

    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="image-upload-container">

      <label className="upload-label">
        Car Images
      </label>

      <div
        className="upload-box"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >

        <div className="upload-icon">
          📷
        </div>

        <h3>
          Upload Car Images
        </h3>

        <p>
          Drag & Drop images here
        </p>

        <p>or</p>

        <button
          type="button"
          className="choose-btn"
          onClick={openFilePicker}
        >
          Choose Files
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={handleChange}
        />

      </div>

      {images.length > 0 && (

        <>

          <div className="image-count">
            {images.length} Image(s) Selected
          </div>

          <div className="preview-grid">

            {images.map((image, index) => (

              <div
                className="preview-card"
                key={index}
              >

                <img
                  src={image.preview}
                  alt=""
                />

                <div className="preview-info">

                  <p>{image.name}</p>

                  <small>{image.size} MB</small>

                </div>

                <button
                  type="button"
                  className="remove-image-btn"
                  onClick={() => removeImage(index)}
                >
                  ✕
                </button>

              </div>

            ))}

          </div>

        </>

      )}

    </div>
  );
}

export default ImageUploader;