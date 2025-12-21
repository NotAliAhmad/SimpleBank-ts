import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomersModule } from './customer/customer.module';
import { PrismaModule } from './lib/prisma.module';

@Module({
  imports: [CustomersModule,PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
