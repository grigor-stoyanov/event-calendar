import { inject, Service } from '@angular/core';
import { EventsRepository } from '../../../core/db/firebase';
import { EventDocumentDto, EventListResponseDto, EventInterface } from '../../../shared/interfaces';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { firstValueFrom } from 'rxjs';

@Service()
export class EventService {
    repository = inject(EventsRepository);
    http = inject(HttpClient);
    private baseUrl = environment.firebase.baseUrl;

    async loadAllEvents(): Promise<EventInterface[]> {
        const response = await firstValueFrom(
            this.http.get<EventListResponseDto>(`${this.baseUrl}/events`)
        );
        return response.documents.reduce<EventInterface[]>((acc, doc) => {
            const f = doc.fields;
            acc.push({
                id: doc.name.split('/').pop()!,
                title: f.title.stringValue,
                longDescription: f.longDescription.stringValue,
                teaserImg: f.teaserImg.stringValue,
                category: f.category.stringValue,
                startDate: new Date(f.startDate.stringValue),
                price: 'doubleValue' in f.price ? f.price.doubleValue : null,
                interested: f.interested ? Number(f.interested.integerValue) : undefined,
                going: f.going ? Number(f.going.integerValue) : undefined,
            });
            return acc;
        }, []);
    }

    async getById(id: string): Promise<EventInterface> {
        const doc = await firstValueFrom(
            this.http.get<EventDocumentDto>(`${this.baseUrl}/events/${id}`)
        );
        const f = doc.fields;
        return {
            id: crypto.randomUUID(),
            title: f.title.stringValue,
            longDescription: f.longDescription.stringValue,
            teaserImg: f.teaserImg.stringValue,
            category: f.category.stringValue,
            startDate: new Date(f.startDate.stringValue),
            price: 'doubleValue' in f.price ? f.price.doubleValue : null,
            interested: f.interested ? Number(f.interested.integerValue) : undefined,
            going: f.going ? Number(f.going.integerValue) : undefined,
        };
    }
    async delete(id: string): Promise<void> {
        await firstValueFrom(
            this.http.delete(`${this.baseUrl}/events/${id}`)
        );
    }
    async create(event: Omit<EventInterface, 'id'>): Promise<string> {
        const doc = await firstValueFrom(
            this.http.post<EventDocumentDto>(`${this.baseUrl}/events`, this.toFirestoreFields(event))
        );
        return doc.name.split('/').pop()!;
    }

    async update(id: string, event: Partial<Omit<EventInterface, 'id'>>): Promise<void> {
        await firstValueFrom(
            this.http.patch(`${this.baseUrl}/events/${id}`, this.toFirestoreFields(event))
        );
    }

    private toFirestoreFields(event: Partial<Omit<EventInterface, 'id'>>): { fields: Record<string, unknown> } {
        const fields: Record<string, unknown> = {};
        if (event.title !== undefined) fields['title'] = { stringValue: event.title };
        if (event.longDescription !== undefined) fields['longDescription'] = { stringValue: event.longDescription };
        if (event.teaserImg !== undefined) fields['teaserImg'] = { stringValue: event.teaserImg };
        if (event.category !== undefined) fields['category'] = { stringValue: event.category };
        if (event.startDate !== undefined) fields['startDate'] = { stringValue: new Date(event.startDate).toISOString() };
        if (event.price !== undefined) fields['price'] = event.price ? { doubleValue: event.price } : { nullValue: null };
        if (event.interested !== undefined) fields['interested'] = { integerValue: String(event.interested) };
        if (event.going !== undefined) fields['going'] = { integerValue: String(event.going) };
        return { fields };
    }
}
