
import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) { }

    @Post()
    create(@Body() body: {
        name: string;
        email: string;
        password: string;
        role?: 'ADMIN' | 'DOCTOR' | 'PATIENT';
    }) {
        return this.usersService.create(body);
    }
}
