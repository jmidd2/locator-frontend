import { Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';
import { map } from 'rxjs';

export type Location = {
  latitude: string;
  longitude: string;
};

export type DeviceUpdateMessage = {
  clientId: string;
  location: Location;
  time: string;
  satellites: string;
};


@Injectable({
  providedIn: 'root'
})
export class MapService {

  locationUpdates = this.socket.fromEvent<DeviceUpdateMessage>('locationUpdate')

  constructor(private socket: Socket) { }

  getMessage() {
    //return this.socket.fromEvent('locationUpdate').pipe(map((data) => data.msg));
  }
}
