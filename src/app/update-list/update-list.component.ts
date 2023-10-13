import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeviceUpdateMessage, Location } from '../map.service';

@Component({
  selector: 'app-update-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <p>
        {{ update.clientId }} @ {{ getCurrentTime(update.time) }}</p>
        <div *ngIf="hasNoData(update.location) else elseBlock">No data</div>
        <ng-template #elseBlock>Lat: {{ update.location.latitude }} Long: {{ update.location.latitude }}</ng-template>

  `,
  styles: [
  ]
})
export class UpdateListComponent {
  @Input() update!: DeviceUpdateMessage;

  hasNoData(location: Location) {
    //console.log(!!location.latitude);
    return location.latitude === "";
  }

  getCurrentTime(epoch: string) {
    let time = new Date(+epoch*1000);
    //console.log(time.toLocaleTimeString('en-US'));
    return time.toLocaleTimeString('en-US');
  }

  protected readonly Location = Location;
}
