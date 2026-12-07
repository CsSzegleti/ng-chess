import {
  Component,
  ChangeDetectionStrategy,
  inject,
  computed,
  AfterViewInit,
  OnInit,
  model,
} from '@angular/core';
import { BoardComponent } from '../board/board.component';
import { Position } from '../../models/position';
import { Move } from '../../models/move';
import { GameService } from '../../services/game.service';
import { PossibleMoveStore } from '../../services/move/possible-move-store';

@Component({
  selector: 'app-game',
  imports: [BoardComponent],
  templateUrl: './game.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './game.component.scss',
})
export class GameComponent implements OnInit, AfterViewInit {
  gameService = inject(GameService);
  possibleMoveStore = inject(PossibleMoveStore);
  selectedPosition = model<Position | undefined>(undefined);

  movesForPosition = computed(() => {
    const activePiece = this.gameService.board.getPieceAt(
      this.selectedPosition(),
    );
    if (!activePiece) return [];

    return (
      this.possibleMoveStore.get(activePiece.color)().get(activePiece) ?? []
    );
  });

  constructor() {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.gameService.newGame();
  }

  protected onMoveSelect(move: Move) {
    this.gameService.executeMove(move);
    this.selectedPosition.set(undefined);
  }
}
