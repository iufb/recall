import { Controller, Get } from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get('me')
  async getMe() {
    return {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
    };
  }
}
