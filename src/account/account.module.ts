import { Module } from '@nestjs/common';
import { AccountController } from './account.controller';
import { AccountRepository } from './account.repository';
import { AccountService } from './account.service';
import { CustomersModule } from 'src/customer/customer.module';
import { CustomersRepository } from 'src/customer/customer.repository';

@Module({
  controllers: [AccountController],
  providers: [AccountService, AccountRepository],
  // importing the module allows me to use what the module exports so in this case
  // its the customers service and customers repository
  imports: [CustomersModule],
})
export class AccountModule {}
