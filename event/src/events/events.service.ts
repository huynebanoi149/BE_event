import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Event } from './entities/event.entity.js';
import { CreateEventDto } from './dto/create-event.dto.js';

@Injectable()
export class EventsService {
    constructor(
        @InjectRepository(Event)
        private readonly eventRepository: Repository<Event>,
    ) { }

    create(dto: CreateEventDto) {
        const { title, description, venue, startsAt, price, totalTickets } = dto;
        const event = this.eventRepository.create({
            title,
            description,
            venue,
            startsAt: new Date(startsAt),
            price,
            totalTickets,
            remainingTickets: totalTickets,
        });
        return this.eventRepository.save(event);
    }
}
