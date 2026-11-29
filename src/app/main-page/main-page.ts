import { Component } from '@angular/core';
import { ChildMainPage } from './child-main-page/child-main-page';
import { ParentMainPage } from './parent-main-page/parent-main-page';
import { Header } from './header/header';

@Component({
  selector: 'app-main-page',
  imports: [ChildMainPage, ParentMainPage, Header],
  templateUrl: './main-page.html',
  styleUrl: './main-page.scss',
})
export class MainPage {

}
