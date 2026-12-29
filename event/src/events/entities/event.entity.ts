import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('events')
export class Event {

  @PrimaryGeneratedColumn() id!: number;

  @Column() 
  title!: string;

  @Column('text') 
  description!: string;

  @Column() 
  venue!: string;

  @Column({ name: 'starts_at', type: 'timestamptz' }) 
  startsAt!: Date;

  @Column('int')
   price!: number; 

  @Column({ name: 'total_tickets', type: 'int' }) 
  totalTickets!: number;

  @Column({ name: 'remaining_tickets', type: 'int' }) 
  remainingTickets!: number;

  @Column({ name: 'organizer_id', type: 'int', nullable: true })
  organizerId!: number | null;
}

