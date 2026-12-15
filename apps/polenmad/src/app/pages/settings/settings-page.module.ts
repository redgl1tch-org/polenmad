import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SettingsPageRoutingModule } from './settings-page-routing.module';
import { SettingsLayoutComponent } from './layout/settings-layout.component';
import { NgxsModule } from '@ngxs/store';
import { TranslocoModule } from '@jsverse/transloco';
import { TuiSelect, TuiChevron } from '@taiga-ui/kit';
import { ReactiveFormsModule } from '@angular/forms';
import {
  TuiDataList,
  TuiLabel,
  TuiTextfield,
  TuiCheckbox,
} from '@taiga-ui/core';

const TAIGA_IMPORTS = [
  ...TuiSelect,
  TuiChevron,
  ...TuiDataList,
  ...TuiTextfield,
  TuiLabel,
  TuiCheckbox,
];

@NgModule({
  declarations: [SettingsLayoutComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslocoModule,
    NgxsModule.forFeature(),
    SettingsPageRoutingModule,
    ...TAIGA_IMPORTS,
  ],
})
export class SettingsPageModule {}
