import { Injectable } from '@nestjs/common';
import { CustomerRepository } from './customer.repository';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomersService {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async createCustomer(customer: CreateCustomerDto) {
    return this.customerRepository.createCustomer({
      email: customer.email,
      username: customer.email,
      password: customer.password,
    });
  }

  async getCustomer(id: string) {
    return this.customerRepository.getFirstCustomer({ id });
  }

  async getCustomers() {
    return this.customerRepository.getCustomers();
  }

  async updateCustomer(id: string, customer: UpdateCustomerDto) {
    return this.customerRepository.updateCustomer(id, {
      email: customer.email,
      password: customer.password,
      updatedAt: customer.updatedAt,
    });
  }

  async deleteCustomer(id: string) {
    return this.customerRepository.deleteCustomer(id);
  }
}
