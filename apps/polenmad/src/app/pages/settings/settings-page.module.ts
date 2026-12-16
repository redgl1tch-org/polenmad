import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SettingsPageRoutingModule } from './settings-page-routing.module';
import { SettingsLayoutComponent } from './layout/settings-layout.component';
import { NgxsModule } from '@ngxs/store';
import { TranslocoModule } from '@jsverse/transloco';
import { UiModule } from '../../ui/ui.module';

@NgModule({
  declarations: [SettingsLayoutComponent],
  imports: [
    CommonModule,
    TranslocoModule,
    UiModule,
    NgxsModule.forFeature(),
    SettingsPageRoutingModule,
  ],
})
export class SettingsPageModule {}
