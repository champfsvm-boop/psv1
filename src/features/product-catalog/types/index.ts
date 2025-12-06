// 商品目录领域类型定义
// 基于DDD领域模型设计

// ==================== 基础值对象 ====================

// 商品ID - 值对象
export type ProductId = string & { readonly __brand: unique symbol };

// 创建商品ID的工厂函数
export function createProductId(id: string): ProductId {
  if (!id || id.trim().length === 0) {
    throw new Error('Product ID cannot be empty');
  }
  return id as ProductId;
}

// 货币金额 - 值对象
export interface Money {
  readonly amount: number;
  readonly currency: Currency;
}

export enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  CNY = 'CNY',
  JPY = 'JPY'
}

// 创建Money的工厂函数
export function createMoney(amount: number, currency: Currency = Currency.CNY): Money {
  if (amount < 0) {
    throw new Error('Amount cannot be negative');
  }
  return { amount, currency };
}

// 评分 - 值对象
export interface Rating {
  readonly value: number; // 1-5
  readonly count: number;
}

// 创建Rating的工厂函数
export function createRating(value: number, count: number): Rating {
  if (value < 1 || value > 5) {
    throw new Error('Rating value must be between 1 and 5');
  }
  if (count < 0) {
    throw new Error('Rating count cannot be negative');
  }
  return { value, count };
}

// 商品标签 - 值对象
export interface ProductTag {
  readonly type: TagType;
  readonly text: string;
  readonly style?: TagStyle;
}

export enum TagType {
  NEW = 'new',
  HOT = 'hot',
  SALE = 'sale',
  FEATURED = 'featured',
  LIMITED = 'limited',
  BESTSELLER = 'bestseller'
}

export interface TagStyle {
  readonly backgroundColor: string;
  readonly textColor: string;
}

// 分类ID - 值对象
export type CategoryId = string & { readonly __brand: unique symbol };

export function createCategoryId(id: string): CategoryId {
  if (!id || id.trim().length === 0) {
    throw new Error('Category ID cannot be empty');
  }
  return id as CategoryId;
}

// ==================== 实体定义 ====================

// 商品图片实体
export interface ProductImage {
  readonly id: string;
  readonly url: string;
  readonly altText: string;
  readonly order: number;
  readonly isMain: boolean;
}

// 商品分类实体
export interface Category {
  readonly id: CategoryId;
  readonly name: string;
  readonly slug: string;
  readonly description?: string;
  readonly parentId?: CategoryId;
  readonly level: number;
  readonly imageUrl?: string;
  readonly isActive: boolean;
}

// 商品评价实体
export interface ProductReview {
  readonly id: string;
  readonly productId: ProductId;
  readonly userId: string;
  readonly userName: string;
  readonly rating: number; // 1-5
  readonly title: string;
  readonly content: string;
  readonly createdAt: Date;
  readonly isVerified: boolean;
  readonly helpfulCount: number;
}

// ==================== 聚合根 ====================

// 商品聚合根
export interface Product {
  // 标识符
  readonly id: ProductId;
  
  // 基本信息
  readonly name: string;
  readonly description: string;
  readonly longDescription: string;
  readonly sku: string;
  
  // 价格信息
  readonly price: Money;
  readonly originalPrice?: Money; // 原价（用于折扣显示）
  
  // 分类信息
  readonly category: Category;
  
  // 媒体资源
  readonly imageUrl: string;
  readonly images: ProductImage[];
  
  // 评价信息
  readonly rating: Rating;
  
  // 标签系统
  readonly tags: ProductTag[];
  
  // 库存信息
  readonly stock: number;
  readonly isActive: boolean;
  
  // SEO信息
  readonly metaTitle?: string;
  readonly metaDescription?: string;
  
  // 时间信息
  readonly dateAdded: Date;
  readonly lastModified: Date;
}

// ==================== 领域服务接口 ====================

export interface ProductRepository {
  findById(id: ProductId): Promise<Product | null>;
  findBySlug(slug: string): Promise<Product | null>;
  findByCategory(categoryId: CategoryId, options?: PaginationOptions): Promise<Product[]>;
  searchProducts(criteria: SearchCriteria): Promise<ProductSearchResult>;
  findFeaturedProducts(limit: number): Promise<Product[]>;
  findRelatedProducts(productId: ProductId, limit: number): Promise<Product[]>;
}

export interface CategoryRepository {
  findById(id: CategoryId): Promise<Category | null>;
  findBySlug(slug: string): Promise<Category | null>;
  findRootCategories(): Promise<Category[]>;
  findChildCategories(parentId: CategoryId): Promise<Category[]>;
}

// ==================== 值对象 - 查询条件 ====================

export interface PaginationOptions {
  readonly page: number;
  readonly limit: number;
  readonly sortBy?: string;
  readonly sortOrder?: 'asc' | 'desc';
}

export interface SearchCriteria {
  readonly query?: string;
  readonly categoryId?: CategoryId;
  readonly minPrice?: number;
  readonly maxPrice?: number;
  readonly tags?: TagType[];
  readonly rating?: number;
  readonly inStock?: boolean;
  readonly sortBy?: string;
  readonly sortOrder?: 'asc' | 'desc';
}

export interface ProductSearchResult {
  readonly products: Product[];
  readonly total: number;
  readonly page: number;
  readonly limit: number;
  readonly totalPages: number;
}

// ==================== 领域事件 ====================

export interface ProductViewed {
  readonly type: 'PRODUCT_VIEWED';
  readonly productId: ProductId;
  readonly userId?: string;
  readonly timestamp: Date;
}

export interface ProductAddedToWishlist {
  readonly type: 'PRODUCT_ADDED_TO_WISHLIST';
  readonly productId: ProductId;
  readonly userId: string;
  readonly timestamp: Date;
}

export type ProductDomainEvent = ProductViewed | ProductAddedToWishlist;

// ==================== UI状态类型 ====================

export interface ProductListState {
  readonly products: Product[];
  readonly loading: boolean;
  readonly error: string | null;
  readonly pagination: {
    readonly page: number;
    readonly limit: number;
    readonly total: number;
    readonly totalPages: number;
  };
  readonly filters: SearchCriteria;
}

export interface ProductDetailState {
  readonly product: Product | null;
  readonly loading: boolean;
  readonly error: string | null;
  readonly selectedImageIndex: number;
  readonly quantity: number;
  readonly reviews: ProductReview[];
  readonly relatedProducts: Product[];
}

// ==================== 组件Props类型 ====================

export interface ProductCardProps {
  readonly product: Product;
  readonly onViewDetails?: (product: Product) => void;
  readonly onAddToCart?: (product: Product, quantity: number) => void;
  readonly onAddToWishlist?: (product: Product) => void;
  readonly variant?: 'default' | 'compact' | 'grid';
}

export interface ProductImageGalleryProps {
  readonly images: ProductImage[];
  readonly selectedImageIndex: number;
  readonly onImageSelect: (index: number) => void;
}

export interface ProductFilterProps {
  readonly categories: Category[];
  readonly filters: SearchCriteria;
  readonly onFiltersChange: (filters: SearchCriteria) => void;
}