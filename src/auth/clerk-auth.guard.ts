import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { clerkClient } from '@clerk/clerk-sdk-node';

@Injectable()
export class ClerkAuthGuard implements CanActivate {
  private readonly logger = new Logger(ClerkAuthGuard.name);

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const request = context.switchToHttp().getRequest();

    // 1. Check for the Authorization Header
    // It should look like: "Bearer <token_string>"
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const token = request.headers.authorization?.split(' ')[1];

    if (!token) {
      this.logger.warn('No token provided');
      throw new UnauthorizedException('Please log in first');
    }

    try {
      // 2. Verify the Token with Clerk
      // This checks: Is it fake? Is it expired? Is it from our app?
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const payload = await clerkClient.verifyToken(token);

      // 3. Attach the REAL User ID to the request
      // Now the Controller can trust this value
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      request.user = {
        id: payload.sub, // 'sub' is the Clerk User ID (e.g., user_2pX...)
        // Note: Standard Clerk Session Tokens do not include the email address by default.
        // You would need to customize the session token in the Clerk Dashboard to include it.
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
        email: (payload as any).email,
      };

      return true;
    } catch (err: any) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      if (err?.reason === 'jwk-remote-missing') {
        this.logger.error(
          'Configuration Error: The token was signed by a different Clerk instance than the one configured in this backend. Check your CLERK_SECRET_KEY.',
        );
      }
      this.logger.error('Token verification failed', err);
      throw new UnauthorizedException('Invalid Session');
    }
  }
}
