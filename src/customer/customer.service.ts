import { ConflictException, Injectable } from '@nestjs/common';
import { CustomersRepository } from './customer.repository';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomersService {
  constructor(private readonly customerRepository: CustomersRepository) {}

  async createCustomer(customer: CreateCustomerDto) {
    const existingCustomer = await this.findByEmail(customer.email);
    if (existingCustomer) {
      throw new ConflictException('email already exists');
    }

    return this.customerRepository.createCustomer({
      email: customer.email,
      username: customer.username,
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
      updatedAt: new Date(),
    });
  }

  async deleteCustomer(id: string) {
    return this.customerRepository.deleteCustomer(id);
  }

  async findByEmail(email: string) {
    return this.customerRepository.getFirstCustomer({ email });
  }
}
