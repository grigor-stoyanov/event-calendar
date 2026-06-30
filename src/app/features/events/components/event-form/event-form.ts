import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { EventInterface } from '../../../../shared/interfaces';
import { FormBuilder } from '@angular/forms'
import { firstValueFrom } from 'rxjs';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-event-form',
  imports: [ReactiveFormsModule],
  templateUrl: './event-form.html',
  styleUrl: './event-form.css',
})
export class EventForm {
  dialogRef = inject(MatDialogRef)
  data: EditEventDialogData = inject(MAT_DIALOG_DATA);
  fb = inject(FormBuilder)
  eventService = inject(EventService);
  form = this.fb.group({
    title: [''],
    longDescription: [''],
    category: [''],
    teaserImg: [''],
    startDate: [''],
    price: [null as number | null],
  })
  constructor() {
    this.form.patchValue({
      title: this.data?.event?.title,
      longDescription: this.data?.event?.longDescription,
      category: this.data?.event?.category,
      teaserImg: this.data?.event?.teaserImg,
      startDate: this.data?.event?.startDate.toISOString().slice(0, 16),
      price: this.data?.event?.price
    });
  }
  onClose() {
    this.dialogRef.close({});
  }
  onSave() {
    const eventProps = this.form.value as Partial<EventInterface>;
    if (this.data.mode == 'update') {
      this.saveEvent(this.data?.event!.id, eventProps);
    } else if (this.data.mode == 'create') {
      this.createCourse(eventProps as Omit<EventInterface, "id">)
    }
  }
  async createCourse(event: Omit<EventInterface, "id">) {
    try {
      const newCourse = await this.eventService.create(event)
      this.dialogRef.close({ ...this.data.event, event })
    } catch (error) {
      console.error(error);
    }

  }  async saveEvent(eventId: string, changes: Partial<EventInterface>) {
    try {
      const result = await
        this.eventService.update(eventId, changes);
      this.dialogRef.close({ ...this.data.event, ...changes });
    }
    catch (error) {
      console.error(error)
    }
  }
}




export async function openEventForm(dialog: MatDialog, data: EditEventDialogData) {
  const config = new MatDialogConfig();
  config.disableClose = true;
  config.autoFocus = true;
  config.width = "90vw"
  config.maxWidth="600px"
  config.maxHeight ="90vh"
  config.data = data;
  const close$ = dialog.open(EventForm, config).afterClosed()
  return firstValueFrom(close$)
}

export type EditEventDialogData = {
  mode: 'create' | 'update',
  title: string,
  event?: EventInterface
}