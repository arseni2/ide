import { PartialType } from '@nestjs/swagger';
import { RenameNoteDto } from './rename-note.dto';

export class UpdateNoteDto extends PartialType(RenameNoteDto) {}
