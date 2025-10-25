import { ApiProperty } from '@nestjs/swagger';
import { CreateUserDto } from '../../users/dto/create-user.dto';

export class RegisterDto extends CreateUserDto {
  @ApiProperty({
    example: 'StrongP@ssw0rd',
    description: 'Password confirmation',
  })
  confirmPassword: string;
}

