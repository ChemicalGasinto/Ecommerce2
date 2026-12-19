import { createContext, useContext, useCallback, useState } from 'react';
import { customers as initialCustomers } from '../data/adminData';

const CustomersContext = createContext(null);

export function CustomersProvider({ children }) {
  const [customers, setCustomers] = useState(initialCustomers);

  const setStatus = useCallback((id, status) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
  }, []);

  const approveCustomer = useCallback((id) => setStatus(id, 'Active'), [setStatus]);
  const suspendCustomer = useCallback((id) => setStatus(id, 'Suspended'), [setStatus]);
  const deactivateCustomer = useCallback((id) => setStatus(id, 'Inactive'), [setStatus]);
  const reactivateCustomer = useCallback((id) => setStatus(id, 'Active'), [setStatus]);

  const getCustomerById = useCallback((id) => customers.find((c) => c.id === id), [customers]);

  const value = {
    customers,
    getCustomerById,
    approveCustomer,
    suspendCustomer,
    deactivateCustomer,
    reactivateCustomer,
  };

  return <CustomersContext.Provider value={value}>{children}</CustomersContext.Provider>;
}

export function useCustomers() {
  const ctx = useContext(CustomersContext);
  if (!ctx) throw new Error('useCustomers must be used within a CustomersProvider');
  return ctx;
}
