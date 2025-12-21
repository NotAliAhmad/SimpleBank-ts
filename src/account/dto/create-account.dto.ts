import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString } from 'class-validator';

export class CreateAccountDto {
  @ApiProperty({ example: '111a4064-c5e3-4ace-a576-44cbce081a91' })
  @IsString()
  customerId: string;

  @ApiProperty({ example: 'USD' })
  @IsString()
  currency: string;

  @ApiProperty({ example: 'checking' })
  @IsString()
  accountType: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  isActive: boolean;
}
