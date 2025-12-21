import { Module } from '@nestjs/common';
import { CustomerRepository } from './customer.repository';
import { CustomersService } from './customer.service';
import { CustomersController } from './customer.controller';

@Module({
  controllers: [CustomersController],
  providers: [CustomersService, CustomerRepository],
})
export class CustomersModule {}
