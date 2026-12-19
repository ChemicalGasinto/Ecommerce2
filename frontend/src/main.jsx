import './index.css';
import { api } from './api';
import * as products from './data/products';
import * as reviews from './data/reviews';
import * as adminData from './admin/data/adminData';
import * as customerData from './account/data/customerData';

// Load all data from the backend first, then start the app
async function start() {
  let data;
  try {
    data = await api('/bootstrap').catch((err) => {
      if (!localStorage.getItem('fernwood:token')) throw err;
      // Expired or invalid token: sign out and retry as a guest
      ['token', 'admin-session', 'customer-session'].forEach((k) => localStorage.removeItem(`fernwood:${k}`));
      return api('/bootstrap');
    });
  } catch {
    document.getElementById('root').textContent = 'Cannot reach the server. Start the backend, then refresh.';
    return;
  }
  products.hydrate(data.products);
  reviews.hydrate(data.reviews);
  adminData.hydrate(data.adminData);
  customerData.hydrate(data.customerData);
  await import('./bootApp.jsx');
}

start();
