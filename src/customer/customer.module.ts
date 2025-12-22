import { Module } from '@nestjs/common';
import { CustomersRepository } from './customer.repository';
import { CustomersService } from './customer.service';
import { CustomersController } from './customer.controller';

@Module({
  controllers: [CustomersController],
  providers: [CustomersService, CustomersRepository],
  // export these so other files can use it
  exports: [CustomersRepository, CustomersService],
})
export class CustomersModule {}
