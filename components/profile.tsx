"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Calendar, LinkIcon, Edit } from "lucide-react"
import Image from "next/image"

const userPosts = [
  {
    id: 1,
    content: "Just finished an amazing hike in the mountains! The view was absolutely breathtaking.",
    image: "/placeholder.svg?height=300&width=300",
    likes: 124,
    comments: 18,
    timestamp: "2h ago",
  },
  {
    id: 2,
    content: "Working on a new project using React and TypeScript. The developer experience keeps getting better!",
    likes: 89,
    comments: 12,
    timestamp: "1d ago",
  },
  {
    id: 3,
    content: "Coffee and code - the perfect combination for a productive morning!",
    image: "/placeholder.svg?height=300&width=300",
    likes: 156,
    comments: 23,
    timestamp: "3d ago",
  },
]

export function Profile() {
  const [isFollowing, setIsFollowing] = useState(false)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src="/placeholder.svg?height=96&width=96" />
              <AvatarFallback className="text-2xl">AJ</AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-2xl font-bold">Alice Johnson</h1>
                <p className="text-muted-foreground">@alice_j</p>
              </div>

              <p className="text-sm">
                Passionate about technology, nature, and photography. Always exploring new places and sharing my
                adventures! 📸🌍
              </p>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Joined March 2022</span>
                </div>
                <div className="flex items-center space-x-1">
                  <LinkIcon className="h-4 w-4" />
                  <span className="text-primary">alicejohnson.dev</span>
                </div>
              </div>

              <div className="flex items-center space-x-6 text-sm">
                <div>
                  <span className="font-semibold">1,234</span>
                  <span className="text-muted-foreground ml-1">Following</span>
                </div>
                <div>
                  <span className="font-semibold">5,678</span>
                  <span className="text-muted-foreground ml-1">Followers</span>
                </div>
                <div>
                  <span className="font-semibold">342</span>
                  <span className="text-muted-foreground ml-1">Posts</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
              <Button
                variant={isFollowing ? "outline" : "default"}
                size="sm"
                onClick={() => setIsFollowing(!isFollowing)}
              >
                {isFollowing ? "Following" : "Follow"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Profile Content */}
      <Tabs defaultValue="posts" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="posts">Posts</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
          <TabsTrigger value="likes">Likes</TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="space-y-4">
          {userPosts.map((post) => (
            <Card key={post.id}>
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" />
                    <AvatarFallback>AJ</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-sm">Alice Johnson</p>
                    <p className="text-muted-foreground text-xs">{post.timestamp}</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-sm mb-3">{post.content}</p>
                {post.image && (
                  <div className="rounded-lg overflow-hidden">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt="Post image"
                      width={300}
                      height={300}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                )}

                <div className="flex items-center space-x-4 mt-3 text-xs text-muted-foreground">
                  <span>{post.likes} likes</span>
                  <span>{post.comments} comments</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="media" className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square rounded-lg overflow-hidden">
                <Image
                  src={`/placeholder.svg?height=200&width=200`}
                  alt={`Media ${i}`}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                />
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="likes" className="space-y-4">
          <div className="text-center py-8">
            <p className="text-muted-foreground">Liked posts will appear here</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
