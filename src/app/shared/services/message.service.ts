import { Service, signal } from '@angular/core';
type MessageSeverity = 'info' | 'warning' | 'error';
interface Message {
    text: string,
    severity: MessageSeverity
};
@Service()
export class MessageService {
    #messageSignal = signal<Message | null>(null);
    message = this.#messageSignal.asReadonly();

    showMessage(text: string, severity: MessageSeverity) {
        this.#messageSignal.set({ text, severity });
    }

    clearMessage() {
        this.#messageSignal.set(null);
    }
}
