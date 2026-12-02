import { Component } from '@angular/core';
import { EventEmitter, Input, Output } from '@angular/core';


export type AlertType = 'error' | 'success' | 'warning' | 'info'
@Component({
  selector: 'app-error-handling-component',
  standalone: false,
  styleUrl: './error-handling-component.css',
  templateUrl: './error-handling-component.html',
})
export class ErrorHandlingComponent {
  @Input() message = '';
  @Input() type: AlertType = 'info';
  @Input() showRetry = false;
  @Input() retryLabel = 'Try Again';
  @Input() dismissible = true;

  @Output() retry = new EventEmitter<void>();
  @Output() dismissed = new EventEmitter<void>();

  onRetry(): void {
    this.retry.emit();
  }

  onDismiss(): void {
    this.message = '';
    this.dismissed.emit();
  }

}
