import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/lib/prisma.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class AccountRepository {
  constructor(private prisma: PrismaService) {}

  createAccount(data: Prisma.AccountCreateInput) {
    return this.prisma.account.create({ data });
  }

  getFirstAccount(filter: Prisma.AccountWhereUniqueInput) {
    return this.prisma.account.findUnique({ where: filter });
  }

  getAccountsbyID(id: string) {
    return this.prisma.account.findUnique({ where: { id } });
  }

  getAccounts() {
    return this.prisma.account.findMany();
  }

  updateAccount(id: string, data: Prisma.AccountUpdateInput) {
    return this.prisma.account.update({
      where: { id },
      data,
    });
  }

  deleteAccount(id: string) {
    return this.prisma.account.delete({
      where: { id },
    });
  }
}
