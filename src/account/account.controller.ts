import { Controller, Get, Param, Post } from '@nestjs/common';
import { AccountService } from './account.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';

@Controller('accounts')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Post()
  async createAccount(account: CreateAccountDto) {
    return this.accountService.createAccount(account);
  }

  @Get()
  async getAccounts(account: CreateAccountDto) {
    return this.accountService.getAccounts();
  }

  @Get(`:id`)
  async getAccount(@Param('id') id: string) {
    return this.accountService.getAccounts();
  }

  @Post(`:id`)
  async disableAccount(@Param('id') id: string, account: UpdateAccountDto) {
    return this.accountService.disableAccount(id, account);
  }

  @Post(`:id`)
  async updateAccountwithdrawal(
    @Param('id') id: string,
    @Param('money') money: number,
    account: UpdateAccountDto,
  ) {
    return this.accountService.addBalance(id, money, account);
  }

  @Post(`:id`)
  async updateAccountDeposit(
    @Param('id') id: string,
    @Param('money') money: number,
    account: UpdateAccountDto,
  ) {
    return this.accountService.subtractBalance(id, money, account);
  }

  @Post(`:id`)
  async deleteAccount(@Param('id') id: string) {
    return this.accountService.deleteAccount(id);
  }
}
