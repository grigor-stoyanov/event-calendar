import { inject, Service } from '@angular/core';
import { EventsRepository } from '../db/firebase';
import { EventInterface } from '../interfaces';

@Service()
export class EventService {
    repository = inject(EventsRepository);

    loadAllEvents(): Promise<EventInterface[]> {
        return this.repository.getAll();
    }
}
