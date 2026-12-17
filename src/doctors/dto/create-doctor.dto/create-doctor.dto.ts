import { IsEmail, IsInt, IsNotEmpty, IsString, Min } from "class-validator"

export class CreateDoctorDto {
    @IsString()
    @IsNotEmpty()
    name: string

    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    specialization: string

    @IsInt()
    @Min(0)
    experience: number;

    @IsString()
    @IsNotEmpty()
    city: string




}
