import { ApiProperty } from '@nestjs/swagger';

export class UpdateCustomerDto {
  @ApiProperty({ example: 'newemail@example.com' })
  email: string;

  @ApiProperty({ example: 'newpassword123' })
  password: string;
}
