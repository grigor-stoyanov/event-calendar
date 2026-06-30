 import { Component, effect, inject } from '@angular/core';
import { MessageService } from '../../services/message.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message',
  imports: [CommonModule],
  templateUrl: './message.html',
  styleUrl: './message.css',
})
export class Message {
  messageService = inject(MessageService);
  message = this.messageService.message;

  constructor() {
    effect((onCleanup) => {
      if (this.message()) {
        const timer = setTimeout(() => this.messageService.clearMessage(), 5000);
        onCleanup(() => clearTimeout(timer));
      }
    });
  }

  onClose() {
    this.messageService.clearMessage();
  }
}
