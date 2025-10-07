import { Tooltip } from "./ToolTip";
import { CalendarPlus } from "lucide-react";

export default function AddToCalendarButtons({ event }) {

      function makeGoogleCalendarUrl({ title, description, location, start, end }) {
        const base = "https://calendar.google.com/calendar/render?action=TEMPLATE";
        const params = new URLSearchParams({
            text: title,
            details: description,
            location,
            dates: `${formatICSDate(start)}/${formatICSDate(end)}`,
        });
        return `${base}&${params.toString()}`;
        }

        // helper to get “YYYYMMDDTHHMMSSZ”
        function formatICSDate(date) {
        return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        }



  const { Name, Description, vicinity,Room, StartDate, EndDate, url } = event;
   console.log(event);
  const start = new Date(StartDate);
  const end   = new Date(EndDate);

  const googleUrl = makeGoogleCalendarUrl({
    title: Name,
    description: Description,
    location: `${vicinity} ${Room}`,
    start,
    end,
  });

  return (
    <div className="space-x-4">
      <Tooltip text="Add to Calendar">
        <a
          href={googleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2  text-white rounded inline-flex items-center justify-center"
        >
          <CalendarPlus className="w-5 h-5" />
        </a>
      </Tooltip>
      {/* you can do the same for Outlook.com via https://outlook.live.com/owa/?path=/calendar/action/compose&… */}
    </div>
  );
}
