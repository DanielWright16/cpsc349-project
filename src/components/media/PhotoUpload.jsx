import React, { useRef, useState } from 'react';
import { Camera, Upload, Trash2 } from 'lucide-react';

function PhotoUpload({ photo, onPhotoChange }) {
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [stream, setStream] = useState(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onPhotoChange(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      setIsCapturing(true);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      alert('Could not access camera. Please check permissions.');
    }
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
      const photoData = canvas.toDataURL('image/jpeg');
      onPhotoChange(photoData);
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setIsCapturing(false);
    }
  };

  return (
    <div>
      <label className="block text-xl font-medium text-gray-700 mb-3">
        Photo
      </label>
      
      {photo ? (
        <div className="relative">
          <img src={photo} alt="Heirloom" className="w-full rounded-lg" />
          <button
            type="button"
            onClick={() => onPhotoChange(null)}
            className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-lg hover:bg-red-700"
          >
            <Trash2 size={20} />
          </button>
        </div>
      ) : isCapturing ? (
        <div>
          <video ref={videoRef} autoPlay className="w-full rounded-lg mb-3" />
          <div className="flex gap-3">
            <button
              type="button"
              onClick={capturePhoto}
              className="flex-1 bg-amber-600 text-white py-3 text-lg rounded-lg hover:bg-amber-700 flex items-center justify-center gap-2"
            >
              <Camera size={20} />
              Capture Photo
            </button>
            <button
              type="button"
              onClick={stopCamera}
              className="bg-gray-300 text-gray-700 px-6 py-3 text-lg rounded-lg hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 border-2 border-dashed border-gray-300 rounded-lg py-8 hover:border-amber-500 hover:bg-amber-50 transition-colors flex flex-col items-center gap-2"
          >
            <Upload size={32} className="text-gray-400" />
            <span className="text-lg text-gray-600">Upload Photo</span>
          </button>
          <button
            type="button"
            onClick={startCamera}
            className="flex-1 border-2 border-dashed border-gray-300 rounded-lg py-8 hover:border-amber-500 hover:bg-amber-50 transition-colors flex flex-col items-center gap-2"
          >
            <Camera size={32} className="text-gray-400" />
            <span className="text-lg text-gray-600">Take Photo</span>
          </button>
        </div>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}

export default PhotoUpload;