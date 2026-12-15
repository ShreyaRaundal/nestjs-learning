import { IsString, IsNotEmpty, IsEmail, IsInt, Min, Max } from 'class-validator';
export class CreatePatientDto {
    @IsString()
    @IsNotEmpty()
    firstName: string;

    @IsString()
    @IsNotEmpty()
    lastName: string;
    @IsEmail()
    email: string;

    @IsInt()
    @Min(3)
    @Max(50)
    age: number;

    @IsString()
    @IsNotEmpty()
    gender: string;

    @IsString()
    @IsNotEmpty()
    city: string;

}