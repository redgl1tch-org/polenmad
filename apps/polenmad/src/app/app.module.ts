import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DataAccessModule } from '@polenmad/data-access';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgxsModule } from '@ngxs/store';
import { NgxsStoragePluginModule } from '@ngxs/storage-plugin';
import { NgxsReduxDevtoolsPluginModule } from '@ngxs/devtools-plugin';

import { environment } from '../environments/environment';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { AppShellModule } from './components/app-shell/app-shell.module';
import { TranslocoRootModule } from './modules/transloco/transloco.module';
import { ReactiveFormsModule } from '@angular/forms';
import { SettingsState } from './pages/settings/state/settings.state';

const NGXS_MODULES = [
  NgxsModule.forRoot([SettingsState], {
    developmentMode: !environment.production,
  }),
  NgxsStoragePluginModule.forRoot({ keys: [SettingsState] }),
  NgxsReduxDevtoolsPluginModule.forRoot({ disabled: environment.production }),
];

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    DataAccessModule.forRoot({
      strategy: environment.production ? 'mock' : 'mock',
    }),
    ...NGXS_MODULES,
    AppShellModule,
    TranslocoRootModule,
    AppRoutingModule,
  ],
  providers: [provideHttpClient(withInterceptorsFromDi())],
  bootstrap: [AppComponent],
})
export class AppModule {}
