import { Controller, Post, Body } from '@nestjs/common';

@Controller()
export class AppController {

  @Post('login')
  login(@Body() body: any) {
    const { email, password } = body;

    // usuário fake (para teste)
    if (email === 'admin@test.com' && password === '123') {
      return {
        success: true,
        token: 'fake-token-123'
      };
    }

    return {
      success: false,
      message: 'Credenciais inválidas'
    };
  }
}