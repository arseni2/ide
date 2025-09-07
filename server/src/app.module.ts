import {Module} from '@nestjs/common';
import {UsersModule} from './users/users.module';
import {NotesModule} from './notes/notes.module';
import {JwtModule} from "@nestjs/jwt";
import * as process from "node:process";

@Module({
    imports: [
        UsersModule,
        NotesModule,
        JwtModule.register({
            global: true,
            secret: process.env.JWT_SECRET,
            signOptions: { expiresIn: '30d' },
        }),
    ],
    controllers: [],
    providers: [],
})
export class AppModule {
}
