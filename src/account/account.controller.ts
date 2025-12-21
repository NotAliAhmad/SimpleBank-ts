import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AccountService } from './account.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';

@ApiTags('accounts')
@Controller('accounts')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @ApiOperation({
    summary: 'Create a new account',
    description:
      'Creates a new account for an existing customer. Validates that the customer exists before creating the account.',
  })
  @Post()
  @ApiBody({
    type: CreateAccountDto,
    description: 'Details required to create a new account for a customer',
  })
  async createAccount(@Body() account: CreateAccountDto) {
    return this.accountService.createAccount(account);
  }

  @ApiOperation({
    summary: 'Get all accounts',
    description: 'Retrieves a list of all accounts in the system.',
  })
  @Get()
  async getAccounts(account: CreateAccountDto) {
    return this.accountService.getAccounts();
  }

  @ApiOperation({
    summary: 'Get account by ID',
    description: 'Retrieves a single account by its unique identifier (UUID).',
  })
  @Get(`:id`)
  async getAccount(@Param('id') id: string) {
    return this.accountService.getAccounts();
  }

  @ApiOperation({
    summary: 'Disable account',
    description:
      'Updates the account status to inactive. The account will no longer be active for transactions.',
  })
  @Patch(`:id/disable`)
  @ApiBody({
    type: UpdateAccountDto,
    description: 'Payload used to toggle an account active/inactive',
  })
  async disableAccount(
    @Param('id') id: string,
    @Body() account: UpdateAccountDto,
  ) {
    return this.accountService.disableAccount(id, account);
  }

  @ApiOperation({
    summary: 'Withdraw money from account',
    description:
      'Subtracts money from the account balance. Requires the account ID and withdrawal amount.',
  })
  @Patch(`:id/withdraw`)
  async updateAccountwithdrawal(
    @Param('id') id: string,
    @Param('money') money: number,
    @Body() account: UpdateAccountDto,
  ) {
    return this.accountService.addBalance(id, money, account);
  }

  @ApiOperation({
    summary: 'Deposit money to account',
    description:
      'Adds money to the account balance. Requires the account ID and deposit amount.',
  })
  @Patch(`:id/deposit`)
  async updateAccountDeposit(
    @Param('id') id: string,
    @Param('money') money: number,
    @Body() account: UpdateAccountDto,
  ) {
    return this.accountService.subtractBalance(id, money, account);
  }

  @ApiOperation({
    summary: 'Delete account',
    description:
      'Permanently deletes an account by ID. This action cannot be undone.',
  })
  @Post(`:id/delete`)
  async deleteAccount(@Param('id') id: string) {
    return this.accountService.deleteAccount(id);
  }
}
