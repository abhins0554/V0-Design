"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal } from "lucide-react"
import Image from "next/image"

const posts = [
  {
    id: 1,
    user: { name: "Alice Johnson", username: "alice_j", avatar: "/placeholder.svg?height=40&width=40" },
    content:
      "Just finished an amazing hike in the mountains! The view was absolutely breathtaking. Nature never fails to inspire me. 🏔️✨",
    image: "/placeholder.svg?height=400&width=600",
    likes: 124,
    comments: 18,
    shares: 7,
    timestamp: "2h ago",
  },
  {
    id: 2,
    user: { name: "David Chen", username: "david_dev", avatar: "/placeholder.svg?height=40&width=40" },
    content: "Working on a new project using React and TypeScript. The developer experience keeps getting better! 💻🚀",
    likes: 89,
    comments: 12,
    shares: 5,
    timestamp: "4h ago",
  },
  {
    id: 3,
    user: { name: "Sarah Wilson", username: "sarah_w", avatar: "/placeholder.svg?height=40&width=40" },
    content: "Coffee and code - the perfect combination for a productive morning! ☕️👩‍💻",
    image: "/placeholder.svg?height=300&width=400",
    likes: 156,
    comments: 23,
    shares: 9,
    timestamp: "6h ago",
  },
]

export function Feed() {
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set())
  const [savedPosts, setSavedPosts] = useState<Set<number>>(new Set())

  const toggleLike = (postId: number) => {
    setLikedPosts((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(postId)) {
        newSet.delete(postId)
      } else {
        newSet.add(postId)
      }
      return newSet
    })
  }

  const toggleSave = (postId: number) => {
    setSavedPosts((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(postId)) {
        newSet.delete(postId)
      } else {
        newSet.add(postId)
      }
      return newSet
    })
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Create Post Quick Access */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <Avatar>
              <AvatarImage src="/placeholder.svg?height=40&width=40" />
              <AvatarFallback>You</AvatarFallback>
            </Avatar>
            <Input
              placeholder="What's on your mind?"
              className="flex-1 cursor-pointer"
              readOnly
              onClick={() => (window.location.href = "/create")}
            />
          </div>
        </CardContent>
      </Card>

      {/* Posts Feed */}
      <ScrollArea className="space-y-6">
        {posts.map((post) => (
          <Card key={post.id} className="mb-6">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src={post.user.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {post.user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-sm">{post.user.name}</p>
                    <p className="text-muted-foreground text-xs">
                      @{post.user.username} • {post.timestamp}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="pb-3">
              <p className="text-sm mb-3">{post.content}</p>
              {post.image && (
                <div className="rounded-lg overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt="Post image"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}
            </CardContent>

            <CardFooter className="pt-0">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleLike(post.id)}
                    className="flex items-center space-x-1"
                  >
                    <Heart className={`h-4 w-4 ${likedPosts.has(post.id) ? "fill-red-500 text-red-500" : ""}`} />
                    <span className="text-xs">{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                  </Button>

                  <Button variant="ghost" size="sm" className="flex items-center space-x-1">
                    <MessageCircle className="h-4 w-4" />
                    <span className="text-xs">{post.comments}</span>
                  </Button>

                  <Button variant="ghost" size="sm" className="flex items-center space-x-1">
                    <Share className="h-4 w-4" />
                    <span className="text-xs">{post.shares}</span>
                  </Button>
                </div>

                <Button variant="ghost" size="sm" onClick={() => toggleSave(post.id)}>
                  <Bookmark className={`h-4 w-4 ${savedPosts.has(post.id) ? "fill-current" : ""}`} />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </ScrollArea>
    </div>
  )
}
