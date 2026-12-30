import { Transform } from 'class-transformer';

import {
  IsInt,
  IsISO8601,
  IsNotEmpty,
  IsString,
  Matches,
  Min,
  Max,
} from 'class-validator';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateEventDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'title không được trống' })
  title!: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  description!: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  venue!: string;

  @IsISO8601(
    { strict: true },
    { message: 'startsAt không phải ngày hợp lệ' }
  )
  @Matches(
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/,
    {
      message: 'startsAt phải có dạng 2027-02-01T19:00:00+07:00',
    }
  )
  startsAt!: string;

  @IsInt({ message: 'price phải là số nguyên' })
  @Min(0, { message: 'price phải từ 0 trở lên' })
  @Max(1000000000, { message: 'price không được vượt quá 1 tỷ VND' })
  price!: number;

  @IsInt({ message: 'totalTickets phải là số nguyên' })
  @Min(1, { message: 'totalTickets phải từ 1 trở lên' })
  @Max(100000, { message: 'totalTickets không được vượt quá 100000' })
  totalTickets!: number;
}

