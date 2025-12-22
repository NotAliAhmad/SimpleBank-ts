import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from 'class-validator';


export class CreateCustomerDto {
  @ApiProperty({example: '111a4064-c5e3-4ace-a576-44cbce081a91'})
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  email: string;

  @ApiProperty({example: 'someusernam22'})
  @IsString()
  username: string;

  @ApiProperty({example: 'somepassword22'})
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(72)
  password: string;
}
