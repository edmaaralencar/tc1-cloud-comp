import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('/health')
  getHello(): string {
    return 'UP';
  }

  @Get('')
  getHelloWorld(): string {
    return 'Hello World!';
  }
}
