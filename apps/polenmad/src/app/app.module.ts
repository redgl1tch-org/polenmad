import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { provideTaiga, TuiRoot } from '@taiga-ui/core';
import { DataAccessModule } from '@polenmad/data-access';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgxsModule } from '@ngxs/store';
import { NgxsStoragePluginModule } from '@ngxs/storage-plugin';
import { NgxsReduxDevtoolsPluginModule } from '@ngxs/devtools-plugin';

import { environment } from '../environments/environment';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { HeaderModule } from './components/header/header.module';
import { TabsModule } from './components/tabs/tabs.module';
import { TranslocoRootModule } from './modules/transloco/transloco.module';
import { ReactiveFormsModule } from '@angular/forms';
import { SettingsState } from './pages/settings/state/settings.state';
import { FooterModule } from './components/footer/footer.module';

const OWN_MODULES = [HeaderModule, TabsModule, FooterModule];
const TAIGA_IMPORTS = [TuiRoot];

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
    ...TAIGA_IMPORTS,
    ...OWN_MODULES,
    TranslocoRootModule,
    AppRoutingModule,
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
    // App chrome uses light surfaces; lock theme so OS dark mode doesn't
    // apply white text on those backgrounds.
    provideTaiga({ mode: 'light' }),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
