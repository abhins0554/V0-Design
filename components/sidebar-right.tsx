"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TrendingUp, Hash, Bell, Calendar, MapPin, Users } from "lucide-react"

const trendingTopics = [
  { topic: "React 19", posts: "45.2K", change: "+12%" },
  { topic: "AI Development", posts: "32.1K", change: "+8%" },
  { topic: "Climate Change", posts: "28.7K", change: "+15%" },
  { topic: "Space Exploration", posts: "19.3K", change: "+5%" },
  { topic: "Web3", posts: "16.8K", change: "+22%" },
]

const recentNotifications = [
  {
    id: 1,
    type: "like",
    user: "Alice Johnson",
    action: "liked your post",
    time: "2m ago",
    avatar: "/placeholder.svg?height=24&width=24",
  },
  {
    id: 2,
    type: "follow",
    user: "David Chen",
    action: "started following you",
    time: "5m ago",
    avatar: "/placeholder.svg?height=24&width=24",
  },
  {
    id: 3,
    type: "comment",
    user: "Sarah Wilson",
    action: "commented on your post",
    time: "10m ago",
    avatar: "/placeholder.svg?height=24&width=24",
  },
]

const upcomingEvents = [
  {
    id: 1,
    title: "Tech Conference 2024",
    date: "Dec 15",
    location: "San Francisco",
    attendees: "2.3K",
  },
  {
    id: 2,
    title: "React Meetup",
    date: "Dec 20",
    location: "Online",
    attendees: "890",
  },
]

export function SidebarRight() {
  return (
    <div className="space-y-6">
      {/* Trending Topics */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center space-x-2">
            <TrendingUp className="h-4 w-4" />
            <span>Trending</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {trendingTopics.map((trend, index) => (
            <div key={index} className="space-y-1 cursor-pointer hover:bg-muted/50 p-2 rounded-md -m-2">
              <div className="flex items-center justify-between">
                <p className="font-medium text-sm">{trend.topic}</p>
                <Badge variant="secondary" className="text-xs">
                  {trend.change}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{trend.posts} posts</p>
            </div>
          ))}
          <Button variant="ghost" size="sm" className="w-full text-xs">
            Show more
          </Button>
        </CardContent>
      </Card>

      {/* Recent Notifications */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center space-x-2">
            <Bell className="h-4 w-4" />
            <span>Recent Activity</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentNotifications.map((notification) => (
            <div key={notification.id} className="flex items-start space-x-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={notification.avatar || "/placeholder.svg"} />
                <AvatarFallback className="text-xs">
                  {notification.user
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-xs">
                  <span className="font-medium">{notification.user}</span>{" "}
                  <span className="text-muted-foreground">{notification.action}</span>
                </p>
                <p className="text-xs text-muted-foreground">{notification.time}</p>
              </div>
            </div>
          ))}
          <Button variant="ghost" size="sm" className="w-full text-xs">
            View all notifications
          </Button>
        </CardContent>
      </Card>

      {/* Upcoming Events */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>Upcoming Events</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="space-y-2 p-2 rounded-md border hover:bg-muted/50 cursor-pointer">
              <div>
                <p className="font-medium text-sm">{event.title}</p>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>{event.date}</span>
                  <MapPin className="h-3 w-3" />
                  <span>{event.location}</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{event.attendees} attending</p>
            </div>
          ))}
          <Button variant="ghost" size="sm" className="w-full text-xs">
            Discover events
          </Button>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="outline" size="sm" className="w-full justify-start text-xs">
            <Hash className="h-3 w-3 mr-2" />
            Explore hashtags
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start text-xs">
            <Users className="h-3 w-3 mr-2" />
            Find friends
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start text-xs">
            <TrendingUp className="h-3 w-3 mr-2" />
            Analytics
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
