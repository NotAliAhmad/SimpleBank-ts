import { Injectable } from '@nestjs/common';
import { CustomerRepository } from './customer.repository';
import { CreateCustomerDto } from './create-customer.dto';

@Injectable()
export class CustomersService {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async createCustomer(customer: CreateCustomerDto) {
    return this.customerRepository.createCustomer(customer);
  }
}
