import {
    IsString,
    IsEmail,
    IsInt,
    IsNotEmpty,
    Min,
    Max,
} from 'class-validator';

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
    @Min(1)
    @Max(120)
    age: number;

    @IsString()
    gender: string;

    @IsString()
    city: string;
}