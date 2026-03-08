import { useState, useEffect } from "react";
import eventService from "../services/eventService";

export const useEvent = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEvents = async () => {
    try {
      const data = await eventService.getEvents();
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  const createEvent = async (eventData) => {
    setLoading(true);
    try {
      const newEvent = await eventService.createEvent(eventData);
      setEvents((prevEvents) => [...prevEvents, newEvent]);
      return { success: true, event: newEvent };
    } catch (error) {
      console.error("Error creating event:", error);
      setError(error);
      return { success: false, event: null };
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return { events, loading, error, createEvent };
};
