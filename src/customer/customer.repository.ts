import { PrismaService } from 'src/lib/prisma.service';
import { Injectable } from '@nestjs/common';
import { Customer, Prisma } from '../generated/prisma/client';

@Injectable()
export class CustomerRepository {
  constructor(private prisma: PrismaService) {}

  createCustomer(data: Prisma.CustomerCreateInput) {
    return this.prisma.customer.create({ data });
  }

  getFirstCustomer(where: Prisma.CustomerWhereInput) {
    return this.prisma.customer.findFirst({ where });
  }

  getCustomers() {
    return this.prisma.customer.findMany({
      // select returns only results that have id and email populated
      select: { id: true, email: true },
    });
  }

  updateCustomer(id: string, data: Prisma.CustomerUpdateInput) {
    return this.prisma.customer.update({ where: { id }, data });
  }

  deleteCustomer(id: string) {
    return this.prisma.customer.delete({ where: { id } });
  }
}
