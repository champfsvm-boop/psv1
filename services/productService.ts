
import { Product, Review } from '../types';

const products: Product[] = [
  {
    id: '1',
    name: 'Acoustic Guitar',
    price: 499.99,
    description: 'Classic dreadnought-style acoustic guitar with a rich, warm tone.',
    longDescription: 'Crafted with a solid spruce top and mahogany back and sides, this guitar is perfect for both beginners and seasoned players. Its classic design and quality construction ensure a beautiful sound that will only improve with age.',
    imageUrl: 'https://picsum.photos/seed/guitar/600/600',
    category: 'Instruments',
    rating: 4.8,
    reviewCount: 120,
    tag_type: 'hot',
    tag_str: 'Hot',
    dateAdded: '2024-05-20T10:00:00Z',
  },
  {
    id: '2',
    name: 'Studio Headphones',
    price: 199.99,
    description: 'Over-ear professional headphones for mixing and monitoring.',
    longDescription: 'Experience unparalleled audio fidelity with these studio-grade headphones. Featuring a flat frequency response and comfortable design for long sessions, they are the top choice for audio engineers and music lovers alike.',
    imageUrl: 'https://picsum.photos/seed/headphones/600/600',
    category: 'Audio',
    rating: 4.9,
    reviewCount: 254,
    tag_type: 'sale',
    tag_str: 'Sale',
    dateAdded: '2024-06-15T12:00:00Z',
  },
  {
    id: '3',
    name: 'Synthesizer Keyboard',
    price: 899.00,
    description: 'A versatile 61-key synthesizer with a powerful sound engine.',
    longDescription: 'Unlock your creative potential with this feature-packed synthesizer. From vintage analog tones to modern digital textures, its intuitive interface and deep sound design capabilities make it a powerhouse for any studio or stage setup.',
    imageUrl: 'https://picsum.photos/seed/synth/600/600',
    category: 'Instruments',
    rating: 4.7,
    reviewCount: 88,
    tag_type: 'new',
    tag_str: 'New',
    dateAdded: '2024-07-01T09:00:00Z',
  },
  {
    id: '4',
    name: 'Condenser Microphone',
    price: 349.50,
    description: 'Large-diaphragm condenser microphone for studio vocals.',
    longDescription: 'Capture every nuance of your performance with this professional condenser microphone. Its cardioid polar pattern provides excellent sound isolation, making it ideal for recording vocals, acoustic instruments, and podcasts with pristine clarity.',
    imageUrl: 'https://picsum.photos/seed/mic/600/600',
    category: 'Audio',
    rating: 4.8,
    reviewCount: 150,
    dateAdded: '2024-04-10T14:30:00Z',
  },
   {
    id: '5',
    name: 'Electric Bass Guitar',
    price: 649.00,
    description: 'A 4-string electric bass with a classic, punchy sound.',
    longDescription: 'Lay down the perfect groove with this iconic electric bass. Featuring a comfortable maple neck, alder body, and versatile pickups, it delivers the foundational tones that have driven countless genres of music for decades.',
    imageUrl: 'https://picsum.photos/seed/bass/600/600',
    category: 'Instruments',
    rating: 4.6,
    reviewCount: 95,
    dateAdded: '2024-03-25T11:00:00Z',
  },
  {
    id: '6',
    name: 'Bookshelf Speakers',
    price: 450.00,
    description: 'Pair of high-fidelity bookshelf speakers for immersive listening.',
    longDescription: 'Elevate your home audio experience with these premium bookshelf speakers. Engineered for clarity and depth, they deliver a wide soundstage and accurate audio reproduction, making your favorite music and movies sound better than ever.',
    imageUrl: 'https://picsum.photos/seed/speakers/600/600',
    category: 'Audio',
    rating: 4.9,
    reviewCount: 180,
    dateAdded: '2024-07-18T16:00:00Z',
  },
];

const reviews: Review[] = [
  // Reviews for Acoustic Guitar (id: 1)
  { id: 'rev1', productId: '1', author: 'John M.', rating: 5, comment: "Absolutely love this guitar! The sound is rich and full. A joy to play.", date: '2024-07-20' },
  { id: 'rev2', productId: '1', author: 'Sarah K.', rating: 4, comment: "Great value for the price. Holds its tune well and looks beautiful. The action was a bit high for my taste, but that's an easy fix.", date: '2024-07-18' },

  // Reviews for Studio Headphones (id: 2)
  { id: 'rev3', productId: '2', author: 'Mike P.', rating: 5, comment: "Crystal clear sound. I'm hearing details in my mixes I never noticed before. Very comfortable for long sessions.", date: '2024-07-22' },
  { id: 'rev4', productId: '2', author: 'Emily R.', rating: 5, comment: "Incredible headphones. The flat response is perfect for production. Worth every penny.", date: '2024-07-15' },
  { id: 'rev5', productId: '2', author: 'David L.', rating: 4, comment: "Solid build quality and fantastic audio. A bit heavy, but you get used to it.", date: '2024-07-11' },

  // Reviews for Synthesizer Keyboard (id: 3)
  { id: 'rev6', productId: '3', author: 'Chris T.', rating: 5, comment: "This synth is a beast! The sound design possibilities are endless. I've been lost in it for hours.", date: '2024-06-30' },

  // Reviews for Condenser Microphone (id: 4)
  { id: 'rev7', productId: '4', author: 'Jessica W.', rating: 5, comment: "My vocals have never sounded better. This microphone captures so much detail and warmth. Highly recommend.", date: '2024-06-25' },
  { id: 'rev8', productId: '4', author: 'Ben G.', rating: 4, comment: "Excellent mic for the price. Great for podcasts and streaming as well.", date: '2024-06-19' },
];


export const getProducts = (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 500); // Simulate network delay
  });
};

export const getProductById = (id: string): Promise<Product | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const product = products.find((p) => p.id === id);
      resolve(product);
    }, 1000); // Simulate a longer delay for incremental loading effect
  });
};

export const getProductsByCategory = (
  category: string,
  filters: { minPrice?: number; maxPrice?: number; minRating?: number },
  sort: string
): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredProducts = products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );

      // Apply filters
      if (filters.minPrice) {
        filteredProducts = filteredProducts.filter((p) => p.price >= filters.minPrice!);
      }
      if (filters.maxPrice) {
        filteredProducts = filteredProducts.filter((p) => p.price <= filters.maxPrice!);
      }
      if (filters.minRating) {
        filteredProducts = filteredProducts.filter((p) => p.rating >= filters.minRating!);
      }

      // Apply sorting
      switch (sort) {
        case 'price-asc':
          filteredProducts.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          filteredProducts.sort((a, b) => b.price - a.price);
          break;
        case 'rating-desc':
          filteredProducts.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          filteredProducts.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
          break;
        default:
          // 'relevance' or default case - no specific sort, natural order
          break;
      }

      resolve(filteredProducts);
    }, 500); // Simulate network delay
  });
};

export const getProductsByIds = (ids: string[]): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filteredProducts = products.filter((p) => ids.includes(p.id));
      resolve(filteredProducts);
    }, 600);
  });
};

export const getReviewsByProductId = (productId: string): Promise<Review[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const productReviews = reviews.filter((r) => r.productId === productId);
      resolve(productReviews);
    }, 800); // Simulate network delay
  });
};