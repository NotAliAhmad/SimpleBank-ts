import { ConflictException, Injectable } from '@nestjs/common';
import { AccountRepository } from './account.repository';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
import { CustomersRepository } from 'src/customer/customer.repository';

@Injectable()
export class AccountService {
  constructor(
    private accountRepository: AccountRepository,
    private customerRepository: CustomersRepository,
  ) {}

  async createAccount(account: CreateAccountDto) {
    // look up if customer exists
    const id = account.customerId;
    const myCustomer = await this.customerRepository.getFirstCustomer({ id });

    if (!myCustomer) {
      throw new ConflictException("Customer doesn't exists");
    }
    return this.accountRepository.createAccount({
      accountType: account.accountType,
      isActive: true,
      customer: {
        connect: { id: myCustomer.id },
      },
    });
  }

  async getAccount(id: string) {
    this.accountRepository.getAccountsbyID(id);
  }

  async getAccounts() {
    return this.accountRepository.getAccounts();
  }

  async disableAccount(id: string, UpdateAccountDto: UpdateAccountDto) {
    return this.accountRepository.updateAccount(id, {
      isActive: UpdateAccountDto.isActive,
    });
  }

  async addBalance(
    id: string,
    money: number,
    UpdateAccountDto: UpdateAccountDto,
  ) {
    return this.accountRepository.updateAccount(id, {
      balance: UpdateAccountDto.balance - money,
    });
  }

  async subtractBalance(
    id: string,
    money: number,
    UpdateAccountDto: UpdateAccountDto,
  ) {
    return this.accountRepository.updateAccount(id, {
      balance: UpdateAccountDto.balance - money,
    });
  }

  async deleteAccount(id: string) {
    return this.accountRepository.deleteAccount(id);
  }
}
