// src/components/MeetingCalendar.tsx
import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

interface MeetingEvent {
  id: string;
  title: string;
  start: string;
  end?: string;
  status: "Pending" | "Confirmed" | "Declined";
}

const MeetingCalendar: React.FC = () => {
  const [events, setEvents] = useState<MeetingEvent[]>([]);

  const handleDateSelect = (selectInfo: any) => {
    const title = prompt("Enter meeting title:");
    if (!title) return;

    setEvents([
      ...events,
      {
        id: String(new Date().getTime()),
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        status: "Pending",
      },
    ]);
  };

  const handleEventClick = (clickInfo: any) => {
    const action = prompt(
      `Meeting: ${clickInfo.event.title}\nStatus: ${clickInfo.event.extendedProps.status}\nType "confirm" or "decline"`
    );
    if (!action) return;

    if (action.toLowerCase() === "confirm") {
      clickInfo.event.setExtendedProp("status", "Confirmed");
      clickInfo.event.setProp("backgroundColor", "green");
    } else if (action.toLowerCase() === "decline") {
      clickInfo.event.setExtendedProp("status", "Declined");
      clickInfo.event.setProp("backgroundColor", "red");
    }
  };

  return (
    <div className="p-4 border rounded bg-white">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth", // Only month view
        }}
        initialView="dayGridMonth" // Start with month view
        selectable={true}
        select={handleDateSelect}
        events={events}
        eventClick={handleEventClick}
        height="auto"
      />
    </div>
  );
};

export default MeetingCalendar;