import { PrismaService } from 'src/lib/prisma.service';
import { Injectable } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class AccountRepository {
  constructor(private prisma: PrismaService) {}

  createAccount(data: Prisma.AccountCreateInput) {
    return this.prisma.account.create({ data });
  }

  getFirstAccount(where: Prisma.AccountWhereUniqueInput) {
    return this.prisma.account.findFirst({ where });
  }

  getAccounts(where: Prisma.AccountWhereInput) {
    return this.prisma.account.findMany({ where });
  }

  updateAccount(id: string, data: Prisma.AccountUpdateInput) {
    return this.prisma.account.update({
      where: { id },
      data,
    });
  }
}
