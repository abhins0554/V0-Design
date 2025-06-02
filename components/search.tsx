"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { SearchIcon, Hash, TrendingUp } from "lucide-react"

const searchResults = {
  users: [
    {
      id: 1,
      name: "Alice Johnson",
      username: "alice_j",
      avatar: "/placeholder.svg?height=40&width=40",
      followers: "5.6K",
      verified: true,
    },
    {
      id: 2,
      name: "David Chen",
      username: "david_dev",
      avatar: "/placeholder.svg?height=40&width=40",
      followers: "2.3K",
      verified: false,
    },
    {
      id: 3,
      name: "Sarah Wilson",
      username: "sarah_w",
      avatar: "/placeholder.svg?height=40&width=40",
      followers: "8.1K",
      verified: true,
    },
  ],
  posts: [
    {
      id: 1,
      user: "Alice Johnson",
      username: "alice_j",
      content: "Just finished an amazing hike in the mountains! The view was absolutely breathtaking.",
      likes: 124,
    },
    {
      id: 2,
      user: "David Chen",
      username: "david_dev",
      content: "Working on a new project using React and TypeScript.",
      likes: 89,
    },
  ],
  hashtags: [
    { tag: "photography", posts: "1.2M", trending: true },
    { tag: "travel", posts: "890K", trending: true },
    { tag: "coding", posts: "567K", trending: false },
    { tag: "nature", posts: "2.1M", trending: true },
    { tag: "coffee", posts: "445K", trending: false },
  ],
}

const trendingTopics = [
  { topic: "React 19", posts: "45.2K" },
  { topic: "AI Development", posts: "32.1K" },
  { topic: "Climate Change", posts: "28.7K" },
  { topic: "Space Exploration", posts: "19.3K" },
]

export function Search() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Search Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search for users, posts, or hashtags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Trending Section */}
      {!searchQuery && (
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Trending Now</h2>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {trendingTopics.map((topic, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 cursor-pointer"
                >
                  <div>
                    <p className="font-medium">{topic.topic}</p>
                    <p className="text-sm text-muted-foreground">{topic.posts} posts</p>
                  </div>
                  <Badge variant="secondary">Trending</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search Results */}
      {searchQuery && (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="posts">Posts</TabsTrigger>
            <TabsTrigger value="hashtags">Hashtags</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {/* Users Section */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold">Users</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                {searchResults.users.slice(0, 2).map((user) => (
                  <div key={user.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar>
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
                          <p className="font-medium text-sm">{user.name}</p>
                          {user.verified && (
                            <Badge variant="secondary" className="text-xs">
                              ✓
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          @{user.username} • {user.followers} followers
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Follow
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Posts Section */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold">Posts</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                {searchResults.posts.map((post) => (
                  <div key={post.id} className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs">
                          {post.user
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{post.user}</span>
                      <span className="text-xs text-muted-foreground">@{post.username}</span>
                    </div>
                    <p className="text-sm">{post.content}</p>
                    <p className="text-xs text-muted-foreground">{post.likes} likes</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            {searchResults.users.map((user) => (
              <Card key={user.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar>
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
                          <p className="font-medium">{user.name}</p>
                          {user.verified && <Badge variant="secondary">✓</Badge>}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          @{user.username} • {user.followers} followers
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Follow
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="posts" className="space-y-4">
            {searchResults.posts.map((post) => (
              <Card key={post.id}>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {post.user
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{post.user}</p>
                        <p className="text-xs text-muted-foreground">@{post.username}</p>
                      </div>
                    </div>
                    <p className="text-sm">{post.content}</p>
                    <p className="text-xs text-muted-foreground">{post.likes} likes</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="hashtags" className="space-y-4">
            {searchResults.hashtags.map((hashtag, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                        <Hash className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">#{hashtag.tag}</p>
                        <p className="text-sm text-muted-foreground">{hashtag.posts} posts</p>
                      </div>
                    </div>
                    {hashtag.trending && <Badge>Trending</Badge>}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
