import { IsBoolean, Min } from 'class-validator';

export class UpdateAccountDto {
  @IsBoolean()
  isActive: boolean;

  @Min(0)
  balance: number;
}
