"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Calendar, Bookmark } from "lucide-react"

const quickStats = [
  { label: "Posts", value: "342", icon: Calendar },
  { label: "Followers", value: "5.6K", icon: Users },
  { label: "Following", value: "1.2K", icon: Users },
  { label: "Saved", value: "89", icon: Bookmark },
]

const suggestedUsers = [
  {
    id: 1,
    name: "Emma Davis",
    username: "emma_d",
    avatar: "/placeholder.svg?height=32&width=32",
    followers: "2.3K",
    verified: true,
  },
  {
    id: 2,
    name: "Michael Chen",
    username: "mike_c",
    avatar: "/placeholder.svg?height=32&width=32",
    followers: "1.8K",
    verified: false,
  },
  {
    id: 3,
    name: "Sofia Rodriguez",
    username: "sofia_r",
    avatar: "/placeholder.svg?height=32&width=32",
    followers: "3.1K",
    verified: true,
  },
]

export function SidebarLeft() {
  return (
    <div className="space-y-6">
      {/* User Profile Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src="/placeholder.svg?height=48&width=48" />
              <AvatarFallback>You</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-semibold text-sm">Your Name</p>
              <p className="text-xs text-muted-foreground">@your_username</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Your Stats</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{stat.label}</span>
                </div>
                <span className="font-semibold text-sm">{stat.value}</span>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Suggested Users */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>Who to Follow</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {suggestedUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} />
                  <AvatarFallback>
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center space-x-1">
                    <p className="font-medium text-xs">{user.name}</p>
                    {user.verified && (
                      <Badge variant="secondary" className="text-xs px-1 py-0">
                        ✓
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">@{user.username}</p>
                </div>
              </div>
              <Button size="sm" variant="outline" className="text-xs h-7">
                Follow
              </Button>
            </div>
          ))}
          <Button variant="ghost" size="sm" className="w-full text-xs">
            Show more
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
