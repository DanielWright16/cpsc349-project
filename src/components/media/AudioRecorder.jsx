import React, { useRef, useState } from 'react';
import { Mic, StopCircle, Upload, Trash2 } from 'lucide-react';
import AudioPlayer from './AudioPlayer';

function AudioRecorder({ audioBlob, onAudioChange }) {
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const fileInputRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];

      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        onAudioChange({ blob, url });
        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
    } catch (err) {
      alert('Could not access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setMediaRecorder(null);
      setIsRecording(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onAudioChange({ blob: file, url });
    }
  };

  return (
    <div>
      <label className="block text-xl font-medium text-gray-700 mb-3">
        Audio Story
      </label>
      
      {audioBlob ? (
        <div className="bg-gray-50 p-4 rounded-lg">
          <AudioPlayer audioUrl={audioBlob.url} />
          <button
            type="button"
            onClick={() => onAudioChange(null)}
            className="mt-3 w-full bg-red-600 text-white py-3 text-lg rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"
          >
            <Trash2 size={20} />
            Delete Recording
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {isRecording ? (
            <button
              type="button"
              onClick={stopRecording}
              className="w-full bg-red-600 text-white py-8 text-lg rounded-lg hover:bg-red-700 flex items-center justify-center gap-2 animate-pulse"
            >
              <StopCircle size={24} />
              Stop Recording
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={startRecording}
                className="w-full border-2 border-dashed border-gray-300 rounded-lg py-8 hover:border-amber-500 hover:bg-amber-50 transition-colors flex items-center justify-center gap-2"
              >
                <Mic size={32} className="text-gray-400" />
                <span className="text-lg text-gray-600">Record Audio</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-gray-300 rounded-lg py-8 hover:border-amber-500 hover:bg-amber-50 transition-colors flex items-center justify-center gap-2"
              >
                <Upload size={32} className="text-gray-400" />
                <span className="text-lg text-gray-600">Upload Audio</span>
              </button>
            </>
          )}
        </div>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}

export default AudioRecorder;