# Learning Path for CurbWaste Backend

This guide is designed for developers who know Go and want to contribute to this TypeScript/NestJS codebase.

## 🎯 Core Technologies to Learn (Priority Order)

### 1. **TypeScript** (CRITICAL - Start Here)

**Why:** This entire codebase is written in TypeScript. You need to be comfortable with it.

**Key Concepts:**

- Type annotations and type inference
- Interfaces and types
- Generics (`<T>`)
- Decorators (`@Injectable()`, `@Controller()`, etc.)
- Async/await (similar to Go's goroutines but different)
- Promises (similar to Go channels but different)

**Resources:**

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- Focus on: Types, Interfaces, Classes, Decorators, Async/Await

**Go Comparison:**

- TypeScript interfaces ≈ Go interfaces
- TypeScript types ≈ Go type aliases
- `async/await` ≈ Go's goroutines but blocking (sequential)
- `Promise<T>` ≈ Go channels but for single values

---

### 2. **NestJS Framework** (CRITICAL)

**Why:** This is the core framework. It's similar to Spring Boot (Java) or Gin/Echo (Go) but uses decorators heavily.

**Key Concepts:**

- **Modules** (`@Module`) - Dependency injection containers
- **Controllers** (`@Controller`) - Handle HTTP requests (like Go handlers)
- **Services** (`@Injectable()`) - Business logic (like Go services)
- **Repositories** - Data access layer
- **Guards** (`@UseGuards`) - Authentication/authorization middleware
- **Middleware** - Request/response interceptors
- **Dependency Injection** - Constructor injection (similar to Go's dependency injection patterns)

**Architecture Pattern:**

```
Controller → Service → Repository → Database
```

**Resources:**

- [NestJS Documentation](https://docs.nestjs.com/)
- Start with: Controllers, Providers, Modules, Dependency Injection

**Go Comparison:**

- NestJS Controller ≈ Go HTTP handler function
- NestJS Service ≈ Go service struct with methods
- NestJS Module ≈ Go package with dependency management
- NestJS Guards ≈ Go middleware functions

---

### 3. **Prisma ORM** (CRITICAL)

**Why:** All database access uses Prisma. It's similar to GORM in Go.

**Key Concepts:**

- Schema definition (`.prisma` files)
- Prisma Client (generated TypeScript client)
- Queries: `findMany()`, `findFirst()`, `create()`, `update()`, `delete()`
- Relations (one-to-one, one-to-many, many-to-many)
- Migrations
- Transactions

**Resources:**

- [Prisma Documentation](https://www.prisma.io/docs)
- Focus on: Schema, Client API, Relations, Migrations

**Go Comparison:**

- Prisma ≈ GORM
- `prisma.user.findMany()` ≈ `db.Find(&users)`
- Prisma migrations ≈ GORM migrations

**Example from codebase:**

```typescript
// In a repository
const user = await this.prisma.user.findFirst({
  where: { id: userId },
  include: { company: true },
});
```

---

### 4. **PostgreSQL** (IMPORTANT)

**Why:** The database. You should understand SQL and relational concepts.

**Key Concepts:**

- SQL queries
- Joins
- Indexes
- Transactions
- JSON columns (used heavily in this codebase)

**Resources:**

- [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html)
- Focus on: Basic SQL, Joins, JSON operations

---

### 5. **Redis & Caching** (IMPORTANT)

**Why:** Used for caching and session management.

**Key Concepts:**

- Key-value storage
- TTL (time-to-live)
- Caching patterns
- Redis commands

**Resources:**

- [Redis Documentation](https://redis.io/docs/)
- Focus on: SET, GET, EXPIRE, basic patterns

---

### 6. **BullMQ (Job Queues)** (MODERATE)

**Why:** Used for background job processing.

**Key Concepts:**

- Job queues
- Workers
- Job scheduling
- Retries

**Resources:**

- [BullMQ Documentation](https://docs.bullmq.io/)

---

### 7. **Testing with Jest** (MODERATE)

**Why:** The codebase has extensive tests. You'll need to write/maintain them.

**Key Concepts:**

- Unit tests
- E2E tests
- Mocks and stubs
- Test factories (used heavily in this codebase)

**Resources:**

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- Look at existing tests in `/tests/` directory

---

## 📚 Codebase-Specific Patterns

### 1. **Repository Pattern**

Every entity has a repository class that handles database operations:

```typescript
// Example: UserRepository
export class UserRepository {
  constructor(private prisma: PrismaService) {}

  async getById(id: string) {
    return this.prisma.user.findFirst({ where: { id } });
  }
}
```

### 2. **Service Layer**

Business logic lives in services:

```typescript
@Injectable()
export class AuthService {
  constructor(
    private userRepository: UserRepository,
    private tokenCacheService: TokenCacheService,
  ) {}

  async loginUser(email: string) {
    // Business logic here
  }
}
```

### 3. **Controller Layer**

HTTP endpoints are defined in controllers:

```typescript
@Controller('api/v2/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() dto: LoginDto) {
    return this.authService.loginUser(dto.email);
  }
}
```

### 4. **DTOs (Data Transfer Objects)**

Used for request/response validation:

```typescript
export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}
```

### 5. **Guards & Middleware**

- **Guards**: Authentication/authorization (`@UseGuards(AuthGuard)`)
- **Middleware**: Request processing (logging, context, etc.)

### 6. **Error Handling**

Custom error classes with error codes:

```typescript
throw new ClientUnexpectedError({ message: 'User not found' });
```

---

## 🛠️ Development Setup

1. **Install Node.js 20.x** (see `package.json` engines)
2. **Install dependencies:** `npm install`
3. **Set up PostgreSQL & Redis:** `npm run docker-compose:local:up`
4. **Run migrations:** `npm run prisma:apply`
5. **Start dev server:** `npm run start:dev`

---

## 📖 Recommended Learning Order

### Week 1: Foundation

1. **TypeScript basics** (2-3 days)
   - Types, interfaces, classes
   - Async/await
   - Practice: Convert a simple Go program to TypeScript

2. **NestJS basics** (2-3 days)
   - Create a simple CRUD API
   - Understand modules, controllers, services
   - Practice: Build a todo API

3. **Prisma basics** (1-2 days)
   - Schema definition
   - Basic queries
   - Practice: Create a simple blog with users and posts

### Week 2: Intermediate

1. **Advanced NestJS** (2-3 days)
   - Guards, middleware, interceptors
   - Dependency injection patterns
   - Practice: Add auth to your todo API

2. **Prisma advanced** (1-2 days)
   - Relations
   - Transactions
   - Complex queries
   - Practice: Add relationships to your blog

3. **Testing** (1-2 days)
   - Jest basics
   - Mocking
   - Practice: Write tests for your todo API

### Week 3: Codebase-Specific

1. **Study this codebase** (3-4 days)
   - Read through `src/auth/` module (good starting point)
   - Understand the repository pattern
   - Understand error handling
   - Look at test files to understand patterns

2. **Make a small contribution** (1-2 days)
   - Fix a bug
   - Add a small feature
   - Write a test

---

## 🔍 Good Files to Study First

1. **`src/auth/auth.controller.ts`** - Simple controller example
2. **`src/auth/auth.service.ts`** - Service with business logic
3. **`src/auth/auth.module.ts`** - Module configuration
4. **`src/user/user.repository.ts`** - Repository pattern
5. **`tests/e2e/company/erase-data.service.spec.ts`** - E2E test example

---

## 💡 Key Differences from Go

| Go                                                     | TypeScript/NestJS                                |
| ------------------------------------------------------ | ------------------------------------------------ |
| `func handler(w http.ResponseWriter, r *http.Request)` | `@Get() async handler(@Body() dto: Dto)`         |
| `type User struct { ... }`                             | `interface User { ... }` or `class User { ... }` |
| `go func() { ... }()`                                  | `async function() { await ... }()`               |
| `chan T`                                               | `Promise<T>`                                     |
| `if err != nil { return err }`                         | `try/catch` or `await` (throws exceptions)       |
| Manual dependency injection                            | Constructor injection (automatic)                |
| `database/sql` or GORM                                 | Prisma Client                                    |

---

## 🎯 Practice Projects

1. **Simple REST API** (Week 1)
   - Users and Posts
   - CRUD operations
   - Basic authentication

2. **Todo App Backend** (Week 2)
   - Users, Todos, Categories
   - Relationships
   - Authentication & authorization
   - Tests

3. **Contribute to this codebase** (Week 3+)
   - Start with small bug fixes
   - Add tests
   - Implement small features

---

## 📝 Common Patterns in This Codebase

### 1. Repository Pattern

```typescript
@Injectable()
export class UserRepository {
  constructor(private prisma: PrismaService) {}

  async getById(id: string): Promise<User | null> {
    return this.prisma.user.findFirst({ where: { id } });
  }
}
```

### 2. Service with Repository

```typescript
@Injectable()
export class UserService {
  constructor(private userRepository: UserRepository) {}

  async getUser(id: string) {
    const user = await this.userRepository.getById(id);
    if (!user) throw new NotFoundError();
    return user;
  }
}
```

### 3. Controller with Service

```typescript
@Controller('api/v2/users')
export class UserController {
  constructor(private userService: UserService) {}

  @Get(':id')
  async getUser(@Param('id') id: string) {
    return this.userService.getUser(id);
  }
}
```

---

## 🚀 Quick Start Checklist

- [ ] Install Node.js 20.x
- [ ] Learn TypeScript basics (types, interfaces, async/await)
- [ ] Learn NestJS basics (modules, controllers, services)
- [ ] Learn Prisma basics (schema, queries)
- [ ] Set up local development environment
- [ ] Read through `src/auth/` module
- [ ] Run the test suite: `npm test`
- [ ] Make your first small change

---

## 📚 Additional Resources

- **NestJS Docs:** https://docs.nestjs.com/
- **TypeScript Handbook:** https://www.typescriptlang.org/docs/handbook/
- **Prisma Docs:** https://www.prisma.io/docs
- **Jest Docs:** https://jestjs.io/docs/getting-started
- **PostgreSQL Docs:** https://www.postgresql.org/docs/

---

## 💬 Tips

1. **Use TypeScript's type system** - It will catch many errors at compile time
2. **Read existing code** - This codebase has good patterns to follow
3. **Write tests** - The codebase has extensive tests; follow the patterns
4. **Ask questions** - The codebase is complex; don't hesitate to ask
5. **Start small** - Begin with small bug fixes before tackling large features

Good luck! 🎉
