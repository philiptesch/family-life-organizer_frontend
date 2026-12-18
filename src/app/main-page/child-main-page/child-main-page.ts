import { Component } from '@angular/core';
import { SummaryCard } from './summary-card/summary-card';

@Component({
  selector: 'app-child-main-page',
  imports: [SummaryCard],
  templateUrl: './child-main-page.html',
  styleUrl: './child-main-page.scss',
})
export class ChildMainPage {

}
