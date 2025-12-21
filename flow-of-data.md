Flow of Data

Full flow (one glance)
POST /customers
{
"email": "a@b.com",
"username": "alex",
"password": "secret"
}
↓
Controller (HTTP)
↓
CreateCustomerDto (validation)
↓
Service (business decisions)
↓
Repository (Prisma only)
↓
Database

In short:
Controllers translate HTTP
DTOs define allowed data
Services decide behavior
Repositories talk to Prisma

1️⃣ Controller (HTTP layer)

Job: receive HTTP + pass validated data to the service.

@Controller('customers')
export class CustomersController {
constructor(private readonly customersService: CustomersService) {}

@Post()
create(@Body() dto: CreateCustomerDto) {
return this.customersService.createCustomer(dto);
}
}

What’s happening:

- Receives JSON from the client
- Nest turns it into a CreateCustomerDto
- Validation runs
- Calls the service

What doesnt it do:
❌ No business logic
❌ No Prisma

2️⃣ DTO (API contract)

Job: define what the API is allowed to receive.

export class CreateCustomerDto {
email: string;
username: string;
password: string;
}

What’s happening

- Defines required fields
- Protects your API boundary

❌ No database types
❌ No logic

3️⃣ Service (business logic)

Job: decide what should happen with valid data.

@Injectable()
export class CustomersService {
constructor(
private readonly customerRepository: CustomerRepository,
) {}

async createCustomer(dto: CreateCustomerDto) {
// business logic would live here
// (e.g. hash password later)

    return this.customerRepository.createCustomer({
      email: dto.email,
      username: dto.username,
      password: dto.password,
    });

}
}

What’s happening

- Receives already-validated data
- Explicitly maps fields
- Calls the repository

❌ No HTTP
❌ No Prisma queries

4️⃣ Repository (database boundary)

Job: talk to Prisma — nothing else.

@Injectable()
export class CustomerRepository {
constructor(private readonly prisma: PrismaService) {}

createCustomer(data: Prisma.CustomerCreateInput) {
return this.prisma.customer.create({ data });
}
}

What’s happening

Accepts clean data

Uses Prisma to persist it

❌ No validation
❌ No business rules

5️⃣ Prisma (ORM)

Job: turn objects into database rows.

prisma.customer.create({
data: {
email: 'test@example.com',
username: 'testuser',
password: 'hashed-password',
},
});

What’s happening

- Prisma validates types
- Generates SQL
- Talks to the DB

Nestjs modules:

What a module actually represents:
A module is a feature boundary.

It groups together:

- Controllers (HTTP)
- Services (business logic)
- Repositories (data access)
  That all belong to the same feature.

** providers create things
** exports share things
** imports consume shared things

Notes:
One domain / feature = one module

Examples:

CustomersModule, AuthModule, OrdersModule, PaymentsModule

If you’d explain it as:
  “This part of the app handles X”
That’s a module.
