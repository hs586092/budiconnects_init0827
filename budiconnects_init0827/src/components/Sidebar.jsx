import {
    BookOpen,
    Calendar,
    Heart,
    HelpCircle,
    Home,
    Image,
    MapPin,
    MessageCircle,
    Settings,
    Users,
    Video
} from 'lucide-react'
import React from 'react'

function Sidebar() {
  const menuItems = [
    { icon: Home, label: 'Home', active: true },
    { icon: Users, label: 'Friends', active: false },
    { icon: BookOpen, label: 'Dharma Study Groups', active: false },
    { icon: Heart, label: 'Meditation Sessions', active: false },
    { icon: Calendar, label: 'Events', active: false },
    { icon: MapPin, label: 'Temples Near You', active: false },
    { icon: Video, label: 'Live Streams', active: false },
    { icon: Image, label: 'Photos', active: false },
    { icon: MessageCircle, label: 'Messages', active: false },
    { icon: Settings, label: 'Settings', active: false },
    { icon: HelpCircle, label: 'Help & Support', active: false }
  ]

  const shortcuts = [
    { name: 'Zen Meditation Center', avatar: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=40&h=40&fit=crop' },
    { name: 'Buddhist Book Club', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop' },
    { name: 'Mindfulness Group', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop' },
    { name: 'Dharma Talks', avatar: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=40&h=40&fit=crop' }
  ]

  return (
    <aside className="w-80 p-4 space-y-6">
      {/* Main Menu */}
      <div className="space-y-1">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-fb text-left transition-colors ${
              item.active
                ? 'bg-fb-orange bg-opacity-10 text-fb-orange'
                : 'text-fb-text hover:bg-fb-gray-100'
            }`}
          >
            <item.icon className={`h-5 w-5 ${item.active ? 'text-fb-orange' : 'text-fb-text-secondary'}`} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Shortcuts */}
      <div className="space-y-3">
        <h3 className="text-fb-text-secondary font-semibold text-fb-sm px-3">Your Shortcuts</h3>
        {shortcuts.map((shortcut, index) => (
          <button
            key={index}
            className="w-full flex items-center space-x-3 px-3 py-2 rounded-fb text-left hover:bg-fb-gray-100 transition-colors"
          >
            <img
              src={shortcut.avatar}
              alt={shortcut.name}
              className="w-8 h-8 rounded-full"
            />
            <span className="font-medium text-fb-text">{shortcut.name}</span>
          </button>
        ))}
      </div>

      {/* Footer Links */}
      <div className="pt-4 border-t border-fb-border">
        <div className="text-fb-text-secondary text-fb-xs px-3 space-y-2">
          <div className="flex flex-wrap gap-2">
            <span className="hover:underline cursor-pointer">Privacy</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">Terms</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">Advertising</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">Ad Choices</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="hover:underline cursor-pointer">Cookies</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">More</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">BUDICONNECT © 2024</span>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
