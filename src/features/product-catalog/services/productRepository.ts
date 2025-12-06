import { 
  Product, 
  ProductRepository, 
  Category, 
  SearchCriteria, 
  ProductSearchResult, 
  PaginationOptions,
  ProductId,
  CategoryId,
  createProductId,
  createCategoryId,
  createMoney,
  createRating,
  TagType,
  Currency
} from '../types';

// 临时模拟数据 - 在实际项目中应该从API获取
const mockProducts: Product[] = [
  {
    id: createProductId('prod-001'),
    name: '高端无线耳机',
    description: '主动降噪，长续航',
    longDescription: '采用最新的主动降噪技术，提供卓越的音质体验。30小时续航，快速充电，适合长时间使用。',
    sku: 'WH-1000XM4',
    price: createMoney(1999, Currency.CNY),
    originalPrice: createMoney(2499, Currency.CNY),
    category: {
      id: createCategoryId('cat-001'),
      name: '音频设备',
      slug: 'audio',
      level: 1,
      isActive: true
    },
    imageUrl: '/images/products/headphones.jpg',
    images: [
      {
        id: 'img-001',
        url: '/images/products/headphones-1.jpg',
        altText: '高端无线耳机正面',
        order: 0,
        isMain: true
      },
      {
        id: 'img-002',
        url: '/images/products/headphones-2.jpg',
        altText: '高端无线耳机侧面',
        order: 1,
        isMain: false
      }
    ],
    rating: createRating(4.5, 128),
    tags: [
      { type: TagType.HOT, text: '热销' },
      { type: TagType.FEATURED, text: '精选' }
    ],
    stock: 45,
    isActive: true,
    metaTitle: '高端无线耳机 - 主动降噪',
    metaDescription: '高端无线耳机，主动降噪，长续航，卓越音质',
    dateAdded: new Date('2023-01-15'),
    lastModified: new Date('2023-12-01')
  },
  {
    id: createProductId('prod-002'),
    name: '智能手表',
    description: '健康监测，运动追踪',
    longDescription: '全天候健康监测，支持多种运动模式，GPS定位，50米防水。',
    sku: 'SW-PRO-2023',
    price: createMoney(1299, Currency.CNY),
    category: {
      id: createCategoryId('cat-002'),
      name: '智能穿戴',
      slug: 'wearables',
      level: 1,
      isActive: true
    },
    imageUrl: '/images/products/smartwatch.jpg',
    images: [
      {
        id: 'img-003',
        url: '/images/products/smartwatch-1.jpg',
        altText: '智能手表正面',
        order: 0,
        isMain: true
      }
    ],
    rating: createRating(4.2, 89),
    tags: [
      { type: TagType.NEW, text: '新品' }
    ],
    stock: 0,
    isActive: true,
    metaTitle: '智能手表 - 健康监测',
    metaDescription: '智能手表，全天候健康监测，运动追踪',
    dateAdded: new Date('2023-06-20'),
    lastModified: new Date('2023-11-15')
  }
];

const mockCategories: Category[] = [
  {
    id: createCategoryId('cat-001'),
    name: '音频设备',
    slug: 'audio',
    description: '耳机、音箱等音频产品',
    level: 1,
    isActive: true,
    imageUrl: '/images/categories/audio.jpg'
  },
  {
    id: createCategoryId('cat-002'),
    name: '智能穿戴',
    slug: 'wearables',
    description: '智能手表、手环等穿戴设备',
    level: 1,
    isActive: true,
    imageUrl: '/images/categories/wearables.jpg'
  }
];

/**
 * 商品仓储实现
 * 在实际项目中，这里会调用真实的API
 */
export class ProductRepositoryImpl implements ProductRepository {
  
  async findById(id: ProductId): Promise<Product | null> {
    // 模拟API延迟
    await this.delay(300);
    
    const product = mockProducts.find(p => p.id === id);
    return product || null;
  }

  async findBySlug(slug: string): Promise<Product | null> {
    await this.delay(300);
    
    // 在实际项目中，slug应该是商品的唯一标识
    const product = mockProducts.find(p => 
      p.name.toLowerCase().includes(slug.toLowerCase()) ||
      p.sku.toLowerCase() === slug.toLowerCase()
    );
    return product || null;
  }

  async findByCategory(
    categoryId: CategoryId, 
    options: PaginationOptions = { page: 1, limit: 12 }
  ): Promise<Product[]> {
    await this.delay(400);
    
    const filtered = mockProducts.filter(p => p.category.id === categoryId);
    return this.paginate(filtered, options);
  }

  async searchProducts(criteria: SearchCriteria): Promise<ProductSearchResult> {
    await this.delay(500);
    
    let filtered = [...mockProducts];

    // 文本搜索
    if (criteria.query) {
      const query = criteria.query.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query)
      );
    }

    // 分类过滤
    if (criteria.categoryId) {
      filtered = filtered.filter(p => p.category.id === criteria.categoryId);
    }

    // 价格过滤
    if (criteria.minPrice !== undefined) {
      filtered = filtered.filter(p => p.price.amount >= criteria.minPrice!);
    }
    if (criteria.maxPrice !== undefined) {
      filtered = filtered.filter(p => p.price.amount <= criteria.maxPrice!);
    }

    // 标签过滤
    if (criteria.tags && criteria.tags.length > 0) {
      filtered = filtered.filter(p => 
        criteria.tags!.some(tag => p.tags.some(pTag => pTag.type === tag))
      );
    }

    // 评分过滤
    if (criteria.rating !== undefined) {
      filtered = filtered.filter(p => p.rating.value >= criteria.rating!);
    }

    // 库存过滤
    if (criteria.inStock) {
      filtered = filtered.filter(p => p.stock > 0);
    }

    // 排序
    if (criteria.sortBy || criteria.sortOrder) {
      filtered = this.sortProducts(filtered, criteria);
    }

    const pagination = {
      page: 1,
      limit: 12,
      sortBy: 'dateAdded',
      sortOrder: 'desc' as const
    };

    const paginatedProducts = this.paginate(filtered, pagination);
    
    return {
      products: paginatedProducts,
      total: filtered.length,
      page: pagination.page,
      limit: pagination.limit,
      totalPages: Math.ceil(filtered.length / pagination.limit)
    };
  }

  async findFeaturedProducts(limit: number = 8): Promise<Product[]> {
    await this.delay(300);
    
    const featured = mockProducts
      .filter(p => p.tags.some(tag => tag.type === TagType.FEATURED))
      .slice(0, limit);
    
    return featured;
  }

  async findRelatedProducts(productId: ProductId, limit: number = 4): Promise<Product[]> {
    await this.delay(300);
    
    const product = mockProducts.find(p => p.id === productId);
    if (!product) return [];
    
    // 查找同分类的其他商品
    const related = mockProducts
      .filter(p => p.id !== productId && p.category.id === product.category.id)
      .slice(0, limit);
    
    // 如果同分类商品不够，补充其他精选商品
    if (related.length < limit) {
      const additional = mockProducts
        .filter(p => 
          p.id !== productId && 
          p.category.id !== product.category.id &&
          !related.some(r => r.id === p.id)
        )
        .slice(0, limit - related.length);
      
      related.push(...additional);
    }
    
    return related;
  }

  // 辅助方法
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private paginate<T>(items: T[], options: PaginationOptions): T[] {
    const start = (options.page - 1) * options.limit;
    const end = start + options.limit;
    return items.slice(start, end);
  }

  private sortProducts(
    products: Product[], 
    criteria: Partial<SearchCriteria>
  ): Product[] {
    const sortBy = criteria.sortBy || 'dateAdded';
    const sortOrder = criteria.sortOrder || 'desc';

    return products.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'price':
          comparison = a.price.amount - b.price.amount;
          break;
        case 'rating':
          comparison = a.rating.value - b.rating.value;
          break;
        case 'dateAdded':
          comparison = a.dateAdded.getTime() - b.dateAdded.getTime();
          break;
        default:
          comparison = 0;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }
}

// 单例实例
export const productRepository = new ProductRepositoryImpl();