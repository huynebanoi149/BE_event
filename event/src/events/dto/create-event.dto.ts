export class CreateEventDto {
  title!: string;
  description!: string;
  venue!: string;
  startsAt!: string;
  price!: number;
  totalTickets!: number;
}