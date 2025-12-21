import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomersModule } from './customer/customer.module';
import { PrismaModule } from './lib/prisma.module';
import { AccountModule } from './account/account.module';

@Module({
  imports: [CustomersModule, AccountModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
