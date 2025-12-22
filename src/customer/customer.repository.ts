import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/lib/prisma.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class CustomersRepository {
  constructor(private prisma: PrismaService) {}

  createCustomer(customerData: Prisma.CustomerCreateInput) {
    return this.prisma.customer.create({ data: customerData });
  }

  getFirstCustomer(filter: Prisma.CustomerWhereUniqueInput) {
    return this.prisma.customer.findUnique({ where: filter });
  }

  getCustomer(where: Prisma.CustomerWhereInput) {
    return this.prisma.customer.findFirst({ where });
  }

  getCustomers() {
    return this.prisma.customer.findMany({
      // select returns only results that have id and email populated
      select: { id: true, email: true },
    });
  }

  updateCustomer(id: string, data: Prisma.CustomerUpdateInput) {
    return this.prisma.customer.update({
      where: { id },
      data,
    });
  }

  deleteCustomer(id: string) {
    return this.prisma.customer.delete({ where: { id } });
  }
}
