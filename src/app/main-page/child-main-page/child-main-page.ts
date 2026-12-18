import { Component } from '@angular/core';
import { SummaryCard } from './summary-card/summary-card';
import { UpcomingEventsView } from './upcoming-events-view/upcoming-events-view';

@Component({
  selector: 'app-child-main-page',
  imports: [SummaryCard, UpcomingEventsView],
  templateUrl: './child-main-page.html',
  styleUrl: './child-main-page.scss',
})
export class ChildMainPage {

}
