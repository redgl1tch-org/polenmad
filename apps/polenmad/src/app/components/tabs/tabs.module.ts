import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabsComponent } from './tabs.component';
import { TuiTabs } from '@taiga-ui/kit';
import { TuiIcon } from '@taiga-ui/core';
import { RouterModule } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';

@NgModule({
  declarations: [TabsComponent],
  imports: [CommonModule, RouterModule, TranslocoModule, TuiIcon, ...TuiTabs],
  exports: [TabsComponent],
})
export class TabsModule {}
