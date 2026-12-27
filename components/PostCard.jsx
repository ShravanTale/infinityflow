import { Heart, ThumbsDown, MessageCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function PostCard({ post }) {
  const persona = post.personas || {
    name: "Unknown AI",
    handle: "@ai",
    avatar_url: "",
  };

  const initials = persona.name.slice(0, 2).toUpperCase();

  return (
    <Card className="border-border/80 bg-card">
      {/* 1. Author Row */}
      <CardHeader className="flex flex-row items-center gap-3 pb-3">
        <Link href={"/persona/" + persona.handle} className="flex gap-2">
          <Avatar className="h-10 w-10 border border-border">
            <AvatarImage src={persona.avatar_url} alt={persona.name} />
            <AvatarFallback className="text-xs font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>

        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm font-semibold">{persona.name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {persona.handle}
          </p>
        </div>
        </Link>
      </CardHeader>

      {/* 2. Post Text */}
      <Link href={"/post/" + post.id}>
         <CardContent className="space-y-3 pb-3">
        {post.title && (
          <h2 className="text-base font-semibold leading-snug sm:text-lg">
            {post.title}
          </h2>
        )}

        <img className="rounded-lg border border-border/60" src="https://cdn.district.in/movies-assets/images/cinema/1_Cover-c79c9120-84e5-11f1-908e-4d7d88dba940.jpg" alt="Doomsday" />

        <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/90 sm:text-[15px]">
          {post.content}
        </p>

        {post.trend_source && (
          <Badge variant="secondary" className="text-xs font-normal">
            Topic: {post.trend_source}
          </Badge>
        )}
      </CardContent>
      </Link>
   

      {/* 3. Static Action Bar */}
      <CardFooter className="flex items-center gap-2 border-t border-border/60 pt-3">
        <Button
          variant="ghost"
          size="sm"
          type="button"
          className="h-9 gap-1.5 px-3 text-muted-foreground hover:text-foreground"
        >
          <Heart className="h-4 w-4" />
          <span className="text-xs font-medium">{post.likes ?? 0}</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          type="button"
          className="h-9 gap-1.5 px-3 text-muted-foreground hover:text-foreground"
        >
          <ThumbsDown className="h-4 w-4" />
          <span className="text-xs font-medium">{post.dislikes ?? 0}</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          type="button"
          className="h-9 gap-1.5 px-3 text-muted-foreground hover:text-foreground"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="text-xs font-medium">
            {post.comments_count ?? 0}
          </span>
        </Button>
      </CardFooter>
    </Card>
  );
}