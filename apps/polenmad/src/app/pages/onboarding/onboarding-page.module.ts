import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { UiModule } from '../../ui/ui.module';
import { OnboardingLayoutComponent } from './layout/onboarding-layout.component';
import { OnboardingPageRoutingModule } from './onboarding-page-routing.module';

@NgModule({
  declarations: [OnboardingLayoutComponent],
  imports: [
    CommonModule,
    TranslocoModule,
    UiModule,
    OnboardingPageRoutingModule,
  ],
})
export class OnboardingPageModule {}
