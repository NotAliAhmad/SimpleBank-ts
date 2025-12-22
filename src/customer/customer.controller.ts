import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CustomersService } from './customer.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@ApiTags('customers')
@Controller('customers')
export class CustomersController {
  constructor(private readonly customerService: CustomersService) {}

  @ApiOperation({
    summary: 'Create a new customer',
    description:
      'Creates a new customer account with email, username, and password. Validates that email and username are unique.',
  })
  @Post()
  @ApiBody({type: CreateCustomerDto,
    description:
    'Details required to create a new customer',
  })
  async create(@Body() createCustomerDto: CreateCustomerDto) {
    return await this.customerService.createCustomer(createCustomerDto);
  }

  @ApiOperation({
    summary: 'Get all customers',
    description:
      'Retrieves a list of all customers. Returns only id and email fields for each customer.',
  })
  @Get()
  async getCustomers() {
    return this.customerService.getCustomers();
  }

  @ApiOperation({
    summary: 'Get customer by ID',
    description:
      'Retrieves a single customer by their unique identifier (UUID).',
  })
  @Get(`:id`)
  async getCustomer(@Param('id') id: string) {
    return this.customerService.getCustomer(id);
  }

  @ApiOperation({
    summary: 'Update customer',
    description:
      'Updates an existing customer. Username cannot be changed. Email and password can be updated.',
  })
  @Patch(`:id`)
  @ApiBody({
    type: UpdateCustomerDto,
    description: 'Fields allowed when updating an existing customer',
  })
  async updateCustomer(
    @Param('id') id: string,
    @Body() updateCustomerDto: UpdateCustomerDto,
  ) {
    return this.customerService.updateCustomer(id, updateCustomerDto);
  }

  @ApiOperation({
    summary: 'Delete customer',
    description:
      'Permanently deletes a customer account by ID. This action cannot be undone.',
  })
  @Delete(`:id`)
  async deleteCustomer(@Param('id') id: string) {
    return this.customerService.deleteCustomer(id);
  }
}
