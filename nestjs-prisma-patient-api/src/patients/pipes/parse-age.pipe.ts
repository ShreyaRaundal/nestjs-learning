import {
    Injectable,
    PipeTransform,
    BadRequestException,
} from '@nestjs/common';

@Injectable()
export class ParseAgePipe implements PipeTransform<string, number> {

    transform(value: string): number {

        const age = Number(value);

        if (!Number.isInteger(age)) {
            throw new BadRequestException('Age must be an integer');
        }

        if (age < 1 || age > 120) {
            throw new BadRequestException(
                'Age must be between 1 and 120',
            );
        }

        return age;
    }
}