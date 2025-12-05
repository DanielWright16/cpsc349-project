import React, { useState } from 'react';
import PhotoUpload from '../media/PhotoUpload';
import AudioRecorder from '../media/AudioRecorder';

function CreateItemView({ onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    recipient: '',
    photo: null,
    audioBlob: null
  });

  const handleSubmit = () => {
    if (formData.name) {
      onSave(formData);
    }
  };

  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Create New Heirloom</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-xl font-medium text-gray-700 mb-2">
              Item Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              placeholder="e.g., Grandmother's Watch"
            />
          </div>
          
          <div>
            <label className="block text-xl font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
              rows={4}
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              placeholder="Share the story behind this item..."
            />
          </div>
          
          <div>
            <label className="block text-xl font-medium text-gray-700 mb-2">
              Recipient
            </label>
            <input
              type="text"
              value={formData.recipient}
              onChange={(e) => updateField('recipient', e.target.value)}
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              placeholder="Who will receive this?"
            />
          </div>
          
          <PhotoUpload 
            photo={formData.photo}
            onPhotoChange={(photo) => updateField('photo', photo)}
          />
          
          <AudioRecorder 
            audioBlob={formData.audioBlob}
            onAudioChange={(audio) => updateField('audioBlob', audio)}
          />
          
          <div className="flex gap-4 pt-4">
            <button
              onClick={handleSubmit}
              className="flex-1 bg-amber-600 text-white py-4 text-xl font-semibold rounded-lg hover:bg-amber-700 transition-colors"
            >
              Save Heirloom
            </button>
            <button
              onClick={onCancel}
              className="flex-1 bg-gray-200 text-gray-700 py-4 text-xl font-semibold rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateItemView;