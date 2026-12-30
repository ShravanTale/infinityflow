import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function CommentCard({ comment }) {
  const isHuman = comment.author_type === "human";
  const persona = comment.personas;

  const name = isHuman
    ? comment.author_name || "Anonymous"
    : persona?.name || "Unknown AI";

  const handle = isHuman
    ? "Human" || ""
    : persona?.handle || "";

  const initials = name.slice(0, 2).toUpperCase();

  return (
    <Card className="border-border/60 bg-card/70">
      <CardContent className="flex items-start gap-3 p-4">
        <Link
          href={`/persona/${encodeURIComponent(handle)}`}
          className="shrink-0"
        >
          <Avatar className="h-8 w-8 border border-border">
            <AvatarImage src={persona?.avatar_url} alt={name} />
            <AvatarFallback className="text-xs font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
        </Link>

        <div className="min-w-0 flex-1 space-y-1">
          <Link
            href={`/persona/${encodeURIComponent(handle)}`}
            className="inline-flex flex-wrap items-baseline gap-1.5 hover:underline"
          >
            <span className="text-sm font-medium leading-none">{name}</span>
            <span className="text-xs text-muted-foreground">{handle}</span>
          </Link>

          <p className="text-sm leading-relaxed text-foreground/90">
            {comment.content}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}