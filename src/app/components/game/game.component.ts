import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
  computed,
  AfterViewInit,
  OnInit,
  model,
} from '@angular/core';
import { BoardComponent } from '../board/board.component';
import { MoveGeneratorContext } from '../../services/move/generator/move-generator-context';
import { Board } from '../../models/board';
import { Position } from '../../models/position';
import { Move } from '../../models/move';
import { Piece } from '../../models/pieces/piece';
import { MoveExecutorService } from '../../services/move/executor/move-executor.service';
import { MoveStack } from '../../models/move-stack';
import { Player } from '../../models/player';
import { Color } from '../../enums/color';
import { BoardInitializerService } from '../../services/board-initializer.service';

@Component({
  selector: 'app-game',
  imports: [BoardComponent],
  templateUrl: './game.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './game.component.scss',
})
export class GameComponent implements OnInit, AfterViewInit {
  moveGeneratorProvider = inject(MoveGeneratorContext);
  moveExecutor = inject(MoveExecutorService);
  moveStack = inject(MoveStack);
  boardInitializer = inject(BoardInitializerService);

  private players = [new Player(Color.light), new Player(Color.dark)];

  private currentPlayerIdx = signal(0);

  protected currentPlayer = computed(
    () => this.players[this.currentPlayerIdx()],
  );

  protected board = new Board();
  selectedPosition = model<Position | undefined>(undefined);
  possibleMoves: Map<Piece, Array<Move>> = new Map();

  movesForPosition = computed(() => {
    const activePiece = this.board.getPieceAt(this.selectedPosition());
    if (!activePiece) return [];

    return this.possibleMoves.get(activePiece) ?? [];
  });

  constructor() {}

  ngOnInit(): void {
    this.boardInitializer.init(this.board);
  }

  ngAfterViewInit(): void {
    this.updatePossibleMoves();
  }

  private updatePossibleMoves() {
    this.possibleMoves = new Map();
    this.board.tiles.forEach((tile, index) => {
      const piece = tile.piece;
      if (piece && piece.color === this.currentPlayer().color) {
        const moveGenerator =
          this.moveGeneratorProvider.getMoveGeneratorFor(piece);
        this.possibleMoves.set(
          tile.piece!,
          moveGenerator.possibleNewPositions(Position.from(index), this.board),
        );
      }
    });
  }

  protected onMoveSelect(move: Move) {
    this.moveExecutor.execute(move, this.board);
    this.selectedPosition.set(undefined);
    this.moveStack.push(move);
    this.nextPlayer();
  }

  private nextPlayer() {
    this.currentPlayerIdx.update((value) => (value + 1) % this.players.length);
    this.updatePossibleMoves();
  }
}
