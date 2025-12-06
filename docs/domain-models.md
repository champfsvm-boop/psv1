# 领域模型详细设计文档

## 1. 商品目录领域 (Product Catalog Domain)

### 1.1 商品聚合根 (Product Aggregate Root)

```typescript
// 商品聚合根
interface Product {
  // 标识符
  id: ProductId;           // 唯一标识
  
  // 基本信息
  name: string;            // 商品名称
  description: string;     // 商品描述
  longDescription: string; // 详细描述
  
  // 价格信息 (值对象)
  price: Money;            // 当前价格
  
  // 分类信息
  category: Category;      // 商品分类
  
  // 媒体资源
  imageUrl: string;        // 主图URL
  images: ProductImage[];  // 所有图片
  
  // 评价信息 (值对象)
  rating: Rating;          // 平均评分
  reviewCount: number;     // 评价数量
  
  // 标签系统 (值对象)
  tags: ProductTag[];      // 商品标签
  
  // 时间信息
  dateAdded: DateTime;     // 上架时间
  lastModified: DateTime;  // 最后修改时间
}

// 值对象: 商品ID
type ProductId = string & { readonly __brand: unique symbol };

// 值对象: 货币金额
interface Money {
  amount: number;          // 金额数值
  currency: Currency;      // 货币类型
}

enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  CNY = 'CNY'
}

// 值对象: 评分
interface Rating {
  value: number;           // 评分值 (1-5)
  count: number;           // 评分数量
}

// 值对象: 商品标签
interface ProductTag {
  type: TagType;           // 标签类型
  text: string;            // 标签文本
  style?: TagStyle;        // 标签样式
}

enum TagType {
  NEW = 'new',
  HOT = 'hot',
  SALE = 'sale',
  FEATURED = 'featured'
}

// 实体: 商品图片
interface ProductImage {
  id: string;
  url: string;
  altText: string;
  order: number;
  isMain: boolean;
}

// 实体: 商品分类
interface Category {
  id: CategoryId;
  name: string;
  slug: string;
  description?: string;
  parentId?: CategoryId;
  level: number;
}

type CategoryId = string & { readonly __brand: unique symbol };
```

### 1.2 商品评价实体

```typescript
// 实体: 商品评价
interface Review {
  id: ReviewId;
  productId: ProductId;
  userId: UserId;
  
  // 评价内容
  rating: number;          // 用户评分 (1-5)
  title: string;           // 评价标题
  comment: string;         // 评价内容
  
  // 评价图片
  images: ReviewImage[];
  
  // 有用性反馈
  helpfulCount: number;    // 有用数
  totalHelpfulVotes: number; // 总投票数
  
  // 审核状态
  status: ReviewStatus;
  
  // 时间信息
  createdAt: DateTime;
  updatedAt: DateTime;
}

type ReviewId = string & { readonly __brand: unique symbol };
type UserId = string & { readonly __brand: unique symbol };

enum ReviewStatus {
  PENDING = 'pending',     // 待审核
  APPROVED = 'approved',   // 已通过
  REJECTED = 'rejected',   // 已拒绝
  HIDDEN = 'hidden'        // 已隐藏
}

interface ReviewImage {
  id: string;
  url: string;
  altText?: string;
}
```

### 1.3 商品领域服务

```typescript
// 商品领域服务
interface ProductService {
  // 商品查询
  getProductById(id: ProductId): Promise<Product | null>;
  getProductsByCategory(categoryId: CategoryId): Promise<Product[]>;
  searchProducts(criteria: ProductSearchCriteria): Promise<ProductSearchResult>;
  
  // 商品管理
  createProduct(productData: CreateProductData): Promise<Product>;
  updateProduct(id: ProductId, updates: UpdateProductData): Promise<Product>;
  deleteProduct(id: ProductId): Promise<void>;
  
  // 价格管理
  updateProductPrice(id: ProductId, price: Money): Promise<Product>;
  
  // 库存管理 (如果扩展)
  checkAvailability(id: ProductId): Promise<InventoryStatus>;
}

// 搜索条件
interface ProductSearchCriteria {
  keyword?: string;
  category?: CategoryId;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  tags?: TagType[];
  sortBy?: ProductSortOption;
  page?: number;
  limit?: number;
}

enum ProductSortOption {
  RELEVANCE = 'relevance',
  PRICE_ASC = 'price-asc',
  PRICE_DESC = 'price-desc',
  RATING_DESC = 'rating-desc',
  NEWEST = 'newest',
  NAME_ASC = 'name-asc'
}

// 搜索结果
interface ProductSearchResult {
  products: Product[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// 评价领域服务
interface ReviewService {
  getReviewsByProduct(productId: ProductId): Promise<Review[]>;
  getReviewsByUser(userId: UserId): Promise<Review[]>;
  createReview(reviewData: CreateReviewData): Promise<Review>;
  updateReview(id: ReviewId, updates: UpdateReviewData): Promise<Review>;
  deleteReview(id: ReviewId): Promise<void>;
  voteReviewHelpful(id: ReviewId, userId: UserId, helpful: boolean): Promise<void>;
}
```

---

## 2. 购物车领域 (Shopping Cart Domain)

### 2.1 购物车聚合根

```typescript
// 购物车聚合根
interface Cart {
  id: CartId;              // 购物车ID
  
  // 关联用户 (可为空，支持游客购物车)
  userId?: UserId;
  
  // 购物车项
  items: CartItem[];
  
  // 计算字段 (值对象)
  totalAmount: CartTotal;
  itemCount: number;
  
  // 状态信息
  status: CartStatus;
  
  // 时间信息
  createdAt: DateTime;
  updatedAt: DateTime;
  expiresAt?: DateTime;    // 过期时间 (游客购物车)
}

type CartId = string & { readonly __brand: unique symbol };

enum CartStatus {
  ACTIVE = 'active',       // 活跃
  ABANDONED = 'abandoned', // 遗弃
  CONVERTED = 'converted',  // 已转化为订单
  EXPIRED = 'expired'      // 已过期
}

// 值对象: 购物车总额
interface CartTotal {
  subtotal: Money;          // 小计
  taxAmount: Money;         // 税费
  shippingAmount: Money;    // 运费
  discountAmount: Money;    // 折扣
  totalAmount: Money;       // 总计
}

// 实体: 购物车项
interface CartItem {
  id: CartItemId;
  cartId: CartId;
  productId: ProductId;
  product: Product;         // 商品快照
  
  // 数量和价格
  quantity: Quantity;       // 数量 (值对象)
  unitPrice: Money;         // 单价 (加入时快照)
  subtotal: Money;          // 小计
  
  // 选项信息 (如商品变体)
  options?: CartItemOptions[];
  
  // 状态
  isAvailable: boolean;     // 商品是否可用
  
  // 时间信息
  addedAt: DateTime;
  updatedAt: DateTime;
}

type CartItemId = string & { readonly __brand: unique symbol };

// 值对象: 数量
interface Quantity {
  value: number;
  
  // 业务规则验证
  isValid(): boolean;
  min: number;
  max: number;
}

// 值对象: 购物车项选项
interface CartItemOptions {
  name: string;             // 选项名称 (如: 颜色、尺寸)
  value: string;            // 选项值
  priceModifier: Money;     // 价格调整
}
```

### 2.2 购物车领域服务

```typescript
// 购物车领域服务
interface CartService {
  // 购物车查询
  getCartById(id: CartId): Promise<Cart | null>;
  getCartByUserId(userId: UserId): Promise<Cart | null>;
  createCart(userId?: UserId): Promise<Cart>;
  
  // 购物车项操作
  addItem(cartId: CartId, addItemData: AddItemData): Promise<Cart>;
  removeItem(cartId: CartId, itemId: CartItemId): Promise<Cart>;
  updateItemQuantity(cartId: CartId, itemId: CartItemId, quantity: Quantity): Promise<Cart>;
  clearCart(cartId: CartId): Promise<Cart>;
  
  // 购物车验证
  validateCart(cartId: CartId): Promise<CartValidationResult>;
  
  // 购物车转化
  convertCartToOrder(cartId: CartId): Promise<Order>;
}

interface AddItemData {
  productId: ProductId;
  quantity: Quantity;
  options?: CartItemOptions[];
}

interface CartValidationResult {
  isValid: boolean;
  errors: CartValidationError[];
  updatedCart?: Cart;
}

interface CartValidationError {
  itemId?: CartItemId;
  code: ValidationErrorCode;
  message: string;
}

enum ValidationErrorCode {
  PRODUCT_NOT_FOUND = 'PRODUCT_NOT_FOUND',
  INSUFFICIENT_STOCK = 'INSUFFICIENT_STOCK',
  INVALID_QUANTITY = 'INVALID_QUANTITY',
  PRODUCT_UNAVAILABLE = 'PRODUCT_UNAVAILABLE',
  PRICE_CHANGED = 'PRICE_CHANGED'
}
```

---

## 3. 订单领域 (Order Domain)

### 3.1 订单聚合根

```typescript
// 订单聚合根
interface Order {
  id: OrderNumber;          // 订单号 (值对象)
  userId: UserId;
  
  // 订单项
  items: OrderItem[];
  
  // 配送信息
  shippingAddress: ShippingAddress;
  
  // 价格信息 (值对象)
  pricing: OrderPricing;
  
  // 状态信息
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
  
  // 时间追踪
  createdAt: DateTime;
  updatedAt: DateTime;
  confirmedAt?: DateTime;
  shippedAt?: DateTime;
  deliveredAt?: DateTime;
  cancelledAt?: DateTime;
  
  // 元数据
  metadata: OrderMetadata;
}

// 值对象: 订单号
interface OrderNumber {
  value: string;
  prefix: string;
  sequence: number;
  date: Date;
  
  toString(): string;
}

// 实体: 订单项
interface OrderItem {
  id: OrderItemId;
  orderId: string;
  productId: ProductId;
  
  // 商品快照 (防止后续商品信息变更影响订单)
  productSnapshot: ProductSnapshot;
  
  // 数量和价格
  quantity: Quantity;
  unitPrice: Money;
  subtotal: Money;
  
  // 状态
  status: OrderItemStatus;
  
  // 履约信息
  fulfillment?: OrderItemFulfillment;
}

type OrderItemId = string & { readonly __brand: unique symbol };

// 值对象: 商品快照
interface ProductSnapshot {
  id: ProductId;
  name: string;
  imageUrl: string;
  category: string;
}

enum OrderItemStatus {
  PENDING = 'pending',     // 待处理
  CONFIRMED = 'confirmed', // 已确认
  PROCESSING = 'processing', // 处理中
  SHIPPED = 'shipped',     // 已发货
  DELIVERED = 'delivered', // 已送达
  CANCELLED = 'cancelled', // 已取消
  RETURNED = 'returned'    // 已退货
}

// 实体: 配送地址
interface ShippingAddress {
  id: AddressId;
  userId: UserId;
  
  // 基本信息
  fullName: string;
  company?: string;
  
  // 地址信息
  streetAddress: string;
  apartment?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  
  // 联系信息
  phoneNumber?: string;
  
  // 元数据
  isDefault: boolean;
  addressType: AddressType;
}

type AddressId = string & { readonly __brand: unique symbol };

enum AddressType {
  SHIPPING = 'shipping',
  BILLING = 'billing',
  BOTH = 'both'
}

// 值对象: 订单定价
interface OrderPricing {
  subtotal: Money;          // 商品小计
  taxAmount: Money;         // 税费
  shippingAmount: Money;    // 运费
  discountAmount: Money;    // 折扣金额
  totalAmount: Money;       // 订单总额
  
  // 分项明细
  taxBreakdown: TaxBreakdown[];
  shippingBreakdown: ShippingBreakdown[];
  discountBreakdown: DiscountBreakdown[];
}

interface TaxBreakdown {
  name: string;
  rate: number;
  amount: Money;
}

interface ShippingBreakdown {
  method: string;
  amount: Money;
  estimatedDelivery?: string;
}

interface DiscountBreakdown {
  code: string;
  description: string;
  amount: Money;
}

// 枚举: 订单状态
enum OrderStatus {
  PENDING = 'pending',           // 待确认
  CONFIRMED = 'confirmed',       // 已确认
  PROCESSING = 'processing',     // 处理中
  SHIPPED = 'shipped',           // 已发货
  DELIVERED = 'delivered',       // 已送达
  CANCELLED = 'cancelled',       // 已取消
  REFUNDED = 'refunded',         // 已退款
  RETURNED = 'returned'          // 已退货
}

enum PaymentStatus {
  PENDING = 'pending',           // 待支付
  PROCESSING = 'processing',     // 支付中
  COMPLETED = 'completed',       // 支付完成
  FAILED = 'failed',            // 支付失败
  REFUNDED = 'refunded',        // 已退款
  PARTIALLY_REFUNDED = 'partially_refunded' // 部分退款
}

enum FulfillmentStatus {
  PENDING = 'pending',           // 待履约
  PROCESSING = 'processing',     // 履约中
  SHIPPED = 'shipped',           // 已发货
  DELIVERED = 'delivered',       // 已送达
  CANCELLED = 'cancelled',       // 已取消
  RETURNED = 'returned'          // 已退货
}

// 值对象: 订单元数据
interface OrderMetadata {
  source: OrderSource;          // 订单来源
  channel: string;              // 渠道信息
  campaign?: string;            // 营销活动
  referralCode?: string;        // 推荐码
  notes?: string;               // 备注
}

enum OrderSource {
  WEBSITE = 'website',
  MOBILE_APP = 'mobile_app',
  ADMIN = 'admin',
  API = 'api'
}
```

### 3.2 订单领域服务

```typescript
// 订单领域服务
interface OrderService {
  // 订单创建
  createOrder(createOrderData: CreateOrderData): Promise<Order>;
  
  // 订单查询
  getOrderById(orderNumber: OrderNumber): Promise<Order | null>;
  getOrdersByUser(userId: UserId, criteria?: OrderSearchCriteria): Promise<OrderSearchResult>;
  
  // 订单状态管理
  confirmOrder(orderNumber: OrderNumber): Promise<Order>;
  processOrder(orderNumber: OrderNumber): Promise<Order>;
  shipOrder(orderNumber: OrderNumber, shippingData: ShippingData): Promise<Order>;
  deliverOrder(orderNumber: OrderNumber): Promise<Order>;
  cancelOrder(orderNumber: OrderNumber, reason?: string): Promise<Order>;
  
  // 订单计算
  calculateOrderPricing(orderData: CreateOrderData): Promise<OrderPricing>;
  validateOrder(orderData: CreateOrderData): Promise<OrderValidationResult>;
}

interface CreateOrderData {
  userId: UserId;
  items: CreateOrderItemData[];
  shippingAddressId: AddressId;
  billingAddressId?: AddressId;
  paymentMethodId: string;
  couponCode?: string;
  notes?: string;
}

interface CreateOrderItemData {
  productId: ProductId;
  quantity: Quantity;
  options?: CartItemOptions[];
}

interface OrderSearchCriteria {
  status?: OrderStatus[];
  dateFrom?: DateTime;
  dateTo?: DateTime;
  minTotal?: number;
  maxTotal?: number;
  sortBy?: OrderSortOption;
  page?: number;
  limit?: number;
}

enum OrderSortOption {
  CREATED_DESC = 'created_desc',
  CREATED_ASC = 'created_asc',
  TOTAL_DESC = 'total_desc',
  TOTAL_ASC = 'total_asc',
  STATUS_ASC = 'status_asc'
}

// 支付领域服务
interface PaymentService {
  // 支付处理
  processPayment(orderNumber: OrderNumber, paymentData: PaymentData): Promise<PaymentResult>;
  
  // 支付验证
  validatePayment(paymentData: PaymentData): Promise<PaymentValidationResult>;
  
  // 退款处理
  processRefund(orderNumber: OrderNumber, refundData: RefundData): Promise<RefundResult>;
}

interface PaymentData {
  paymentMethodId: string;
  amount: Money;
  currency: Currency;
  billingAddress: ShippingAddress;
}

interface PaymentResult {
  success: boolean;
  transactionId?: string;
  errorCode?: string;
  errorMessage?: string;
}
```

---

## 4. 用户管理领域 (User Management Domain)

### 4.1 用户聚合根

```typescript
// 用户聚合根
interface User {
  id: UserId;
  
  // 基本信息
  profile: UserProfile;
  
  // 认证信息
  credentials: UserCredentials;
  
  // 联系信息
  contact: ContactInfo;
  
  // 偏好设置
  preferences: UserPreferences;
  
  // 地址信息
  addresses: Address[];
  
  // 时间信息
  createdAt: DateTime;
  updatedAt: DateTime;
  lastLoginAt?: DateTime;
}

// 值对象: 用户档案
interface UserProfile {
  firstName: string;
  lastName: string;
  displayName: string;
  avatar?: string;
  birthDate?: Date;
  gender?: Gender;
}

enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
  PREFER_NOT_TO_SAY = 'prefer_not_to_say'
}

// 值对象: 用户认证信息
interface UserCredentials {
  email: Email;
  passwordHash: string;
  isEmailVerified: boolean;
  emailVerificationToken?: string;
  passwordResetToken?: string;
  twoFactorEnabled: boolean;
  twoFactorSecret?: string;
}

// 值对象: 邮箱地址
type Email = string & { readonly __brand: unique symbol };

// 值对象: 联系信息
interface ContactInfo {
  phone?: string;
  secondaryEmail?: Email;
  preferredContactMethod: ContactMethod;
}

enum ContactMethod {
  EMAIL = 'email',
  PHONE = 'phone',
  SMS = 'sms',
  WHATSAPP = 'whatsapp'
}

// 值对象: 用户偏好
interface UserPreferences {
  language: string;
  timezone: string;
  currency: Currency;
  newsletterSubscribed: boolean;
  notifications: NotificationPreferences;
}

interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  orderUpdates: boolean;
  promotions: boolean;
  newsletter: boolean;
}
```

### 4.2 用户领域服务

```typescript
// 用户领域服务
interface UserService {
  // 用户管理
  createUser(userData: CreateUserData): Promise<User>;
  getUserById(id: UserId): Promise<User | null>;
  getUserByEmail(email: Email): Promise<User | null>;
  updateUser(id: UserId, updates: UpdateUserData): Promise<User>;
  deleteUser(id: UserId): Promise<void>;
  
  // 地址管理
  addAddress(userId: UserId, addressData: CreateAddressData): Promise<Address>;
  updateAddress(userId: UserId, addressId: AddressId, updates: UpdateAddressData): Promise<Address>;
  removeAddress(userId: UserId, addressId: AddressId): Promise<void>;
  setDefaultAddress(userId: UserId, addressId: AddressId): Promise<Address>;
}

// 认证领域服务
interface AuthService {
  // 认证操作
  authenticateUser(credentials: LoginCredentials): Promise<AuthResult>;
  registerUser(userData: RegisterUserData): Promise<AuthResult>;
  
  // 密码管理
  changePassword(userId: UserId, currentPassword: string, newPassword: string): Promise<void>;
  resetPassword(email: Email): Promise<void>;
  confirmPasswordReset(token: string, newPassword: string): Promise<void>;
  
  // 邮箱验证
  verifyEmail(userId: UserId, token: string): Promise<void>;
  resendVerificationEmail(userId: UserId): Promise<void>;
  
  // 会话管理
  createSession(userId: UserId, deviceInfo?: DeviceInfo): Promise<Session>;
  invalidateSession(sessionId: string): Promise<void>;
  invalidateAllUserSessions(userId: UserId): Promise<void>;
}

interface AuthResult {
  success: boolean;
  user?: User;
  session?: Session;
  errorCode?: AuthErrorCode;
  errorMessage?: string;
}

enum AuthErrorCode {
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  EMAIL_ALREADY_EXISTS = 'EMAIL_ALREADY_EXISTS',
  WEAK_PASSWORD = 'WEAK_PASSWORD',
  ACCOUNT_LOCKED = 'ACCOUNT_LOCKED',
  EMAIL_NOT_VERIFIED = 'EMAIL_NOT_VERIFIED'
}

interface Session {
  id: string;
  userId: UserId;
  token: string;
  refreshToken: string;
  expiresAt: DateTime;
  deviceInfo?: DeviceInfo;
}

interface DeviceInfo {
  userAgent: string;
  ipAddress: string;
  deviceType: string;
  browser?: string;
  os?: string;
}
```

---

## 5. 营销活动领域 (Marketing Domain)

### 5.1 营销活动聚合根

```typescript
// 营销活动聚合根
interface Campaign {
  id: CampaignId;
  slug: CampaignSlug;
  
  // 基本信息
  name: string;
  title: string;
  description: string;
  
  // 视觉资源
  heroImageUrl: string;
  bannerUrls: string[];
  
  // 活动配置
  configuration: CampaignConfiguration;
  
  // 关联商品
  productIds: ProductId[];
  categories: CategoryId[];
  
  // 状态管理
  status: CampaignStatus;
  
  // 时间管理
  schedule: CampaignSchedule;
  
  // 效果追踪
  metrics: CampaignMetrics;
  
  // 元数据
  metadata: CampaignMetadata;
}

type CampaignId = string & { readonly __brand: unique symbol };
type CampaignSlug = string & { readonly __brand: unique symbol };

// 值对象: 活动配置
interface CampaignConfiguration {
  type: CampaignType;
  rules: CampaignRules;
  targeting?: CampaignTargeting;
  budget?: CampaignBudget;
}

enum CampaignType {
  PROMOTION = 'promotion',       // 促销活动
  FLASH_SALE = 'flash_sale',     // 限时抢购
  SEASONAL = 'seasonal',         // 季节性活动
  NEW_ARRIVAL = 'new_arrival',   // 新品推广
  CLEARANCE = 'clearance',       // 清仓活动
  LOYALTY = 'loyalty'           // 会员活动
}

interface CampaignRules {
  discountRules: DiscountRule[];
  pricingRules: PricingRule[];
  eligibilityRules: EligibilityRule[];
}

interface DiscountRule {
  type: DiscountType;
  value: number;
  conditions: DiscountCondition[];
  maxUsage?: number;
  stackable: boolean;
}

enum DiscountType {
  PERCENTAGE = 'percentage',     // 百分比折扣
  FIXED_AMOUNT = 'fixed_amount', // 固定金额折扣
  BOGO = 'bogo',                // 买一送一
  FREE_SHIPPING = 'free_shipping' // 免运费
}

// 枚举: 活动状态
enum CampaignStatus {
  DRAFT = 'draft',              // 草稿
  SCHEDULED = 'scheduled',       // 已计划
  ACTIVE = 'active',             // 进行中
  PAUSED = 'paused',             // 已暂停
  COMPLETED = 'completed',       // 已完成
  CANCELLED = 'cancelled'        // 已取消
}

// 值对象: 活动时间表
interface CampaignSchedule {
  startDate: DateTime;
  endDate: DateTime;
  timezone: string;
  
  // 特殊时间段
  previewStartDate?: DateTime;  // 预览开始时间
  earlyAccess?: {
    startDate: DateTime;
    eligibleUsers: UserId[];
  };
}

// 值对象: 活动指标
interface CampaignMetrics {
  views: number;
  clicks: number;
  conversions: number;
  revenue: Money;
  roi: number;                  // 投资回报率
  
  // 用户参与度
  uniqueVisitors: number;
  avgTimeOnPage: number;         // 平均停留时间(秒)
  bounceRate: number;            // 跳出率
  
  // 转化指标
  addToCartRate: number;
  checkoutRate: number;
  cartAbandonmentRate: number;
}
```

### 5.2 营销领域服务

```typescript
// 营销活动领域服务
interface CampaignService {
  // 活动管理
  createCampaign(campaignData: CreateCampaignData): Promise<Campaign>;
  getCampaignById(id: CampaignId): Promise<Campaign | null>;
  getCampaignBySlug(slug: CampaignSlug): Promise<Campaign | null>;
  updateCampaign(id: CampaignId, updates: UpdateCampaignData): Promise<Campaign>;
  deleteCampaign(id: CampaignId): Promise<void>;
  
  // 活动查询
  getActiveCampaigns(): Promise<Campaign[]>;
  getCampaignsByProduct(productId: ProductId): Promise<Campaign[]>;
  getCampaignsByCategory(categoryId: CategoryId): Promise<Campaign[]>;
  
  // 活动状态管理
  activateCampaign(id: CampaignId): Promise<Campaign>;
  pauseCampaign(id: CampaignId): Promise<Campaign>;
  resumeCampaign(id: CampaignId): Promise<Campaign>;
  completeCampaign(id: CampaignId): Promise<Campaign>;
  
  // 价格计算
  calculateCampaignPrice(productId: ProductId, originalPrice: Money, userId?: UserId): Promise<CampaignPrice>;
}

interface CampaignPrice {
  originalPrice: Money;
  discountedPrice: Money;
  discountAmount: Money;
  appliedCampaigns: AppliedCampaign[];
}

interface AppliedCampaign {
  campaignId: CampaignId;
  campaignName: string;
  discountType: DiscountType;
  discountValue: number;
  discountAmount: Money;
}

// 优惠券领域服务
interface CouponService {
  // 优惠券管理
  createCoupon(couponData: CreateCouponData): Promise<Coupon>;
  validateCoupon(code: string, userId: UserId, orderData: OrderData): Promise<CouponValidationResult>;
  applyCoupon(couponId: string, orderData: OrderData): Promise<CouponApplicationResult>;
  
  // 使用记录
  trackCouponUsage(couponId: string, userId: UserId, orderNumber: OrderNumber): Promise<void>;
}

interface Coupon {
  id: string;
  code: string;
  name: string;
  description: string;
  
  // 使用规则
  rules: CouponRules;
  
  // 使用限制
  usage: CouponUsage;
  
  // 状态和时间
  status: CouponStatus;
  validFrom: DateTime;
  validUntil: DateTime;
  
  // 统计信息
  metrics: CouponMetrics;
}

interface CouponRules {
  discountRule: DiscountRule;
  minimumOrderAmount?: Money;
  applicableProducts?: ProductId[];
  applicableCategories?: CategoryId[];
  userEligibility?: UserEligibilityRule;
}

interface CouponUsage {
  totalUsageLimit?: number;
  usagePerUserLimit?: number;
  currentUsageCount: number;
  usageByUser: Map<UserId, number>;
}

enum CouponStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  EXPIRED = 'expired',
  EXHAUSTED = 'exhausted'
}
```

---

## 6. 领域事件设计

### 6.1 商品领域事件

```typescript
// 商品领域事件
interface ProductDomainEvent {
  eventType: ProductEventType;
  eventId: string;
  occurredAt: DateTime;
  aggregateId: ProductId;
  version: number;
  data: unknown;
}

enum ProductEventType {
  PRODUCT_CREATED = 'PRODUCT_CREATED',
  PRODUCT_UPDATED = 'PRODUCT_UPDATED',
  PRODUCT_PRICE_CHANGED = 'PRODUCT_PRICE_CHANGED',
  PRODUCT_PUBLISHED = 'PRODUCT_PUBLISHED',
  PRODUCT_UNPUBLISHED = 'PRODUCT_UNPUBLISHED',
  PRODUCT_OUT_OF_STOCK = 'PRODUCT_OUT_OF_STOCK',
  PRODUCT_BACK_IN_STOCK = 'PRODUCT_BACK_IN_STOCK',
  REVIEW_ADDED = 'REVIEW_ADDED',
  REVIEW_UPDATED = 'REVIEW_UPDATED'
}

// 具体事件类型
interface ProductCreatedEvent extends ProductDomainEvent {
  eventType: ProductEventType.PRODUCT_CREATED;
  data: {
    product: Product;
  };
}

interface ProductPriceChangedEvent extends ProductDomainEvent {
  eventType: ProductEventType.PRODUCT_PRICE_CHANGED;
  data: {
    productId: ProductId;
    oldPrice: Money;
    newPrice: Money;
    changeReason?: string;
  };
}
```

### 6.2 订单领域事件

```typescript
// 订单领域事件
interface OrderDomainEvent {
  eventType: OrderEventType;
  eventId: string;
  occurredAt: DateTime;
  aggregateId: OrderNumber;
  version: number;
  data: unknown;
}

enum OrderEventType {
  ORDER_CREATED = 'ORDER_CREATED',
  ORDER_CONFIRMED = 'ORDER_CONFIRMED',
  ORDER_CANCELLED = 'ORDER_CANCELLED',
  PAYMENT_COMPLETED = 'PAYMENT_COMPLETED',
  PAYMENT_FAILED = 'PAYMENT_FAILED',
  ORDER_SHIPPED = 'ORDER_SHIPPED',
  ORDER_DELIVERED = 'ORDER_DELIVERED',
  ORDER_RETURNED = 'ORDER_RETURNED'
}

interface OrderCreatedEvent extends OrderDomainEvent {
  eventType: OrderEventType.ORDER_CREATED;
  data: {
    order: Order;
    userId: UserId;
    totalAmount: Money;
  };
}

interface PaymentCompletedEvent extends OrderDomainEvent {
  eventType: OrderEventType.PAYMENT_COMPLETED;
  data: {
    orderNumber: OrderNumber;
    paymentMethodId: string;
    amount: Money;
    transactionId: string;
  };
}
```

### 6.3 用户领域事件

```typescript
// 用户领域事件
interface UserDomainEvent {
  eventType: UserEventType;
  eventId: string;
  occurredAt: DateTime;
  aggregateId: UserId;
  version: number;
  data: unknown;
}

enum UserEventType {
  USER_REGISTERED = 'USER_REGISTERED',
  USER_VERIFIED = 'USER_VERIFIED',
  USER_LOGIN = 'USER_LOGIN',
  USER_LOGOUT = 'USER_LOGOUT',
  PASSWORD_CHANGED = 'PASSWORD_CHANGED',
  PASSWORD_RESET_REQUESTED = 'PASSWORD_RESET_REQUESTED',
  PROFILE_UPDATED = 'PROFILE_UPDATED',
  ADDRESS_ADDED = 'ADDRESS_ADDED',
  ADDRESS_REMOVED = 'ADDRESS_REMOVED'
}
```

---

## 7. 领域规则与不变量

### 7.1 商品领域规则

```typescript
// 商品业务规则
class ProductBusinessRules {
  // 商品名称不能为空
  static validateProductName(name: string): ValidationResult {
    if (!name || name.trim().length === 0) {
      return { valid: false, error: 'Product name is required' };
    }
    if (name.length > 200) {
      return { valid: false, error: 'Product name too long' };
    }
    return { valid: true };
  }
  
  // 商品价格必须为正数
  static validatePrice(price: Money): ValidationResult {
    if (price.amount <= 0) {
      return { valid: false, error: 'Price must be positive' };
    }
    return { valid: true };
  }
  
  // 评分范围必须在1-5之间
  static validateRating(rating: number): ValidationResult {
    if (rating < 1 || rating > 5) {
      return { valid: false, error: 'Rating must be between 1 and 5' };
    }
    return { valid: true };
  }
}

interface ValidationResult {
  valid: boolean;
  error?: string;
}
```

### 7.2 购物车领域规则

```typescript
// 购物车业务规则
class CartBusinessRules {
  // 购物车中商品数量限制
  static readonly MAX_ITEM_QUANTITY = 99;
  static readonly MAX_CART_ITEMS = 50;
  
  static validateItemQuantity(quantity: Quantity): ValidationResult {
    if (quantity.value <= 0) {
      return { valid: false, error: 'Quantity must be positive' };
    }
    if (quantity.value > this.MAX_ITEM_QUANTITY) {
      return { valid: false, error: `Maximum quantity is ${this.MAX_ITEM_QUANTITY}` };
    }
    return { valid: true };
  }
  
  static validateCartItemsCount(itemsCount: number): ValidationResult {
    if (itemsCount > this.MAX_CART_ITEMS) {
      return { valid: false, error: 'Cart has too many items' };
    }
    return { valid: true };
  }
}
```

### 7.3 订单领域规则

```typescript
// 订单业务规则
class OrderBusinessRules {
  // 订单必须包含至少一个商品
  static validateOrderItems(items: OrderItem[]): ValidationResult {
    if (!items || items.length === 0) {
      return { valid: false, error: 'Order must contain at least one item' };
    }
    return { valid: true };
  }
  
  // 订单总额必须为正数
  static validateOrderTotal(totalAmount: Money): ValidationResult {
    if (totalAmount.amount <= 0) {
      return { valid: false, error: 'Order total must be positive' };
    }
    return { valid: true };
  }
  
  // 配送地址必须完整
  static validateShippingAddress(address: ShippingAddress): ValidationResult {
    const requiredFields = ['fullName', 'streetAddress', 'city', 'postalCode', 'country'];
    for (const field of requiredFields) {
      if (!address[field as keyof ShippingAddress]) {
        return { valid: false, error: `Shipping address field ${field} is required` };
      }
    }
    return { valid: true };
  }
}
```

这个详细的领域模型文档为AudioPhile电商平台提供了完整的业务建模，包含了所有核心领域的实体、值对象、领域服务和业务规则。这些模型将指导后续的技术实现和代码架构设计。