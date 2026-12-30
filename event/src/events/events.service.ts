import { Injectable, NotFoundException } from '@nestjs/common';
import { MoreThanOrEqual, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Event } from './entities/event.entity.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';

@Injectable()
export class EventsService {
    constructor(@InjectRepository(Event) private readonly eventRepository: Repository<Event>,) { }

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

    async findAll(page: number, limit: number, from?: Date) {
        page = Math.max(page, 1);
        limit = Math.min(Math.max(limit, 1), 100);
        const [data, total] = await this.eventRepository.findAndCount({
            where: from ? { startsAt: MoreThanOrEqual(from) } : {},
            order: { startsAt: 'ASC', id: 'ASC' },
            skip: (page - 1) * limit,
            take: limit,
        });
        return { data, total, page, limit, from };
    }

    async findOne(id: number) {
        const event = await this.eventRepository.findOneBy({ id });
        if (!event) throw new NotFoundException('Không tìm thấy sự kiện');
        return event;
    }

    async update(id: number, dto: UpdateEventDto) {
        const event = await this.findOne(id);
        const { title, description, venue, startsAt, price } = dto;
        this.eventRepository.merge(event, { // merge bỏ qua giá trị undefined
            title, description, venue, price,
            startsAt: startsAt ? new Date(startsAt) : undefined,
        });
        return this.eventRepository.save(event);
    }

    async remove(id: number) {
        const event = await this.findOne(id);
        await this.eventRepository.remove(event);
    }
}
