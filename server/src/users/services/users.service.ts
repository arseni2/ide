import {Injectable} from '@nestjs/common';
import {CreateUserDto} from '../dto/create-user.dto';
import {PrismaService} from 'src/helpers/prisma/prisma.service';
import {JwtService} from "@nestjs/jwt";

@Injectable()
export class UsersService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService
    ) {
    }

    create(dto: CreateUserDto) {
        const user = this.prisma.user.create({
            data: dto
        })
        return user
    }

    findByUsername(username: string) {
        const users = this.prisma.user.findMany({
            where: {
                username: {
                    contains: username
                }
            }
        })

        return users
    }

    findOne(id: number) {
        return this.prisma.user.findUnique({
            where: {id}
        })
    }

    async auth(dto: CreateUserDto) {
        let user = await this.prisma.user.findUnique({
            where: {username: dto.username}
        })

        if (!user) {
            user = await this.create(dto)
        }

        const payload = { id: user.id }

        const token = await this.jwtService.signAsync(payload)

        return { token }
    }

    async me(userId: number) {
        return this.findOne(userId);
    }
}
