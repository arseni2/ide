import {Body, Controller, Delete, Get, Param, Patch, Post, UseGuards} from '@nestjs/common';
import {NotesService} from '../services/notes.service';
import {RenameNoteDto} from '../dto/rename-note.dto';
import {UpdateNoteDto} from '../dto/update-note.dto';
import {AuthGuard} from "../../users/guard/Auth.guard";
import {CurrentUserId} from "../../users/decorators/GetUserId.decorator";

@Controller('notes')
export class NotesController {
    constructor(
        private readonly notesService: NotesService
    ) {
    }

    @UseGuards(AuthGuard)
    @Post()
    create(@CurrentUserId() id: number, @Body() dto: RenameNoteDto) {
        return this.notesService.create(id, dto);
    }

    @Get()
    findAllOfUser(@CurrentUserId() id: number) {
        return this.notesService.findAllOfUser(id);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.notesService.findOne(+id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateNoteDto: UpdateNoteDto) {
        return this.notesService.update(+id, updateNoteDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.notesService.remove(+id);
    }
}
