# Simple Bank Backend - TypeScript with NestJS

A comprehensive guide for building a simple bank application backend in TypeScript using NestJS, Prisma, and PostgreSQL.

## **Tech Stack**

1. **NestJS**: A progressive Node.js framework for building efficient and scalable server-side applications. It uses TypeScript and follows a modular architecture similar to Angular.
2. **PostgreSQL**: A powerful, open-source relational database with ACID compliance (perfect for financial transactions).
3. **Prisma**: A modern ORM (Object-Relational Mapping) tool that makes database access type-safe and easy.
4. **Jest**: A JavaScript testing framework for unit and integration tests.
5. **TypeScript**: A typed superset of JavaScript that compiles to plain JavaScript.

## **Architecture Pattern: Controller → Service → Repository → Database**

This is a layered architecture that separates concerns:

```
HTTP Request
    ↓
Controller (handles HTTP requests/responses)
    ↓
Service (contains business logic)
    ↓
Repository (handles database operations)
    ↓
Database (PostgreSQL via Prisma)
```

### **Layer Responsibilities**

1. **Controller Layer**
   - Receives HTTP requests
   - Validates request data (using DTOs - Data Transfer Objects)
   - Calls the appropriate service method
   - Returns HTTP responses
   - **Does NOT contain business logic**

2. **Service Layer**
   - Contains all business logic
   - Validates business rules (e.g., "can't transfer more than account balance")
   - Orchestrates multiple repository calls if needed
   - **Does NOT directly access the database**

3. **Repository Layer**
   - Abstracts database operations
   - Uses Prisma to interact with PostgreSQL
   - Provides simple methods like `create()`, `findById()`, `update()`
   - **Only handles data persistence, no business logic**

4. **Database Layer**
   - PostgreSQL database
   - Managed through Prisma schema and migrations

## **Project Structure**

```
simplebank-ts/
├── src/
│   ├── auth/
│   │   ├── auth.controller.ts      # Handles /auth/* routes
│   │   ├── auth.service.ts          # Business logic for auth
│   │   ├── auth.repository.ts       # Database operations for auth
│   │   ├── dto/                     # Data Transfer Objects
│   │   │   ├── register.dto.ts
│   │   │   └── login.dto.ts
│   │   └── auth.module.ts           # NestJS module
│   ├── accounts/
│   │   ├── accounts.controller.ts
│   │   ├── accounts.service.ts
│   │   ├── accounts.repository.ts
│   │   ├── dto/
│   │   │   ├── create-account.dto.ts
│   │   │   └── transfer.dto.ts
│   │   └── accounts.module.ts
│   ├── transactions/
│   │   ├── transactions.controller.ts
│   │   ├── transactions.service.ts
│   │   ├── transactions.repository.ts
│   │   ├── dto/
│   │   └── transactions.module.ts
│   ├── users/
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   ├── users.repository.ts
│   │   └── users.module.ts
│   ├── common/                       # Shared code
│   │   ├── decorators/              # Custom decorators
│   │   ├── filters/                 # Exception filters
│   │   ├── guards/                  # Auth guards
│   │   └── interceptors/            # Request/response interceptors
│   ├── config/                      # Configuration
│   │   └── database.config.ts
│   ├── prisma/                      # Prisma client setup
│   │   └── prisma.service.ts
│   └── main.ts                      # Application entry point
├── prisma/
│   ├── schema.prisma                # Database schema definition
│   └── migrations/                  # Database migration files
├── test/                            # Test files
│   ├── auth/
│   ├── accounts/
│   └── transactions/
├── .env                             # Environment variables (DO NOT COMMIT)
├── .env.example                     # Example env file
├── package.json
├── tsconfig.json                    # TypeScript configuration
└── jest.config.js                   # Jest configuration
```

## **Step-by-Step Setup Guide**

### **Step 1: Install Prerequisites**

1. **Install Node.js** (v18 or higher)
   - Download from https://nodejs.org/
   - Verify: `node --version` and `npm --version`

2. **Install PostgreSQL**
   - macOS: `brew install postgresql@15` or download from https://www.postgresql.org/download/
   - Start PostgreSQL: `brew services start postgresql@15`
   - Create a database: `createdb simplebank` (or use pgAdmin)

3. **Install NestJS CLI globally**
   ```bash
   npm install -g @nestjs/cli
   ```

### **Step 2: Initialize NestJS Project**

```bash
# Create new NestJS project
nest new simplebank-ts

# Navigate to project
cd simplebank-ts

# Install additional dependencies
npm install @prisma/client bcryptjs class-validator class-transformer @nestjs/jwt @nestjs/passport passport passport-jwt
npm install -D @types/bcryptjs @types/passport-jwt prisma
```

### **Step 3: Setup Prisma**

1. **Initialize Prisma**

   ```bash
   npx prisma init
   ```

   This creates:
   - `prisma/schema.prisma` - Database schema file
   - `.env` - Environment variables file

2. **Configure Database Connection**
   Edit `.env` file:

   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/simplebank?schema=public"
   ```

   Replace `username` and `password` with your PostgreSQL credentials.

3. **Define Database Schema**
   Edit `prisma/schema.prisma`:

   ```prisma
   generator client {
     provider = "prisma-client-js"
   }

   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }

   model User {
     id        String   @id @default(uuid())
     username  String   @unique
     email     String   @unique
     password  String   // hashed password
     createdAt DateTime @default(now())
     updatedAt DateTime @updatedAt
     accounts  Account[]
   }

   model Account {
     id        String   @id @default(uuid())
     userId    String
     balance   Decimal  @default(0) @db.Decimal(15, 2)
     currency  String   @default("USD")
     createdAt DateTime @default(now())
     updatedAt DateTime @updatedAt
     user      User     @relation(fields: [userId], references: [id])
     entries   Entry[]
   }

   model Transaction {
     id            String   @id @default(uuid())
     fromAccountId String?
     toAccountId   String
     amount        Decimal  @db.Decimal(15, 2)
     type          String   // "TRANSFER", "DEPOSIT", "WITHDRAWAL"
     createdAt     DateTime @default(now())
     fromAccount   Account? @relation("FromTransactions", fields: [fromAccountId], references: [id])
     toAccount     Account  @relation("ToTransactions", fields: [toAccountId], references: [id])
     entries       Entry[]
   }

   model Entry {
     id            String      @id @default(uuid())
     accountId     String
     transactionId String
     amount        Decimal     @db.Decimal(15, 2) // positive for credit, negative for debit
     createdAt     DateTime    @default(now())
     account       Account     @relation(fields: [accountId], references: [id])
     transaction   Transaction @relation(fields: [transactionId], references: [id])
   }
   ```

4. **Create Database and Run Migrations**

   ```bash
   # Generate Prisma Client
   npx prisma generate

   # Create database migration
   npx prisma migrate dev --name init

   # (Optional) Open Prisma Studio to view database
   npx prisma studio
   ```

### **Step 4: Create Prisma Service**

Create `src/prisma/prisma.service.ts`:

```typescript
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
```

Create `src/prisma/prisma.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
```

### **Step 5: Understanding NestJS Modules**

A **Module** is a class annotated with `@Module()` decorator. It organizes related code:

- `providers`: Services that can be injected (dependency injection)
- `controllers`: Controllers that handle routes
- `imports`: Other modules this module depends on
- `exports`: What this module makes available to other modules

Example module structure:

```typescript
@Module({
  imports: [PrismaModule], // Import PrismaModule to use PrismaService
  controllers: [AccountsController], // Register controller
  providers: [AccountsService, AccountsRepository], // Register service and repository
  exports: [AccountsService], // Export service so other modules can use it
})
export class AccountsModule {}
```

### **Step 6: Implementing the Repository Pattern**

**What is the Repository Pattern?**

- It's a design pattern that abstracts database operations
- Provides a simple interface for data access
- Makes it easy to swap databases or test without a real database

**Example Repository** (`accounts.repository.ts`):

```typescript
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Account, Prisma } from '@prisma/client';

@Injectable()
export class AccountsRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.AccountCreateInput): Promise<Account> {
    return this.prisma.account.create({ data });
  }

  async findById(id: string): Promise<Account | null> {
    return this.prisma.account.findUnique({ where: { id } });
  }

  async findByUserId(userId: string): Promise<Account[]> {
    return this.prisma.account.findMany({ where: { userId } });
  }

  async update(id: string, data: Prisma.AccountUpdateInput): Promise<Account> {
    return this.prisma.account.update({ where: { id }, data });
  }
}
```

**Key Points:**

- Repository methods are simple CRUD operations
- No business logic here
- Uses Prisma types for type safety
- Injectable so NestJS can manage it

### **Step 7: Implementing the Service Layer**

**Example Service** (`accounts.service.ts`):

```typescript
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { AccountsRepository } from './accounts.repository';
import { CreateAccountDto } from './dto/create-account.dto';

@Injectable()
export class AccountsService {
  constructor(private accountsRepository: AccountsRepository) {}

  async createAccount(userId: string, createAccountDto: CreateAccountDto) {
    // Business logic: validate, check rules, etc.
    if (createAccountDto.initialBalance < 0) {
      throw new BadRequestException('Initial balance cannot be negative');
    }

    return this.accountsRepository.create({
      userId,
      balance: createAccountDto.initialBalance,
      currency: createAccountDto.currency || 'USD',
    });
  }

  async getAccountBalance(accountId: string, userId: string) {
    const account = await this.accountsRepository.findById(accountId);

    if (!account) {
      throw new NotFoundException('Account not found');
    }

    // Business rule: users can only see their own accounts
    if (account.userId !== userId) {
      throw new BadRequestException('Unauthorized');
    }

    return { balance: account.balance };
  }
}
```

**Key Points:**

- Contains all business logic
- Uses repository for database operations
- Throws appropriate exceptions
- Validates business rules

### **Step 8: Implementing the Controller Layer**

**Example Controller** (`accounts.controller.ts`):

```typescript
import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('accounts')
@UseGuards(JwtAuthGuard) // Protect all routes with authentication
export class AccountsController {
  constructor(private accountsService: AccountsService) {}

  @Post()
  async createAccount(
    @Body() createAccountDto: CreateAccountDto,
    @GetUser() user: { userId: string }, // Custom decorator to get current user
  ) {
    return this.accountsService.createAccount(user.userId, createAccountDto);
  }

  @Get(':id/balance')
  async getBalance(
    @Param('id') accountId: string,
    @GetUser() user: { userId: string },
  ) {
    return this.accountsService.getAccountBalance(accountId, user.userId);
  }
}
```

**Key Points:**

- Handles HTTP requests/responses
- Uses DTOs for validation
- Uses guards for authentication
- Calls service methods
- Returns responses automatically (NestJS serializes)

### **Step 9: Creating DTOs (Data Transfer Objects)**

DTOs define the shape of data coming in/out of your API.

**Example DTO** (`dto/create-account.dto.ts`):

```typescript
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateAccountDto {
  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  initialBalance: number;

  @IsString()
  @IsOptional()
  currency?: string;
}
```

**Key Points:**

- Uses `class-validator` decorators for validation
- NestJS automatically validates DTOs if you enable validation globally
- Provides type safety

**Enable Validation in `main.ts`:**

```typescript
import { ValidationPipe } from '@nestjs/common';

app.useGlobalPipes(new ValidationPipe());
```

### **Step 10: Database Transactions**

For money transfers, you MUST use database transactions to ensure data consistency.

**Example in Service:**

```typescript
async transferMoney(fromAccountId: string, toAccountId: string, amount: number) {
  // Use Prisma transaction
  return this.prisma.$transaction(async (tx) => {
    // 1. Check from account has enough balance
    const fromAccount = await tx.account.findUnique({ where: { id: fromAccountId } });
    if (fromAccount.balance < amount) {
      throw new BadRequestException('Insufficient balance');
    }

    // 2. Create transaction record
    const transaction = await tx.transaction.create({
      data: {
        fromAccountId,
        toAccountId,
        amount,
        type: 'TRANSFER',
      },
    });

    // 3. Update balances (atomic operation)
    await tx.account.update({
      where: { id: fromAccountId },
      data: { balance: { decrement: amount } },
    });

    await tx.account.update({
      where: { id: toAccountId },
      data: { balance: { increment: amount } },
    });

    // 4. Create entries (double-entry bookkeeping)
    await tx.entry.createMany({
      data: [
        { accountId: fromAccountId, transactionId: transaction.id, amount: -amount },
        { accountId: toAccountId, transactionId: transaction.id, amount: amount },
      ],
    });

    return transaction;
  });
}
```

**Key Points:**

- `$transaction` ensures all operations succeed or all fail
- Critical for financial operations
- Prevents race conditions

### **Step 11: Authentication Setup**

1. **Create JWT Strategy** (`auth/strategies/jwt.strategy.ts`):

```typescript
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.JWT_SECRET,
    });
  }

  async validate(payload: any) {
    return { userId: payload.sub, username: payload.username };
  }
}
```

2. **Create Auth Guard** (`auth/guards/jwt-auth.guard.ts`):

```typescript
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
```

3. **Create GetUser Decorator** (`auth/decorators/get-user.decorator.ts`):

```typescript
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
```

### **Step 12: Testing with Jest**

**Example Test** (`accounts.service.spec.ts`):

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { AccountsService } from './accounts.service';
import { AccountsRepository } from './accounts.repository';

describe('AccountsService', () => {
  let service: AccountsService;
  let repository: AccountsRepository;

  // Mock repository
  const mockRepository = {
    create: jest.fn(),
    findById: jest.fn(),
    findByUserId: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AccountsService,
        {
          provide: AccountsRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<AccountsService>(AccountsService);
    repository = module.get<AccountsRepository>(AccountsRepository);
  });

  it('should create an account', async () => {
    const userId = 'user-123';
    const createDto = { initialBalance: 100, currency: 'USD' };
    const expectedAccount = {
      id: 'acc-123',
      userId,
      balance: 100,
      currency: 'USD',
    };

    mockRepository.create.mockResolvedValue(expectedAccount);

    const result = await service.createAccount(userId, createDto);

    expect(result).toEqual(expectedAccount);
    expect(mockRepository.create).toHaveBeenCalledWith({
      userId,
      balance: 100,
      currency: 'USD',
    });
  });
});
```

**Run Tests:**

```bash
npm test                    # Run all tests
npm test -- --watch        # Watch mode
npm test -- accounts       # Run specific test file
```

## **Core Features to Implement**

### **1. User Management (Auth Module)**

**Repository Methods:**

- `create(userData)` - Create new user
- `findByUsername(username)` - Find user by username
- `findByEmail(email)` - Find user by email
- `findById(id)` - Find user by ID

**Service Methods:**

- `register(registerDto)` - Hash password, create user
- `validateUser(username, password)` - Validate credentials
- `login(user)` - Generate JWT token

**Controller Routes:**

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and get JWT token

**Key Implementation Details:**

- Use `bcryptjs` to hash passwords: `bcrypt.hash(password, 10)`
- Use `bcrypt.compare(password, hash)` to verify passwords
- Use `@nestjs/jwt` to generate tokens
- Never return password hash in responses

### **2. Account Management (Accounts Module)**

**Repository Methods:**

- `create(accountData)` - Create account
- `findById(id)` - Find account by ID
- `findByUserId(userId)` - Find all user's accounts
- `update(id, data)` - Update account

**Service Methods:**

- `createAccount(userId, createAccountDto)` - Create new account
- `getAccountBalance(accountId, userId)` - Get balance (with authorization check)
- `listUserAccounts(userId)` - List all user's accounts

**Controller Routes:**

- `POST /accounts` - Create account (protected)
- `GET /accounts` - List user's accounts (protected)
- `GET /accounts/:id/balance` - Get account balance (protected)

### **3. Transactions (Transactions Module)**

**Repository Methods:**

- `create(transactionData)` - Create transaction
- `findById(id)` - Find transaction by ID
- `findByAccountId(accountId)` - Find all transactions for account
- `createEntry(entryData)` - Create entry (for double-entry bookkeeping)

**Service Methods:**

- `transferMoney(fromAccountId, toAccountId, amount, userId)` - Transfer money
- `deposit(accountId, amount, userId)` - Deposit money
- `withdraw(accountId, amount, userId)` - Withdraw money
- `getTransactionHistory(accountId, userId)` - Get transaction history

**Controller Routes:**

- `POST /transactions/transfer` - Transfer money (protected)
- `POST /transactions/deposit` - Deposit money (protected)
- `POST /transactions/withdraw` - Withdraw money (protected)
- `GET /transactions/:accountId` - Get transaction history (protected)

**Critical Implementation:**

- ALWAYS use database transactions (`$transaction`) for money operations
- Validate sufficient balance before transfers/withdrawals
- Implement double-entry bookkeeping (debit/credit entries)
- Check account ownership (users can only access their own accounts)

## **Key Principles**

1. **ACID Transactions**: Use Prisma `$transaction` for all money operations
2. **Double-Entry Bookkeeping**: Every transaction creates two entries (debit and credit)
3. **Balance Constraints**: Prevent negative balances (or implement overdraft limits)
4. **Idempotency**: Use unique transaction IDs to prevent duplicate operations
5. **Authorization**: Always verify users can only access their own data
6. **Input Validation**: Use DTOs with `class-validator` for all inputs
7. **Error Handling**: Use NestJS built-in exceptions (`NotFoundException`, `BadRequestException`, etc.)

## **Environment Variables**

Create `.env` file (and `.env.example`):

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/simplebank?schema=public"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Server
PORT=3000
NODE_ENV=development
```

**Important**: Never commit `.env` to git! Add it to `.gitignore`.

## **Development Workflow**

1. **Start PostgreSQL**: `brew services start postgresql@15`
2. **Run Migrations**: `npx prisma migrate dev`
3. **Generate Prisma Client**: `npx prisma generate` (runs automatically after migrations)
4. **Start Dev Server**: `npm run start:dev` (NestJS has hot-reload)
5. **Run Tests**: `npm test`
6. **View Database**: `npx prisma studio`

## **Common Commands**

```bash
# NestJS
nest generate module auth              # Generate module
nest generate controller auth          # Generate controller
nest generate service auth            # Generate service

# Prisma
npx prisma migrate dev                # Create and apply migration
npx prisma migrate deploy             # Apply migrations (production)
npx prisma generate                   # Generate Prisma Client
npx prisma studio                     # Open database GUI
npx prisma db seed                    # Seed database (if configured)

# Testing
npm test                              # Run tests
npm test -- --coverage               # Run tests with coverage
npm run test:e2e                     # Run end-to-end tests
```

## **Learning Resources**

1. **NestJS Documentation**: https://docs.nestjs.com/
   - Start with: Fundamentals → Overview
   - Then: Techniques → Database → Prisma

2. **Prisma Documentation**: https://www.prisma.io/docs
   - Start with: Getting Started
   - Then: Guides → Prisma Migrate

3. **PostgreSQL Tutorial**: https://www.postgresql.org/docs/current/tutorial.html

4. **Jest Documentation**: https://jestjs.io/docs/getting-started

5. **TypeScript Handbook**: https://www.typescriptlang.org/docs/handbook/intro.html

## **Development Tips**

1. **Start Small**: Begin with User registration/login, then accounts, then transactions
2. **Test as You Go**: Write tests for each feature as you build it
3. **Use TypeScript Strictly**: Let TypeScript catch errors at compile time
4. **Read Error Messages**: NestJS and Prisma provide helpful error messages
5. **Use Prisma Studio**: Visualize your data as you develop
6. **Follow the Pattern**: Controller → Service → Repository → Database (don't skip layers)
7. **Validate Everything**: Use DTOs and class-validator for all inputs
8. **Handle Errors Properly**: Use appropriate NestJS exceptions
9. **Use Transactions**: Always use `$transaction` for money operations
10. **Keep Secrets Safe**: Never commit `.env` file, use environment variables

## **Next Steps**

1. Set up the project structure
2. Configure Prisma and create database schema
3. Implement authentication (users, login, JWT)
4. Implement account management
5. Implement transactions with proper database transactions
6. Add comprehensive tests
7. Add error handling and validation
8. Document your API (consider Swagger/OpenAPI)

Good luck with your learning journey! Take it one step at a time, and don't hesitate to refer back to the documentation.
