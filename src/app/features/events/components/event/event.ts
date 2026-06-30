import { Component, input, signal } from '@angular/core';
import { EventInterface } from '../../../../shared/interfaces';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-event',
  imports: [DatePipe],
  templateUrl: './event.html',
  styleUrl: './event.css',
})
export class Event {
  event = input.required<EventInterface>();
}
