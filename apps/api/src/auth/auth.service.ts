import { randomBytes } from 'node:crypto';
import {
    ConflictException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { hashPassword, verifyPassword } from './password.js';
import { hashToken, SESSION_TTL_MS } from './session.js';

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService) { }

    async register(dto: RegisterDto) {
        const passwordHash = await hashPassword(dto.password);

        try {
            return await this.prisma.user.create({
                data: { email: dto.email.toLowerCase(), passwordHash },
                select: { id: true, email: true, createdAt: true },
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002'
            ) {
                throw new ConflictException('Email is already registered');
            }
            throw error;
        }
    }
    async login(dto: LoginDto) {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email.toLowerCase() },
        });
        const valid =
            user && (await verifyPassword(dto.password, user.passwordHash));

        if (!user || !valid) {
            throw new UnauthorizedException('Invalid email or password');
        }

        await this.prisma.session.deleteMany({
            where: { expiresAt: { lt: new Date() } },
        });

        const token = randomBytes(32).toString('base64url');

        await this.prisma.session.create({
            data: {
                id: hashToken(token),
                userId: user.id,
                expiresAt: new Date(Date.now() + SESSION_TTL_MS),
            },
        });

        return { token, user: { id: user.id, email: user.email } };
    }

    async findUserByToken(token: string) {
        const session = await this.prisma.session.findFirst({
            where: { id: hashToken(token), expiresAt: { gt: new Date() } },
            select: { user: { select: { id: true, email: true } } },
        });

        return session?.user ?? null;
    }

    async logout(token: string) {
        await this.prisma.session.deleteMany({ where: { id: hashToken(token) } });
    }
}