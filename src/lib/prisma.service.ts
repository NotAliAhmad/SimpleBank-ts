import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    require('dotenv').config();
    // adater lets u work with other dbs
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    });
    console.log(process.env.DATABASE_URL);
    super({ adapter });
  }
}
