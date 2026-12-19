import { createContext, useContext, useCallback, useState } from 'react';
import { initialNotifications } from '../data/customerData';

const NotificationsContext = createContext(null);
let idCounter = 1000;

export function NotificationsProvider({ children }) {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAsRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  // Lets other parts of the app (e.g. the admin "Send Message" tool) deliver
  // a new notification into this customer's feed, the same way a real
  // backend push would land one.
  const pushNotification = useCallback(({ type = 'admin_message', title, message }) => {
    const notification = {
      id: `CNOTE-${++idCounter}`,
      type,
      title,
      message,
      time: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => [notification, ...prev]);
    return notification;
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationsContext.Provider value={{ notifications, unreadCount, markAsRead, markAllAsRead, pushNotification }}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error('useNotifications must be used within a NotificationsProvider');
  return ctx;
}
