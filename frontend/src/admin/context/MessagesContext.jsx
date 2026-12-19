import { createContext, useContext, useCallback, useState } from 'react';

const MessagesContext = createContext(null);
let idCounter = 1;

const SEED_MESSAGES = [
  {
    id: 'MSG-1',
    direction: 'outbound',
    recipientLabel: 'All Customers',
    channels: ['website', 'email'],
    subject: 'Fall collection is here',
    body: 'New outdoor and living room pieces just landed — take a look before they sell out.',
    sentAt: '2026-08-10T09:00:00',
  },
];

export function MessagesProvider({ children }) {
  const [messages, setMessages] = useState(SEED_MESSAGES);

  // Admin -> customer(s), via whichever channels the admin picked.
  const logMessage = useCallback(({ recipientLabel, channels, subject, body }) => {
    const entry = {
      id: `MSG-${++idCounter}`,
      direction: 'outbound',
      recipientLabel,
      channels,
      subject,
      body,
      sentAt: new Date().toISOString(),
    };
    setMessages((prev) => [entry, ...prev]);
    return entry;
  }, []);

  // Customer -> admin. Customers can only reach the store by email, so the
  // channel is always fixed to email — there's no channel picker on their side.
  const sendCustomerMessage = useCallback(({ fromName, fromEmail, subject, body }) => {
    const entry = {
      id: `MSG-${++idCounter}`,
      direction: 'inbound',
      channels: ['email'],
      fromName,
      fromEmail,
      subject,
      body,
      sentAt: new Date().toISOString(),
    };
    setMessages((prev) => [entry, ...prev]);
    return entry;
  }, []);

  return (
    <MessagesContext.Provider value={{ messages, logMessage, sendCustomerMessage }}>
      {children}
    </MessagesContext.Provider>
  );
}

export function useMessages() {
  const ctx = useContext(MessagesContext);
  if (!ctx) throw new Error('useMessages must be used within a MessagesProvider');
  return ctx;
}
