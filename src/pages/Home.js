import React, { useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [file, setFile] = useState(null);
  const [photos, setPhotos] = useState([]);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("photo", file);

    const res = await axios.post("http://localhost:5000/api/photos/upload", formData);
    setPhotos([...photos, res.data]);
  };

  return (
    <div className="container mt-5 pt-5">
      <h2>Upload Photo</h2>
      <input type="file" onChange={handleFileChange} className="form-control mb-2" />
      <button onClick={handleUpload} className="btn btn-success mb-4">Upload</button>

      <h2>Gallery</h2>
      <div className="row">
        {photos.map((p, idx) => (
          <div className="col-md-3 mb-3" key={idx}>
            <img src={`http://localhost:5000/${p.filename}`} alt="uploaded" className="img-fluid" />
            <p>Tags: {p.tags.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
