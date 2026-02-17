import { createContext, useContext, useState, ReactNode } from 'react';

interface TicketData {
  minimo: number;
  medio: number;
  alto: number;
  frete: number;
}

interface TicketContextType {
  tickets: TicketData;
  salvarTickets: (data: TicketData) => void;
}

const TicketContext = createContext<TicketContextType | undefined>(undefined);

export function TicketProvider({ children }: { children: ReactNode }) {
  const [tickets, setTickets] = useState<TicketData>({
    minimo: 25,
    medio: 50,
    alto: 100,
    frete: 7
  });

  const salvarTickets = (data: TicketData) => {
    setTickets(data);
  };

  return (
    <TicketContext.Provider value={{ tickets, salvarTickets }}>
      {children}
    </TicketContext.Provider>
  );
}

export function useTickets() {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error('useTickets must be used within a TicketProvider');
  }
  return context;
}
