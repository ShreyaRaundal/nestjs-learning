import {
    PipeTransform,
    Injectable,
    BadRequestException,
} from '@nestjs/common';

@Injectable()
export class PositiveIdPipe implements PipeTransform<number, number> {
    transform(value: number): number {
        if (value <= 0) {
            throw new BadRequestException(
                'Patient ID must be a positive number',
            );
        }

        return value;
    }
}