# 系统架构设计与实现文档

## 1. 系统整体架构

### 1.1 架构概览

AudioPhile电商平台采用现代化的**微前端架构**，基于**领域驱动设计(DDD)**理念，实现高内聚、低耦合的系统设计。

```
┌─────────────────────────────────────────────────────────────────┐
│                        CDN / Edge Cache                         │
│                    (静态资源 + API缓存)                          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API Gateway                                │
│                 (路由 + 认证 + 限流 + 监控)                      │
└─────────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│  Product Service│  │  Order Service  │  │  User Service   │
│   (商品服务)     │  │   (订单服务)     │  │   (用户服务)     │
│                 │  │                 │  │                 │
│ - 商品管理       │  │ - 订单管理       │  │ - 用户管理       │
│ - 库存管理       │  │ - 支付处理       │  │ - 认证授权       │
│ - 分类管理       │  │ - 物流跟踪       │  │ - 地址管理       │
│ - 评价管理       │  │ - 退款处理       │  │ - 偏好设置       │
└─────────────────┘  └─────────────────┘  └─────────────────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Data Layer                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   PostgreSQL │  │     Redis     │  │   MongoDB    │          │
│  │   (主数据)    │  │   (缓存)      │  │   (日志)      │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

### 1.2 前端架构

```
┌─────────────────────────────────────────────────────────────────┐
│                        Browser                                  │
│                                                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │   Shell App     │  │  Product App    │  │   Cart App      │ │
│  │   (主应用)       │  │  (商品模块)      │  │  (购物车模块)    │ │
│  │                 │  │                 │  │                 │ │
│  │ - Layout        │  │ - ProductList   │  │ - CartView      │ │
│  │ - Navigation    │  │ - ProductDetail │  │ - Checkout      │ │
│  │ - Auth          │  │ - Search        │  │ - Payment       │ │
│  │ - Shared        │  │ - Category      │  │                 │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│                                                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │   User App      │  │   Order App     │  │  Marketing App  │ │
│  │   (用户模块)     │  │   (订单模块)     │  │  (营销模块)      │ │
│  │                 │  │                 │  │                 │ │
│  │ - Profile       │  │ - OrderHistory  │  │ - Campaigns     │ │
│  │ - Settings      │  │ - OrderDetail   │  │ - Promotions    │ │
│  │ - Addresses     │  │ - Tracking      │  │ - Coupons       │ │
│  │ - Reviews       │  │ - Returns       │  │                 │ │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                 Shared Kernel                                │ │
│  │  - Common Components   - State Management   - Utils         │ │
│  │  - Design System       - HTTP Client       - Types         │ │
│  │  - i18n               - Error Handling     - Analytics     │ │
│  └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. 技术栈详细设计

### 2.1 前端技术栈

#### **核心框架**
```typescript
{
  "framework": "React 18+",
  "language": "TypeScript 5.0+",
  "bundler": "Vite",
  "packageManager": "pnpm",
  
  "routing": {
    "library": "React Router v6",
    "strategy": "Code Splitting + Lazy Loading",
    "guards": "Route Guards (Auth, Roles)"
  },
  
  "stateManagement": {
    "global": "Zustand + React Query",
    "local": "React Hooks",
    "form": "React Hook Form + Zod",
    "server": "React Query (Data Fetching)"
  },
  
  "styling": {
    "framework": "Tailwind CSS",
    "components": "Headless UI + Radix UI",
    "animations": "Framer Motion",
    "icons": "Heroicons + Lucide React"
  },
  
  "internationalization": {
    "library": "i18next + react-i18next",
    "detection": "Browser + User Preference",
    "namespaces": "Feature-based"
  },
  
  "testing": {
    "unit": "Vitest + React Testing Library",
    "integration": "Playwright",
    "visual": "Chromatic",
    "coverage": "c8"
  }
}
```

#### **开发工具**
```typescript
{
  "codeQuality": {
    "linter": "ESLint + @typescript-eslint",
    "formatter": "Prettier",
    "typeCheck": "tsc --noEmit",
    "preCommit": "Husky + lint-staged"
  },
  
  "development": {
    "hotReload": "Vite HMR",
    "devTools": "React DevTools + Redux DevTools",
    "storybook": "Component Documentation",
    "apiMocking": "MSW (Mock Service Worker)"
  },
  
  "ciCd": {
    "platform": "GitHub Actions",
    "deployment": "Vercel + AWS S3",
    "monitoring": "Sentry + LogRocket",
    "performance": "Lighthouse CI"
  }
}
```

### 2.2 后端技术栈

#### **API层设计**
```typescript
{
  "architecture": "Domain-Driven Design",
  "pattern": "Clean Architecture + CQRS",
  
  "services": {
    "productService": {
      "framework": "Node.js + Express/Fastify",
      "database": "PostgreSQL + Redis",
      "orm": "Prisma",
      "validation": "Zod"
    },
    
    "orderService": {
      "framework": "Node.js + Express/Fastify",
      "database": "PostgreSQL",
      "messaging": "RabbitMQ/Kafka",
      "events": "Event Sourcing"
    },
    
    "userService": {
      "framework": "Node.js + Express/Fastify",
      "database": "PostgreSQL",
      "auth": "JWT + OAuth2",
      "security": "bcrypt + helmet"
    }
  },
  
  "infrastructure": {
    "containerization": "Docker + Kubernetes",
    "orchestration": "AWS EKS",
    "monitoring": "Prometheus + Grafana",
    "logging": "ELK Stack",
    "tracing": "Jaeger"
  }
}
```

---

## 3. 系统交互流程

### 3.1 用户购物流程

```mermaid
sequenceDiagram
    participant U as User
    participant S as Shell App
    participant P as Product App
    participant C as Cart App
    participant O as Order App
    participant API as API Gateway
    participant PS as Product Service
    participant CS as Cart Service
    participant OS as Order Service

    U->>S: 访问首页
    S->>P: 加载商品模块
    P->>API: 请求商品列表
    API->>PS: 获取商品数据
    PS-->>API: 返回商品
    API-->>P: 商品数据
    P-->>U: 展示商品列表
    
    U->>P: 查看商品详情
    P->>API: 请求商品详情
    API->>PS: 获取商品详情
    PS-->>API: 商品详情
    API-->>P: 商品详情数据
    P-->>U: 展示商品详情
    
    U->>P: 添加到购物车
    P->>C: 调用购物车服务
    C->>API: 添加商品到购物车
    API->>CS: 更新购物车
    CS-->>API: 购物车状态
    API-->>C: 返回结果
    C-->>P: 更新UI
    P-->>U: 显示成功提示
    
    U->>C: 进入购物车
    C->>API: 获取购物车数据
    API->>CS: 查询购物车
    CS-->>API: 购物车内容
    API-->>C: 返回数据
    C-->>U: 展示购物车
    
    U->>C: 点击结算
    C->>O: 跳转到订单模块
    O->>API: 创建订单
    API->>OS: 订单服务处理
    OS->>PS: 验证商品库存
    PS-->>OS: 库存确认
    OS->>CS: 清空购物车
    CS-->>OS: 确认清空
    OS-->>API: 订单创建成功
    API-->>O: 返回订单信息
    O-->>U: 显示订单确认页
```

### 3.2 微服务通信模式

```typescript
// 同步通信 (REST API)
interface ServiceCommunication {
  // 商品服务 → 订单服务
  productService: {
    validateProduct: (productId: string) => Promise<ProductValidation>;
    reserveInventory: (items: OrderItem[]) => Promise<InventoryReservation>;
    getProductDetails: (productIds: string[]) => Promise<Product[]>;
  };
  
  // 用户服务 → 订单服务
  userService: {
    getUserAddresses: (userId: string) => Promise<Address[]>;
    validateUser: (userId: string) => Promise<UserValidation>;
  };
  
  // 订单服务 → 支付服务
  paymentService: {
    processPayment: (paymentData: PaymentData) => Promise<PaymentResult>;
    refundPayment: (refundData: RefundData) => Promise<RefundResult>;
  };
}

// 异步通信 (事件驱动)
interface DomainEvents {
  // 订单事件
  orderEvents: {
    OrderCreated: (event: OrderCreatedEvent) => void;
    OrderPaid: (event: OrderPaidEvent) => void;
    OrderShipped: (event: OrderShippedEvent) => void;
    OrderCancelled: (event: OrderCancelledEvent) => void;
  };
  
  // 商品事件
  productEvents: {
    ProductUpdated: (event: ProductUpdatedEvent) => void;
    PriceChanged: (event: PriceChangedEvent) => void;
    StockLow: (event: StockLowEvent) => void;
  };
  
  // 用户事件
  userEvents: {
    UserRegistered: (event: UserRegisteredEvent) => void;
    UserLoggedIn: (event: UserLoggedInEvent) => void;
  };
}
```

---

## 4. 数据架构设计

### 4.1 数据库设计

#### **商品服务数据库**
```sql
-- 商品表
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    long_description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category_id UUID REFERENCES categories(id),
    rating DECIMAL(3,2) DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    image_url VARCHAR(500),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- 商品分类表
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    parent_id UUID REFERENCES categories(id),
    level INTEGER DEFAULT 1,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 商品评价表
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id),
    user_id UUID NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    comment TEXT,
    status VARCHAR(20) DEFAULT 'pending',
    helpful_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- 商品标签表
CREATE TABLE product_tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id),
    tag_type VARCHAR(20) NOT NULL,
    tag_text VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### **订单服务数据库**
```sql
-- 订单表
CREATE TABLE orders (
    id VARCHAR(50) PRIMARY KEY, -- 订单号
    user_id UUID NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    payment_status VARCHAR(20) DEFAULT 'pending',
    fulfillment_status VARCHAR(20) DEFAULT 'pending',
    total_amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    shipping_address_id UUID,
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- 订单项表
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id VARCHAR(50) REFERENCES orders(id),
    product_id UUID NOT NULL,
    product_snapshot JSONB NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT NOW()
);

-- 配送地址表
CREATE TABLE shipping_addresses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    street_address VARCHAR(255) NOT NULL,
    apartment VARCHAR(100),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100),
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(50) NOT NULL,
    phone VARCHAR(20),
    is_default BOOLEAN DEFAULT FALSE,
    address_type VARCHAR(20) DEFAULT 'shipping',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### 4.2 缓存策略

```typescript
// Redis缓存设计
interface CacheStrategy {
  // 商品缓存
  products: {
    productDetail: {
      key: `product:${id}`,
      ttl: 3600, // 1小时
      strategy: 'write-through'
    };
    
    productList: {
      key: `products:${category}:${filters}:${page}`,
      ttl: 1800, // 30分钟
      strategy: 'write-behind'
    };
    
    searchResults: {
      key: `search:${query}:${filters}`,
      ttl: 900, // 15分钟
      strategy: 'cache-aside'
    };
  };
  
  // 用户缓存
  users: {
    userProfile: {
      key: `user:${id}:profile`,
      ttl: 7200, // 2小时
      strategy: 'write-through'
    };
    
    userSessions: {
      key: `session:${token}`,
      ttl: 86400, // 24小时
      strategy: 'write-through'
    };
  };
  
  // 购物车缓存
  cart: {
    cartData: {
      key: `cart:${userId}`,
      ttl: 604800, // 7天
      strategy: 'write-through'
    };
  };
}
```

### 4.3 事件存储

```typescript
// 事件溯源设计
interface EventStore {
  // 订单事件流
  orderEvents: {
    streamId: `order-${orderNumber}`;
    events: DomainEvent[];
    
    // 事件类型
    EventTypes: {
      OrderCreated: OrderCreatedEvent;
      OrderConfirmed: OrderConfirmedEvent;
      OrderPaid: OrderPaidEvent;
      OrderShipped: OrderShippedEvent;
      OrderDelivered: OrderDeliveredEvent;
      OrderCancelled: OrderCancelledEvent;
      OrderReturned: OrderReturnedEvent;
    };
  };
  
  // 商品事件流
  productEvents: {
    streamId: `product-${productId}`;
    events: DomainEvent[];
    
    EventTypes: {
      ProductCreated: ProductCreatedEvent;
      ProductUpdated: ProductUpdatedEvent;
      PriceChanged: PriceChangedEvent;
      StockUpdated: StockUpdatedEvent;
      ReviewAdded: ReviewAddedEvent;
    };
  };
}

// 事件快照
interface EventSnapshot {
  streamId: string;
  version: number;
  data: any;
  timestamp: Date;
}
```

---

## 5. 安全架构设计

### 5.1 认证授权

```typescript
// JWT Token设计
interface JWTToken {
  // Access Token (短期)
  accessToken: {
    payload: {
      sub: string;        // 用户ID
      email: string;      // 用户邮箱
      roles: string[];    // 用户角色
      permissions: string[]; // 权限列表
      iat: number;        // 签发时间
      exp: number;        // 过期时间 (15分钟)
      jti: string;        // Token ID
    };
    
    header: {
      alg: 'RS256';       // 签名算法
      typ: 'JWT';         // Token类型
      kid: string;        // Key ID
    };
  };
  
  // Refresh Token (长期)
  refreshToken: {
    payload: {
      sub: string;        // 用户ID
      type: 'refresh';
      iat: number;        // 签发时间
      exp: number;        // 过期时间 (7天)
      jti: string;        // Token ID
    };
  };
}

// 权限控制
interface RBAC {
  roles: {
    CUSTOMER: ['product:read', 'cart:write', 'order:write'];
    ADMIN: ['product:write', 'user:write', 'order:read', 'analytics:read'];
    MODERATOR: ['review:write', 'review:delete'];
  };
  
  permissions: {
    'product:read': '查看商品信息';
    'product:write': '管理商品信息';
    'cart:write': '操作购物车';
    'order:write': '创建和管理订单';
    'order:read': '查看订单信息';
    'user:write': '管理用户信息';
    'review:write': '管理商品评价';
    'analytics:read': '查看数据分析';
  };
}
```

### 5.2 API安全

```typescript
// API安全配置
interface APISecurity {
  // Rate Limiting
  rateLimiting: {
    endpoints: {
      '/api/products': {
        windowMs: 15 * 60 * 1000, // 15分钟
        max: 1000,                // 最多1000请求
        skipSuccessfulRequests: false
      };
      
      '/api/auth/login': {
        windowMs: 15 * 60 * 1000,
        max: 5,                   // 防止暴力破解
        skipSuccessfulRequests: true
      };
      
      '/api/orders': {
        windowMs: 15 * 60 * 1000,
        max: 100,
        requiresAuth: true
      };
    };
  };
  
  // CORS配置
  cors: {
    origin: ['https://audiophile.com', 'https://www.audiophile.com'],
    credentials: true,
    optionsSuccessStatus: 200
  };
  
  // 安全头
  securityHeaders: {
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'";
    'X-Frame-Options': 'DENY';
    'X-Content-Type-Options': 'nosniff';
    'Referrer-Policy': 'strict-origin-when-cross-origin';
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()';
  };
}
```

### 5.3 数据加密

```typescript
// 数据加密策略
interface DataEncryption {
  // 传输加密
  transport: {
    protocol: 'TLS 1.3';
    certificateType: 'ECC';
    keyExchange: 'ECDHE';
    cipherSuites: ['TLS_AES_256_GCM_SHA384'];
  };
  
  // 存储加密
  storage: {
    database: {
      encryption: 'AES-256-GCM';
      keyRotation: 'every-90-days';
      fields: ['email', 'phone', 'address', 'payment_info'];
    };
    
    files: {
      encryption: 'AES-256-CBC';
      keyManagement: 'AWS KMS';
    };
  };
  
  // 敏感数据处理
  sensitiveData: {
    personalInfo: {
      masking: true;              // 部分掩码
      encryptionAtRest: true;
      encryptionInTransit: true;
    };
    
    paymentInfo: {
      tokenization: true;         // 令牌化
      pciCompliance: true;        // PCI DSS合规
    };
  };
}
```

---

## 6. 性能优化策略

### 6.1 前端性能优化

```typescript
// 代码分割策略
interface CodeSplitting {
  // 路由级分割
  routeBased: {
    home: () => import('./pages/HomePage'),
    product: () => import('./pages/ProductPage'),
    cart: () => import('./pages/CartPage'),
    checkout: () => import('./pages/CheckoutPage'),
    profile: () => import('./pages/ProfilePage')
  };
  
  // 组件级分割
  componentBased: {
    heavyComponent: () => import('./components/HeavyComponent'),
    adminPanel: () => import('./components/AdminPanel'),
    charts: () => import('./components/Charts')
  };
  
  // 第三方库分割
  vendorSplitting: {
    react: ['react', 'react-dom'],
    router: ['react-router-dom'],
    ui: ['@headlessui/react', 'framer-motion'],
    utils: ['lodash', 'date-fns']
  };
}

// 缓存策略
interface FrontendCaching {
  // Service Worker缓存
  serviceWorker: {
    staticAssets: {
      strategy: 'CacheFirst';
      cacheName: 'static-v1';
      maxAge: 30 * 24 * 60 * 60; // 30天
    };
    
    apiResponses: {
      strategy: 'NetworkFirst';
      cacheName: 'api-v1';
      maxAge: 5 * 60; // 5分钟
    };
  };
  
  // 内存缓存
  memoryCache: {
    productData: {
      ttl: 5 * 60 * 1000; // 5分钟
      maxSize: 100;        // 最多缓存100个商品
    };
    
    userData: {
      ttl: 30 * 60 * 1000; // 30分钟
      maxSize: 1;           // 只缓存当前用户
    };
  };
}
```

### 6.2 后端性能优化

```typescript
// 数据库优化
interface DatabaseOptimization {
  // 索引策略
  indexing: {
    products: [
      'CREATE INDEX idx_products_category ON products(category_id)',
      'CREATE INDEX idx_products_status ON products(status)',
      'CREATE INDEX idx_products_price ON products(price)',
      'CREATE INDEX idx_products_rating ON products(rating)',
      'CREATE INDEX idx_products_name ON products USING gin(to_tsvector(\'english\', name))'
    ];
    
    orders: [
      'CREATE INDEX idx_orders_user_id ON orders(user_id)',
      'CREATE INDEX idx_orders_status ON orders(status)',
      'CREATE INDEX idx_orders_created_at ON orders(created_at)',
      'CREATE INDEX idx_orders_total_amount ON orders(total_amount)'
    ];
  };
  
  // 查询优化
  queryOptimization: {
    pagination: 'cursor-based pagination';
    joins: 'use appropriate join types';
    n_plus_1: 'eager loading for related data';
    connection_pooling: 'max 20 connections per service';
  };
  
  // 分库分表
  sharding: {
    strategy: 'horizontal sharding by user_id';
    shard_count: 8;
    distribution: 'consistent hashing';
  };
}

// 缓存层优化
interface CacheOptimization {
  redis: {
    clustering: true;
    replication: true;
    persistence: 'RDB + AOF';
    memory_optimization: 'maxmemory-policy allkeys-lru';
    
    // 数据预热
    warmup: {
      strategy: 'lazy loading + background refresh';
      critical_data: 'popular products, user sessions';
      schedule: 'every 30 minutes';
    };
  };
  
  cdn: {
    provider: 'CloudFlare';
    caching_rules: {
      static_assets: '1 year';
      api_responses: '5 minutes';
      html_pages: '1 hour';
    };
    
    compression: 'gzip + brotli';
    image_optimization: 'webp + responsive images';
  };
}
```

---

## 7. 监控与可观测性

### 7.1 应用监控

```typescript
// 监控配置
interface Monitoring {
  // 应用性能监控 (APM)
  apm: {
    tool: 'Sentry';
    metrics: {
      response_time: 'p50, p95, p99';
      error_rate: 'by endpoint, by user';
      throughput: 'requests per second';
      cpu_usage: 'percentage';
      memory_usage: 'heap + non-heap';
    };
    
    alerts: {
      error_rate_threshold: 5; // 5%
      response_time_threshold: 2000; // 2s
      availability_threshold: 99.9; // 99.9%
    };
  };
  
  // 业务指标监控
  businessMetrics: {
    ecommerce: {
      conversion_rate: 'orders / sessions';
      cart_abandonment_rate: 'abandoned_carts / total_carts';
      average_order_value: 'revenue / orders';
      customer_lifetime_value: 'total_revenue / customers';
    };
    
    performance: {
      page_load_time: 'by page type';
      api_response_time: 'by endpoint';
      user_satisfaction: 'core web vitals';
    };
  };
  
  // 基础设施监控
  infrastructure: {
    tool: 'Prometheus + Grafana';
    metrics: {
      server: 'cpu, memory, disk, network';
      database: 'connections, queries, locks';
      cache: 'hit_rate, memory_usage, evictions';
      load_balancer: 'requests, response_time, errors';
    };
  };
}
```

### 7.2 日志管理

```typescript
// 日志配置
interface Logging {
  // 结构化日志
  structured: {
    format: 'JSON';
    fields: {
      timestamp: 'ISO 8601';
      level: 'DEBUG, INFO, WARN, ERROR';
      service: 'service name';
      trace_id: 'distributed tracing';
      user_id: 'user identifier';
      request_id: 'request identifier';
      message: 'log message';
      metadata: 'contextual data';
    };
  };
  
  // 日志级别策略
  levels: {
    development: 'DEBUG';
    staging: 'INFO';
    production: 'WARN';
  };
  
  // 日志聚合
  aggregation: {
    tool: 'ELK Stack (Elasticsearch + Logstash + Kibana)';
    retention: {
      error_logs: '90 days';
      access_logs: '30 days';
      debug_logs: '7 days';
    };
    
    parsing: {
      nginx_logs: 'access log format';
      application_logs: 'structured json';
      system_logs: 'syslog format';
    };
  };
}
```

### 7.3 分布式追踪

```typescript
// 链路追踪配置
interface Tracing {
  tool: 'Jaeger';
  
  spans: {
    http_request: {
      operation_name: 'HTTP {method} {path}';
      tags: ['http.method', 'http.url', 'http.status_code', 'user.id'];
    };
    
    database_query: {
      operation_name: 'db.{operation} {table}';
      tags: ['db.statement', 'db.type', 'db.user'];
    };
    
    cache_operation: {
      operation_name: 'cache.{operation} {key}';
      tags: ['cache.key', 'cache.hit', 'cache.ttl'];
    };
    
    external_service: {
      operation_name: 'external.{service}.{method}';
      tags: ['service.name', 'service.method', 'service.response_time'];
    };
  };
  
  sampling: {
    type: 'probabilistic';
    param: 0.1; // 10% sampling
    environment_specific: {
      development: 1.0, // 100%
      staging: 0.5,    // 50%
      production: 0.1   // 10%
    };
  };
}
```

---

## 8. 部署架构

### 8.1 容器化部署

```dockerfile
# 前端应用Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile
COPY . .
RUN pnpm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```dockerfile
# 后端服务Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile --production
COPY dist ./dist
COPY prisma ./prisma
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

### 8.2 Kubernetes部署

```yaml
# 前端部署配置
apiVersion: apps/v1
kind: Deployment
metadata:
  name: audiophile-frontend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: audiophile-frontend
  template:
    metadata:
      labels:
        app: audiophile-frontend
    spec:
      containers:
      - name: frontend
        image: audiophile/frontend:latest
        ports:
        - containerPort: 80
        resources:
          requests:
            memory: "128Mi"
            cpu: "100m"
          limits:
            memory: "256Mi"
            cpu: "200m"
---
apiVersion: v1
kind: Service
metadata:
  name: audiophile-frontend-service
spec:
  selector:
    app: audiophile-frontend
  ports:
  - port: 80
    targetPort: 80
  type: ClusterIP
```

### 8.3 CI/CD流水线

```yaml
# GitHub Actions配置
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'pnpm'
    - run: pnpm install --frozen-lockfile
    - run: pnpm run lint
    - run: pnpm run type-check
    - run: pnpm run test
    - run: pnpm run test:e2e

  build:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
    - uses: actions/checkout@v3
    - name: Build and push Docker image
      run: |
        docker build -t audiophile/frontend:${{ github.sha }} .
        docker push audiophile/frontend:${{ github.sha }}

  deploy:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
    - name: Deploy to Kubernetes
      run: |
        kubectl set image deployment/audiophile-frontend \
          frontend=audiophile/frontend:${{ github.sha }}
        kubectl rollout status deployment/audiophile-frontend
```

---

## 9. 技术债务与改进计划

### 9.1 当前技术债务

```typescript
interface TechnicalDebt {
  high_priority: {
    security: [
      'implement proper input validation',
      'add rate limiting to sensitive endpoints',
      'implement proper session management'
    ];
    performance: [
      'optimize database queries with proper indexing',
      'implement proper caching strategy',
      'add database connection pooling'
    ];
    reliability: [
      'add comprehensive error handling',
      'implement circuit breakers for external services',
      'add proper logging and monitoring'
    ];
  };
  
  medium_priority: {
    scalability: [
      'implement horizontal scaling for services',
      'add database sharding for large datasets',
      'implement message queue for async processing'
    ];
    maintainability: [
      'increase test coverage to 80%',
      'implement proper code documentation',
      'standardize API response formats'
    ];
  };
}
```

### 9.2 技术演进路线图

```typescript
interface TechRoadmap {
  phase_1: { // 1-3个月
    objectives: [
      'stabilize current architecture',
      'improve security and performance',
      'enhance monitoring and observability'
    ];
    deliverables: [
      'comprehensive security audit',
      'performance optimization',
      'monitoring dashboard',
      'CI/CD pipeline improvements'
    ];
  };
  
  phase_2: { // 3-6个月
    objectives: [
      'implement microservices architecture',
      'add real-time features',
      'enhance mobile experience'
    ];
    deliverables: [
      'service decomposition',
      'WebSocket implementation',
      'mobile app development',
      'PWA capabilities'
    ];
  };
  
  phase_3: { // 6-12个月
    objectives: [
      'implement AI/ML features',
      'expand to international markets',
      'optimize for scale'
    ];
    deliverables: [
      'recommendation engine',
      'multi-language support',
      'global CDN deployment',
      'advanced analytics platform'
    ];
  };
}
```

这个系统架构文档提供了AudioPhile电商平台完整的技术架构设计，从宏观架构到具体实现细节，为团队的技术决策和实施提供了清晰的指导。