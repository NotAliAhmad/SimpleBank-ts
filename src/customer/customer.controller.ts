
import { CustomersService } from './customer.service';
import { getPrismaClientClass } from 'src/generated/prisma/internal/class';
import { Body, Get } from '@nestjs/common';
import { CreateCustomerDto } from './create-customer.dto';

export class CustomerController {
  constructor(private readonly customerService: CustomersService) {}

@Get()
async create(@Body() createCustomerDto:CreateCustomerDto){
    this.customerService.createCustomer(createCustomerDto)
}


}
