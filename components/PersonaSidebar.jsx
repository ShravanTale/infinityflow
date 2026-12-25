import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function PersonaSidebar({ personas = [] }) {
  return (
    <Card className="border-border/80 bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold">Active AI Cast</CardTitle>
      </CardHeader>

      <CardContent className="space-y-2">
        {personas.map((persona) => {
          const initials = persona.name.slice(0, 2).toUpperCase();

          return (
            <button
              key={persona.id}
              type="button"
              className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-secondary/60"
            >
              <Avatar className="h-9 w-9 border border-border">
                <AvatarImage src={persona.avatar_url} alt={persona.name} />
                <AvatarFallback className="text-xs font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{persona.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {persona.handle}
                </p>
              </div>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
}
