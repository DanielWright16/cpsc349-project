import React, { useState } from 'react';
import { Camera, Edit2, Trash2, Save, X } from 'lucide-react';
import PhotoUpload from '../media/PhotoUpload';
import AudioRecorder from '../media/AudioRecorder';
import AudioPlayer from '../media/AudioPlayer';

function ItemDetailView({ item, onBack, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(item);

  const handleSave = () => {
    onUpdate(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(item);
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 text-lg text-amber-700 hover:text-amber-900 flex items-center gap-2"
      >
        ← Back to Inventory
      </button>
      
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-amber-600 to-orange-600 px-8 py-6 text-white">
          {isEditing ? (
            <input
              type="text"
              value={editData.name}
              onChange={(e) => setEditData({ ...editData, name: e.target.value })}
              className="w-full bg-white/20 text-white text-3xl font-bold px-4 py-2 rounded-lg placeholder-white/70"
            />
          ) : (
            <h2 className="text-3xl font-bold">{item.name}</h2>
          )}
        </div>
        
        <div className="p-8 space-y-6">
          {isEditing ? (
            <PhotoUpload 
              photo={editData.photo}
              onPhotoChange={(photo) => setEditData({ ...editData, photo })}
            />
          ) : item.photo ? (
            <img src={item.photo} alt={item.name} className="w-full rounded-lg shadow-md" />
          ) : (
            <div className="bg-gray-100 aspect-video rounded-lg flex items-center justify-center">
              <Camera size={64} className="text-gray-400" />
            </div>
          )}
          
          {isEditing ? (
            <AudioRecorder 
              audioBlob={editData.audioBlob}
              onAudioChange={(audio) => setEditData({ ...editData, audioBlob: audio })}
            />
          ) : item.audioBlob && (
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Audio Story</h3>
              <AudioPlayer audioUrl={item.audioBlob.url} />
            </div>
          )}
          
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Description</h3>
            {isEditing ? (
              <textarea
                value={editData.description}
                onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                rows={6}
                className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            ) : (
              <p className="text-lg text-gray-700 whitespace-pre-wrap">
                {item.description || 'No description provided.'}
              </p>
            )}
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Recipient</h3>
            {isEditing ? (
              <input
                type="text"
                value={editData.recipient}
                onChange={(e) => setEditData({ ...editData, recipient: e.target.value })}
                className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            ) : (
              <p className="text-lg text-gray-700">
                {item.recipient || 'No recipient specified.'}
              </p>
            )}
          </div>
          
          <div className="flex gap-4 pt-6 border-t-2 border-gray-200">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className="flex-1 bg-amber-600 text-white py-3 text-lg rounded-lg hover:bg-amber-700 flex items-center justify-center gap-2"
                >
                  <Save size={20} />
                  Save Changes
                </button>
                <button
                  onClick={handleCancel}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 text-lg rounded-lg hover:bg-gray-300 flex items-center justify-center gap-2"
                >
                  <X size={20} />
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex-1 bg-amber-600 text-white py-3 text-lg rounded-lg hover:bg-amber-700 flex items-center justify-center gap-2"
                >
                  <Edit2 size={20} />
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this heirloom?')) {
                      onDelete(item.id);
                    }
                  }}
                  className="flex-1 bg-red-600 text-white py-3 text-lg rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"
                >
                  <Trash2 size={20} />
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetailView;