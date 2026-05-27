import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Minha API JP';
  }

  getText(): string {
    return "Meu grandioso teste :)";
  }
}
