import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { RecentlyViewedProvider } from './context/RecentlyViewedContext';
import { CustomerAuthProvider } from './context/CustomerAuthContext';
import { AdminAuthProvider } from './admin/context/AdminAuthContext';
import { CustomersProvider } from './admin/context/CustomersContext';
import { MessagesProvider } from './admin/context/MessagesContext';
import { ToastProvider } from './admin/components/Toast/ToastContext';
import { NotificationsProvider } from './account/context/NotificationsContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <RecentlyViewedProvider>
            <CustomerAuthProvider>
              <NotificationsProvider>
                <AdminAuthProvider>
                  <ToastProvider>
                    <CustomersProvider>
                      <MessagesProvider>
                        <App />
                      </MessagesProvider>
                    </CustomersProvider>
                  </ToastProvider>
                </AdminAuthProvider>
              </NotificationsProvider>
            </CustomerAuthProvider>
          </RecentlyViewedProvider>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  </StrictMode>
);
