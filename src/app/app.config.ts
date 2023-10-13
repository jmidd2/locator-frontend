import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { SocketIoConfig, SocketIoModule } from 'ngx-socket-io';

import { routes } from './app.routes';

const wsConfig: SocketIoConfig = { url: 'http://localhost:3000', options: {}};

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), importProvidersFrom(SocketIoModule.forRoot(wsConfig))]
};
