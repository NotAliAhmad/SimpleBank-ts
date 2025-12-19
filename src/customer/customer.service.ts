import { PrismaService } from "src/lib/prisma.service";
import { Injectable } from '@nestjs/common';
import { Customer, Prisma } from '../generated/prisma/client';


@Injectable()
export class CustomersService {
    constructor(private prisma: PrismaService) {}

    async customer(customerWhereUniqueInput: Prisma.CustomerWhereUniqueInput,
    ): Promise <Customer | null>{
        return this.prisma.customer.findUnique({
            where: customerWhereUniqueInput,
        });
    }

}