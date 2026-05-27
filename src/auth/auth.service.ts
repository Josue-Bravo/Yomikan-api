import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { LoginAuthDto } from './dto/Login-auth.dto';
import * as bcrypt from 'bcrypt';



@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService
  ) { }

  async login(dto: LoginAuthDto) {
    const user = await this.userService.findByEmail(dto.email)

    if (!user) {
      throw new UnauthorizedException('Email ou senha inválidos');
    }

    const isPasswordValid = await bcrypt.compare(
      dto.password,
      user.password
    )

    if (!isPasswordValid) {
      throw new UnauthorizedException(
        'Email ou senha inválidos'
      );
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role
    };

    const access_token = await this.jwtService.signAsync(payload);

    return {
      access_token
    }
  }
}
