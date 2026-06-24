import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import {EventInterface} from '../../interfaces';
import { EventService } from '../../services/event.service';


@Component({
  selector: 'app-event-list',
  imports: [DatePipe],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList implements OnInit {
  events = signal<EventInterface[]>([]);

  eventsService = inject(EventService)

  async ngOnInit() {
    try {
      const res = await this.eventsService.loadAllEvents();
      this.events.set(res);
      console.log(res)
    } catch(err) {
      console.error(err);
    }
  }

}
