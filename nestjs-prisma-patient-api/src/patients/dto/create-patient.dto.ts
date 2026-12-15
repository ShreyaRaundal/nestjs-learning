import {
    IsString,
    IsNotEmpty,
    IsEmail,
    IsInt,
    Min,
    Max,
    Length,
    IsIn,
} from 'class-validator';


export class CreatePatientDto {
    @IsString()
    @IsNotEmpty()
    @Length(2, 50)
    name: string;

    @IsEmail()
    email!: string;

    @IsInt()
    @Min(1)
    @Max(120)
    age!: number;

    @IsString()
    @IsNotEmpty()
    @Length(2, 50)
    city!: string;

    @IsString()
    @IsIn(['MALE', 'FEMALE', 'OTHER'])
    gender!: string;
}