"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { ImageIcon, Video, Smile, MapPin, X, Upload } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function CreatePost() {
  const [content, setContent] = useState("")
  const [attachments, setAttachments] = useState<string[]>([])
  const [isPosting, setIsPosting] = useState(false)

  const maxLength = 280
  const progress = (content.length / maxLength) * 100

  const handlePost = async () => {
    setIsPosting(true)
    // Simulate posting
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsPosting(false)
    setContent("")
    setAttachments([])
    // Redirect to feed or show success message
  }

  const addAttachment = (type: string) => {
    // Simulate adding attachment
    setAttachments((prev) => [...prev, `${type}-${Date.now()}`])
  }

  const removeAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>Create New Post</span>
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* User Info */}
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarImage src="/placeholder.svg?height=40&width=40" />
              <AvatarFallback>You</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-sm">Your Name</p>
              <p className="text-xs text-muted-foreground">@your_username</p>
            </div>
          </div>

          {/* Content Input */}
          <div className="space-y-2">
            <Textarea
              placeholder="What's happening?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[120px] resize-none border-0 text-lg placeholder:text-muted-foreground focus-visible:ring-0"
              maxLength={maxLength}
            />

            {/* Character Count */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Progress value={progress} className="w-8 h-2" />
                <span
                  className={`text-xs ${content.length > maxLength * 0.8 ? "text-destructive" : "text-muted-foreground"}`}
                >
                  {maxLength - content.length}
                </span>
              </div>
            </div>
          </div>

          {/* Attachments */}
          {attachments.length > 0 && (
            <div className="space-y-2">
              <Label>Attachments</Label>
              <div className="grid grid-cols-2 gap-2">
                {attachments.map((attachment, index) => (
                  <div key={index} className="relative">
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <span className="text-sm text-muted-foreground">{attachment}</span>
                    </div>
                    <Button
                      variant="destructive"
                      size="icon"
                      className="absolute -top-2 -right-2 h-6 w-6"
                      onClick={() => removeAttachment(index)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Media Upload */}
          <Card className="border-dashed">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Upload media</p>
                  <p className="text-xs text-muted-foreground">Drag and drop or click to browse</p>
                </div>
                <Input type="file" multiple accept="image/*,video/*" className="hidden" id="media-upload" />
                <Label htmlFor="media-upload">
                  <Button variant="outline" size="sm" asChild>
                    <span>Choose Files</span>
                  </Button>
                </Label>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" onClick={() => addAttachment("image")}>
                <ImageIcon className="h-4 w-4 mr-2" />
                Photo
              </Button>

              <Button variant="ghost" size="sm" onClick={() => addAttachment("video")}>
                <Video className="h-4 w-4 mr-2" />
                Video
              </Button>

              <Button variant="ghost" size="sm">
                <Smile className="h-4 w-4 mr-2" />
                Emoji
              </Button>

              <Button variant="ghost" size="sm">
                <MapPin className="h-4 w-4 mr-2" />
                Location
              </Button>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                Save Draft
              </Button>
              <Button
                onClick={handlePost}
                disabled={!content.trim() || content.length > maxLength || isPosting}
                size="sm"
              >
                {isPosting ? "Posting..." : "Post"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Post Preview */}
      {content && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg?height=32&width=32" />
                  <AvatarFallback>You</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-sm">Your Name</p>
                  <p className="text-xs text-muted-foreground">@your_username • now</p>
                </div>
              </div>
              <p className="text-sm">{content}</p>
              {attachments.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {attachments.map((attachment, index) => (
                    <div key={index} className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">{attachment}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
