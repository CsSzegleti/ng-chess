import { Component, ChangeDetectionStrategy } from '@angular/core';
import { BoardComponent } from "./components/board/board.component";
import { GameComponent } from "./components/game/game.component";

@Component({
  selector: 'app-root',
  imports: [GameComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.scss'
})
export class AppComponent {
[x: string]: any;
  title = 'ng-chess';
}
