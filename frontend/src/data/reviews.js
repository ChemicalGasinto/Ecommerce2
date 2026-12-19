// Filled from the backend at startup (see main.jsx)
export const reviews = [];

export function hydrate(d = {}) {
  reviews.splice(0, reviews.length, ...(d.reviews ?? []));
}
