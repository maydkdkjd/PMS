import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

interface PopupState {
  message: string;
  type: 'success' | 'error' | 'info';
  visible: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class PopupService {
  private _popupState = new BehaviorSubject<PopupState>({
    message: '',
    type: 'info',
    visible: false
  });

  popupState = this._popupState.asObservable();

  // Show popup
  show(message: string, type: 'success' | 'error' | 'info' = 'info') {
    this._popupState.next({ message, type, visible: true });
  }

  // Hide popup
  hide() {
    this._popupState.next({ message: '', type: 'info', visible: false });
  }
}
