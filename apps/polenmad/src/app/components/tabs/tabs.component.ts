import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'polenmad-tabs',
    templateUrl: './tabs.component.html',
    styleUrls: ['./tabs.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class TabsComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
