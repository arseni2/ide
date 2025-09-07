import {Injectable} from '@nestjs/common';
import {RenameNoteDto} from '../dto/rename-note.dto';
import {UpdateNoteDto} from '../dto/update-note.dto';
import {PrismaService} from "../../helpers/prisma/prisma.service";

@Injectable()
export class NotesService {
    constructor(
        private readonly prismaService: PrismaService
    ) {
    }

    async create(userId: number, dto: RenameNoteDto) {
        return this.prismaService.note.create({
            data: {
                name: dto.title,
                code: dto.code || "",
                user: {
                    connect: {
                        id: userId,
                    }
                }
            }
        })
    }

    findAllOfUser(userId: number) {
        return this.prismaService.note.findMany({
            where: {
                user: {
                    is: {
                        id: userId
                    }
                } as any
            }
        });
    }

    findOne(id: number) {
        return this.prismaService.note.findFirst({
            where: {id}
        })
    }

    update(id: number, dto: UpdateNoteDto) {
        return this.prismaService.note.update({
            where: {id},
            data: dto
        })
    }

    remove(id: number) {
        return this.prismaService.note.delete({
            where: {id}
        })
    }
}
