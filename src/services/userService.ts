import { User, Order, CartItem, Review } from '../types';

const mockOrders: Order[] = [
  {
    id: 'ORD-2024-001',
    date: '2024-07-15',
    status: 'Delivered',
    total: 699.98,
    items: [
      {
        id: '1',
        name: 'Acoustic Guitar',
        price: 499.99,
        quantity: 1,
        description: 'Classic dreadnought-style acoustic guitar with a rich, warm tone.',
        longDescription: 'N/A',
        imageUrl: 'https://picsum.photos/seed/guitar/600/600',
        category: 'Instruments',
        rating: 4.8,
        reviewCount: 120,
        dateAdded: '2024-05-20T10:00:00Z',
      },
      {
        id: '2',
        name: 'Studio Headphones',
        price: 199.99,
        quantity: 1,
        description: 'Over-ear professional headphones for mixing and monitoring.',
        longDescription: 'N/A',
        imageUrl: 'https://picsum.photos/seed/headphones/600/600',
        category: 'Audio',
        rating: 4.9,
        reviewCount: 254,
        dateAdded: '2024-06-15T12:00:00Z',
      },
    ],
  },
  {
    id: 'ORD-2024-002',
    date: '2024-06-28',
    status: 'Processing',
    total: 899.00,
    items: [
      {
        id: '3',
        name: 'Synthesizer Keyboard',
        price: 899.00,
        quantity: 1,
        description: 'A versatile 61-key synthesizer with a powerful sound engine.',
        longDescription: 'N/A',
        imageUrl: 'https://picsum.photos/seed/synth/600/600',
        category: 'Instruments',
        rating: 4.7,
        reviewCount: 88,
        dateAdded: '2024-07-01T09:00:00Z',
      },
    ],
  },
  {
    id: 'ORD-2023-115',
    date: '2023-12-20',
    status: 'Cancelled',
    total: 349.50,
    items: [
       {
        id: '4',
        name: 'Condenser Microphone',
        price: 349.50,
        quantity: 1,
        description: 'Large-diaphragm condenser microphone for studio vocals.',
        longDescription: 'N/A',
        imageUrl: 'https://picsum.photos/seed/mic/600/600',
        category: 'Audio',
        rating: 4.8,
        reviewCount: 150,
        dateAdded: '2024-04-10T14:30:00Z',
      },
    ]
  }
];

// All reviews from productService, assuming we can access them here for mocking purposes.
const allReviews: Review[] = [
  { id: 'rev1', productId: '1', author: 'John M.', rating: 5, comment: "Absolutely love this guitar! The sound is rich and full. A joy to play.", date: '2024-07-20' },
  { id: 'rev2', productId: '1', author: 'Sarah K.', rating: 4, comment: "Great value for the price. Holds its tune well and looks beautiful. The action was a bit high for my taste, but that's an easy fix.", date: '2024-07-18' },
  { id: 'rev3', productId: '2', author: 'Mike P.', rating: 5, comment: "Crystal clear sound. I'm hearing details in my mixes I never noticed before. Very comfortable for long sessions.", date: '2024-07-22' },
  { id: 'rev4', productId: '2', author: 'Emily R.', rating: 5, comment: "Incredible headphones. The flat response is perfect for production. Worth every penny.", date: '2024-07-15' },
  { id: 'rev5', productId: '2', author: 'Alex Doe', rating: 4, comment: "Solid build quality and fantastic audio. A bit heavy, but you get used to it.", date: '2024-07-11' },
  { id: 'rev6', productId: '3', author: 'Chris T.', rating: 5, comment: "This synth is a beast! The sound design possibilities are endless. I've been lost in it for hours.", date: '2024-06-30' },
  { id: 'rev7', productId: '4', author: 'Alex Doe', rating: 5, comment: "My vocals have never sounded better. This microphone captures so much detail and warmth. Highly recommend.", date: '2024-06-25' },
  { id: 'rev8', productId: '4', author: 'Ben G.', rating: 4, comment: "Excellent mic for the price. Great for podcasts and streaming as well.", date: '2024-06-19' },
];

// Mock Service Functions
export const getOrders = (): Promise<Order[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockOrders);
    }, 700);
  });
};

export const getReviewsByAuthor = (authorName: string): Promise<Review[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const reviews = allReviews.filter(review => review.author === authorName);
      resolve(reviews);
    }, 600);
  });
};