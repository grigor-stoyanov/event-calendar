import { Component, computed, signal, afterNextRender, inject } from '@angular/core';
import { EventList } from "../event-list/event-list";
import { EventInterface } from '../../../../shared/interfaces';
import { EventService } from '../../services/event.service';
import { openEventForm } from '../event-form/event-form';
import { MatDialog } from '@angular/material/dialog';
import { LoadingIndicator } from '../../../../shared/components/loading-indicator/loading-indicator';
import { LoadingService } from '../../../../shared/services/loading-service';
import { MessageService } from '../../../../shared/services/message.service';
import { Message } from "../../../../shared/components/message/message";

@Component({
  selector: 'app-event-tabs',
  imports: [EventList, LoadingIndicator, Message],
  templateUrl: './event-tabs.html',
  styleUrl: './event-tabs.css',
})
export class EventTabs {
  #events = signal<EventInterface[]>([]);
  activeTab = signal<'free' | 'paid'>('free');
  dialog = inject(MatDialog);
  loadingService = inject(LoadingService);
  messageSErvice = inject(MessageService);
  freeEvents = computed(() => {
    const events = this.#events();
    return events.filter((event) => !event.price);
  })

  paidEvents = computed(() => this.#events().filter(event => !!event.price));

  eventsService = inject(EventService)
  constructor() {
    this.loadingService.loadingOn();
    afterNextRender(async () => {
      try {
        this.#events.set(await this.eventsService.loadAllEvents());
      } catch (error) {
        this.messageSErvice.showMessage("Error loading course?","error")
        console.log(error)
      } finally {
        this.loadingService.loadingOff();
      }
    })
  }
  onEventsUpdated(updatedEvent: EventInterface) {
    const events = this.#events();
    const newEvents = events.map(e => e.id === updatedEvent.id ? updatedEvent : e);
    this.#events.set(newEvents);
  }
  async onEventDeleted(eventId: string) {
    this.eventsService.delete(eventId).then(() => {
      const newEvents = this.#events();
      this.#events.set(newEvents.filter(e => e.id !== eventId))
    }
    )
  }
  async onAddEvent() {
    const newEvent = await openEventForm(this.dialog, {
      mode: "create",
      title: "Create new Event",
    })
    const newEvents = [
      ...this.#events(), newEvent
    ]
    this.#events.set(newEvent);

  }
}
