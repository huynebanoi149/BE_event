import { Module } from '@nestjs/common';
import { EventsController } from './events.controller.js';
import { EventsService } from './events.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Event } from './entities/event.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Event])
  ],
  controllers: [EventsController],
  providers: [EventsService]
})
export class EventsModule {}
