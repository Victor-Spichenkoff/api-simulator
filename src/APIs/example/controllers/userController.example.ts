import {Body, Controller, Get, Post, Query, Route, Tags,} from "tsoa";
import {userServiceExample} from "../services/userService.example.js";
import type {ErrorExample} from "../entities/dtos.example.js";
import type {
    CreateUserExample,
    UserResponseExample,

} from "../entities/user.example.js";


@Route("example/users")
@Tags('Example')
export class UserControllerExample extends Controller {
    @Get("/{id}")
    public async getUserById(
        id: number,
    ): Promise<UserResponseExample> {
        return userServiceExample.getById(id)
    }


    @Post("/")
    public async createUser(
        @Body() body: CreateUserExample,
        @Query("vss_isError") isError?: boolean,
    ): Promise<UserResponseExample |  ErrorExample> {
        if (isError)
            this.setStatus(400);
        return userServiceExample.post(body, isError)
    }
}
