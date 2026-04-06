import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { OrderEvent } from "@/lib/types";

export function OrderTimeline({ events }: { events: OrderEvent[] }) {
  // Sort events newest first for timeline flow
  const sortedEvents = [...events].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  if (events.length === 0) {
    return <div className="text-sm text-center text-muted-foreground p-4">No activity yet.</div>;
  }

  return (
    <div className="flex flex-col space-y-4 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
      {sortedEvents.map((event, index) => {
        // Humanize time roughly for mock
        const date = new Date(event.createdAt);
        const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const dateStr = date.toLocaleDateString([], { month: 'short', day: 'numeric' });
        
        return (
          <div key={event.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Timeline Dot/Avatar */}
            <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-white bg-slate-100 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 absolute left-0 md:left-1/2 -ml-4 md:ml-0">
              <Avatar className="w-full h-full">
                <AvatarImage src={event.user.avatar} alt={event.user.name} />
                <AvatarFallback className="text-[10px]">{event.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </div>
            
            {/* Event Content */}
            <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] pb-4 ml-10 md:ml-0">
              <div className={`flex flex-col ${index % 2 === 0 ? "md:items-end md:text-right" : "md:items-start md:text-left"}`}>
                <div className="text-sm font-medium text-foreground">{event.message}</div>
                <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                  <span className="font-medium text-slate-500">{event.user.name}</span>
                  <span>•</span>
                  <span>{dateStr}, {timeStr}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
