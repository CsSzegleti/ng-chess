import {
  Component,
  ChangeDetectionStrategy,
  input,
  model,
  output,
} from '@angular/core';
import { TileComponent } from '../tile/tile.component';
import { Board } from '../../models/board';
import { Position } from '../../models/position';
import { Move } from '../../models/move';
import { Player } from '../../models/player';

@Component({
  selector: 'app-board',
  imports: [TileComponent],
  templateUrl: './board.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './board.component.scss',
})
export class BoardComponent {
  selectedPosition = model<Position | undefined>();
  moveSelect = output<Move>();
  possibleMoves = input<Array<Move>>([]);
  board = input.required<Board>();
  activePlayer = input<Player>()

  onTileClick(position: Position) {
    const piece = this.board().getPieceAt(position);
    const move = this.moveOf(position);
    if (this.selectedPosition()?.equals(position))
      this.selectedPosition.set(undefined);
    else if (piece && piece.color === this.activePlayer()?.color )
      this.selectedPosition.set(position);
    else if (move) this.moveSelect.emit(move);
  }

  protected getTilePosition(index: number): Position {
    return Position.from(index);
  }

  protected isMarkedPosition(position: Position): boolean {
    return !!this.moveOf(position);
  }

  private moveOf(position: Position): Move | undefined {
    return this.possibleMoves().find((value) => position.equals(value.to));
  }

  calculateBackground(i: number): string {
    if (i === this.selectedPosition()?.toBoardIndex()) {
      return 'highlighted';
    }

    let rowNum = Math.floor(i / 8);

    if (rowNum % 2 == 0) {
      return i % 2 == 0 ? 'light' : 'dark';
    } else {
      return i % 2 == 0 ? 'dark' : 'light';
    }
  }
}
