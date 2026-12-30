import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ParseDatePipe implements PipeTransform {
  transform(value: unknown): Date | undefined {
    if (value === undefined) return undefined;

    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const check = new Date(`${value}T00:00:00Z`);
      if (!isNaN(check.getTime()) && check.toISOString().startsWith(value)) {
        return new Date(`${value}T00:00:00+07:00`); 
      }
    }
    throw new BadRequestException('from phải là ngày hợp lệ, dạng YYYY-MM-DD');
  }
}