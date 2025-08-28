import React, { useState } from 'react'
import CreatePost from './components/CreatePost'
import Feed from './components/Feed'
import Header from './components/Header'
import RightSidebar from './components/RightSidebar'
import Sidebar from './components/Sidebar'

function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: {
        name: 'Dharma Master Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
        verified: true
      },
      content: 'Today I meditated for 2 hours in the morning. The peace and clarity I found was incredible. Remember, meditation is not about stopping thoughts, but about becoming aware of them. 🙏',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      likes: 128,
      comments: 24,
      shares: 8,
      timestamp: '2 hours ago',
      isLiked: false
    },
    {
      id: 2,
      author: {
        name: 'Buddhist Community Center',
        avatar: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=40&h=40&fit=crop&crop=face',
        verified: true
      },
      content: 'Join us this Sunday for our weekly meditation session. We\'ll be practicing loving-kindness meditation (Metta) together. All levels welcome! 🧘‍♀️✨',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop',
      likes: 89,
      comments: 15,
      shares: 12,
      timestamp: '5 hours ago',
      isLiked: true
    },
    {
      id: 3,
      author: {
        name: 'Zen Practitioner Sarah',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
        verified: false
      },
      content: 'Just finished reading "The Heart of the Buddha\'s Teaching" by Thich Nhat Hanh. Such profound wisdom about the Four Noble Truths and the Eightfold Path. Highly recommend! 📚',
      image: null,
      likes: 67,
      comments: 8,
      shares: 3,
      timestamp: '1 day ago',
      isLiked: false
    }
  ])

  const addPost = (newPost) => {
    const post = {
      id: posts.length + 1,
      author: {
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        verified: false
      },
      content: newPost,
      image: null,
      likes: 0,
      comments: 0,
      shares: 0,
      timestamp: 'Just now',
      isLiked: false
    }
    setPosts([post, ...posts])
  }

  const toggleLike = (postId) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, likes: post.isLiked ? post.likes - 1 : post.likes + 1, isLiked: !post.isLiked }
        : post
    ))
  }

  return (
    <div className="min-h-screen bg-fb-gray-50">
      <Header />
      <div className="flex pt-16">
        <Sidebar />
        <main className="flex-1 max-w-2xl mx-auto px-4 py-6">
          <CreatePost onPost={addPost} />
          <Feed posts={posts} onLike={toggleLike} />
        </main>
        <RightSidebar />
      </div>
    </div>
  )
}

export default App
