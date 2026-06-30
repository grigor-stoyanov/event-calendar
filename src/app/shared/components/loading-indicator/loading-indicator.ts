import { Component, inject, Signal } from '@angular/core';
import {MatProgressSpinner} from '@angular/material/progress-spinner'
import { LoadingService } from '../../services/loading-service';

@Component({
  selector: 'app-loading-indicator',
  imports: [MatProgressSpinner],
  templateUrl: './loading-indicator.html',
  styleUrl: './loading-indicator.css',
})
export class LoadingIndicator {
  loadingService = inject(LoadingService);
  loading: Signal<boolean>=this.loadingService.loading;
}
