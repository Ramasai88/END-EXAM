import React, { useCallback, useState } from "react";
import BookEventButton from "./BookEventButton";

export default function EventPortal() {
  const [count, setCount] = useState(0);

  console.log("Parent Rendered");

  const handleBookEvent = useCallback(() => {
    console.log("Event Booked Successfully!");
  }, []);

  return (
    <div>
      <h2>Event Booking Portal</h2>
      <button onClick={() => setCount(count + 1)}>Re-render Parent</button>
      <BookEventButton onBook={handleBookEvent} />
    </div>
  );
}
