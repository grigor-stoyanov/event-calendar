import { Component, inject, signal, computed, afterNextRender, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { EventInterface } from '../../../../shared/interfaces';
import { EventService } from '../../services/event.service';
import { openEventForm } from '../event-form/event-form';
import { MatDialog } from '@angular/material/dialog';
import { Event } from "../event/event";


@Component({
  selector: 'app-event-list',
  imports: [Event],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  events = input.required<EventInterface[]>();
  eventsUpdated = output<EventInterface>();
  eventDeleted = output<string>();
  dialog = inject(MatDialog);

  async onEdit(event: EventInterface) {
    const newEventValue = await openEventForm(
      this.dialog,
      {
        mode: 'update',
        title: 'Update existing event',
        event
      }
    );
    this.eventsUpdated.emit({ ...event, ...newEventValue });
  }
  onView(event: EventInterface) {

  }
  onDelete(eventId: string) {
    this.eventDeleted.emit(eventId)
  }

}
