import {
    BookOpen,
    Calendar,
    MapPin,
    MoreHorizontal,
    Search,
    Video
} from 'lucide-react'
import React from 'react'

function RightSidebar() {
  const contacts = [
    { name: 'Dharma Master Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face', online: true },
    { name: 'Zen Practitioner Sarah', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face', online: true },
    { name: 'Buddhist Community Center', avatar: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=40&h=40&fit=crop&crop=face', online: false },
    { name: 'Mindfulness Group', avatar: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=40&h=40&fit=crop&crop=face', online: true },
    { name: 'Meditation Teacher Mike', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face', online: false }
  ]

  const groups = [
    { name: 'Zen Meditation Group', members: '2.4k', avatar: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=40&h=40&fit=crop' },
    { name: 'Dharma Study Circle', members: '1.8k', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop' },
    { name: 'Mindfulness Practitioners', members: '3.2k', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop' }
  ]

  const events = [
    { name: 'Weekly Meditation Session', date: 'Sunday, 10:00 AM', attendees: '45 attending', avatar: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=40&h=40&fit=crop' },
    { name: 'Dharma Talk: The Four Noble Truths', date: 'Wednesday, 7:00 PM', attendees: '23 attending', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop' }
  ]

  return (
    <aside className="w-80 p-4 space-y-6">
      {/* Contacts */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-fb-text-secondary font-semibold text-fb-sm">Contacts</h3>
          <div className="flex space-x-2">
            <button className="p-1 rounded-full hover:bg-fb-gray-100 transition-colors">
              <Video className="h-4 w-4 text-fb-text-secondary" />
            </button>
            <button className="p-1 rounded-full hover:bg-fb-gray-100 transition-colors">
              <Search className="h-4 w-4 text-fb-text-secondary" />
            </button>
            <button className="p-1 rounded-full hover:bg-fb-gray-100 transition-colors">
              <MoreHorizontal className="h-4 w-4 text-fb-text-secondary" />
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {contacts.map((contact, index) => (
            <button
              key={index}
              className="w-full flex items-center space-x-3 p-2 rounded-fb hover:bg-fb-gray-100 transition-colors"
            >
              <div className="relative">
                <img
                  src={contact.avatar}
                  alt={contact.name}
                  className="w-8 h-8 rounded-full"
                />
                {contact.online && (
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-fb-green border-2 border-white rounded-full"></div>
                )}
              </div>
              <span className="font-medium text-fb-text text-left">{contact.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Groups */}
      <div className="space-y-3">
        <h3 className="text-fb-text-secondary font-semibold text-fb-sm">Groups</h3>
        <div className="space-y-2">
          {groups.map((group, index) => (
            <button
              key={index}
              className="w-full flex items-center space-x-3 p-2 rounded-fb hover:bg-fb-gray-100 transition-colors"
            >
              <img
                src={group.avatar}
                alt={group.name}
                className="w-8 h-8 rounded-fb"
              />
              <div className="flex-1 text-left">
                <div className="font-medium text-fb-text">{group.name}</div>
                <div className="text-fb-text-secondary text-fb-xs">{group.members} members</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Events */}
      <div className="space-y-3">
        <h3 className="text-fb-text-secondary font-semibold text-fb-sm">Events</h3>
        <div className="space-y-2">
          {events.map((event, index) => (
            <button
              key={index}
              className="w-full flex items-center space-x-3 p-2 rounded-fb hover:bg-fb-gray-100 transition-colors"
            >
              <img
                src={event.avatar}
                alt={event.name}
                className="w-8 h-8 rounded-fb"
              />
              <div className="flex-1 text-left">
                <div className="font-medium text-fb-text">{event.name}</div>
                <div className="text-fb-text-secondary text-fb-xs">{event.date}</div>
                <div className="text-fb-text-secondary text-fb-xs">{event.attendees}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h3 className="text-fb-text-secondary font-semibold text-fb-sm">Quick Actions</h3>
        <div className="space-y-2">
          <button className="w-full flex items-center space-x-3 p-3 rounded-fb bg-fb-gray-50 hover:bg-fb-gray-100 transition-colors">
            <Calendar className="h-5 w-5 text-fb-orange" />
            <span className="font-medium text-fb-text">Create Event</span>
          </button>
          <button className="w-full flex items-center space-x-3 p-3 rounded-fb bg-fb-gray-50 hover:bg-fb-gray-100 transition-colors">
            <BookOpen className="h-5 w-5 text-fb-orange" />
            <span className="font-medium text-fb-text">Start Study Group</span>
          </button>
          <button className="w-full flex items-center space-x-3 p-3 rounded-fb bg-fb-gray-50 hover:bg-fb-gray-100 transition-colors">
            <MapPin className="h-5 w-5 text-fb-orange" />
            <span className="font-medium text-fb-text">Find Temple</span>
          </button>
        </div>
      </div>
    </aside>
  )
}

export default RightSidebar
