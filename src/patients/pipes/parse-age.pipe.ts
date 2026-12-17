import {
    Injectable,
    PipeTransform,
    BadRequestException,
} from '@nestjs/common';

@Injectable()
export class ParseAgePipe implements PipeTransform<string, number> {

    transform(value: string) {
        console.log('4. PIPE EXECUTED');
        console.log('Pipe: ParseAgePipe');
        console.log('Input value:', value);

        const age = Number(value);

        if (!Number.isInteger(age)) {
            throw new BadRequestException('Age must be a valid number');
        }

        if (age < 1 || age > 120) {
            throw new BadRequestException(
                'Age must be between 1 and 120',
            );
        }

        return age;
    }
}