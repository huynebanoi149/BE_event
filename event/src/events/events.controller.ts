import { Body, Controller, Post } from '@nestjs/common';
import { Event } from './entities/event.entity.js';
import { EventsService } from './events.service.js';
import { CreateEventDto } from './dto/create-event.dto.js';


@Controller('events')
export class EventsController {
    constructor(private readonly eventsService: EventsService) { }

    @Post()
    create(
        @Body() dto: CreateEventDto): Promise<Event> {
        return this.eventsService.create(dto);
    }
}
