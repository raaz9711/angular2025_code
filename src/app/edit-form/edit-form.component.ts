import { Component } from '@angular/core';
import { CanComponentDeactivate } from '../auth/pending-auth-guard';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-edit-form',
  imports: [JsonPipe],
  templateUrl: './edit-form.component.html',
  styleUrl: './edit-form.component.css'
})
export class EditFormComponent implements CanComponentDeactivate {
  hasUnsavedChanges = true; // Logic to detect changes

  canDeactivate(): boolean {
    if (this.hasUnsavedChanges) {
      return confirm('You have unsaved changes. Are you sure you want to leave?');
    }
    return true;
  }

  toggle() {
    this.hasUnsavedChanges = !this.hasUnsavedChanges;
  }

}
