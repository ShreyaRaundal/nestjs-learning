
import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
} from '@nestjs/common';

import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    intercept(
        context: ExecutionContext,
        next: CallHandler,
    ): Observable<any> {


        console.log('3.Interceptor before');
        console.log('========== INTERCEPTOR START ==========');

        const startTime = Date.now();

        const request = context.switchToHttp().getRequest();

        console.log('Request Started');
        console.log('Method:', request.method);
        console.log('URL:', request.url);

        return next.handle().pipe(
            tap((data) => {
                const endTime = Date.now();

                console.log('7.interceptor after');
                console.log('Response:', data);
                console.log('Request Completed');
                console.log(`Duration: ${endTime - startTime}ms`);

                console.log('========== INTERCEPTOR END ==========');
            }),
        );
    }
}
