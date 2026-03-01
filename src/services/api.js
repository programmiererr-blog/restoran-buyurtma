import { menuItems, specialOffers, reviews } from '../data/menuData';

function fakeFetch(data, delay = 500) {
  return new Promise(resolve => setTimeout(() => resolve({ json: () => Promise.resolve(data) }), delay));
}

export function getMenu() {
  // simulate network call
  return fakeFetch(menuItems).then(res => res.json());
}

export function getOffers() {
  return fakeFetch(specialOffers).then(res => res.json());
}

export function getReviews() {
  return fakeFetch(reviews).then(res => res.json());
}

export function postOrder(order) {
  // in real app, send to server
  console.log('Order submitted', order);
  return fakeFetch({ success: true, orderId: Date.now() }, 1000).then(res => res.json());
}
