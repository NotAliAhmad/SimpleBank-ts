import { IsBoolean, IsString } from 'class-validator';

export class CreateAccountDto {
  @IsString()
  customerId: string;

  @IsString()
  currency: string;

  @IsString()
  accountType: string;

  @IsBoolean()
  isActive: boolean;
}
