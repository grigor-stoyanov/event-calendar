import { HttpContextToken } from '@angular/common/http';
import { Service, signal } from '@angular/core';

@Service()
export class LoadingService {
    #loading = signal<boolean>(false);
    loading = this.#loading.asReadonly();

    loadingOn() {
        this.#loading.set(true);
    }

    loadingOff() {
        this.#loading.set(false);
    }
}

export const skipLoading = new HttpContextToken(
    () => false
)