import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class SimpleAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException(
        'Akses ditolak: Header Authorization Bearer token wajib disertakan.',
      );
    }

    const token = authHeader.split(' ')[1]?.trim();
    if (!token || token.length < 5) {
      throw new UnauthorizedException('Token autentikasi tidak valid.');
    }

    return true;
  }
}