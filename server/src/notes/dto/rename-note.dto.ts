import {ApiProperty} from "@nestjs/swagger";

export class RenameNoteDto {
    @ApiProperty()
    title: string;

    @ApiProperty({nullable: true})
    code?: string;
}
