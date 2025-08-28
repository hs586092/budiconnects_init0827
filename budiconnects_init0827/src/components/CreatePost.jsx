import {
    Image,
    MapPin,
    Smile,
    Video
} from 'lucide-react'
import React, { useState } from 'react'

function CreatePost({ onPost }) {
  const [postContent, setPostContent] = useState('')
  const [showOptions, setShowOptions] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (postContent.trim()) {
      onPost(postContent)
      setPostContent('')
    }
  }

  return (
    <div className="fb-card p-4 mb-6">
      <form onSubmit={handleSubmit}>
        <div className="flex items-start space-x-3">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
            alt="Your profile"
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1">
            <textarea
              placeholder="What's on your mind about Buddhism and mindfulness?"
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              className="w-full p-3 border border-fb-border rounded-fb-lg resize-none focus:outline-none focus:border-fb-orange focus:ring-1 focus:ring-fb-orange"
              rows="3"
            />

            {/* Post Options */}
            <div className="mt-3 pt-3 border-t border-fb-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    type="button"
                    className="flex items-center space-x-2 px-3 py-2 rounded-fb text-fb-text-secondary hover:bg-fb-gray-100 transition-colors"
                  >
                    <Image className="h-5 w-5 text-fb-green" />
                    <span className="text-fb-sm">Photo</span>
                  </button>
                  <button
                    type="button"
                    className="flex items-center space-x-2 px-3 py-2 rounded-fb text-fb-text-secondary hover:bg-fb-gray-100 transition-colors"
                  >
                    <Video className="h-5 w-5 text-fb-orange" />
                    <span className="text-fb-sm">Video</span>
                  </button>
                  <button
                    type="button"
                    className="flex items-center space-x-2 px-3 py-2 rounded-fb text-fb-text-secondary hover:bg-fb-gray-100 transition-colors"
                  >
                    <Smile className="h-5 w-5 text-fb-orange" />
                    <span className="text-fb-sm">Feeling</span>
                  </button>
                  <button
                    type="button"
                    className="flex items-center space-x-2 px-3 py-2 rounded-fb text-fb-text-secondary hover:bg-fb-gray-100 transition-colors"
                  >
                    <MapPin className="h-5 w-5 text-fb-orange" />
                    <span className="text-fb-sm">Check in</span>
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={!postContent.trim()}
                  className="px-6 py-2 bg-fb-orange text-white rounded-fb font-medium hover:bg-fb-link-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default CreatePost
