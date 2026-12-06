import {
  computed,
  effect,
  EnvironmentInjector,
  inject,
  runInInjectionContext,
  Service,
  signal,
} from '@angular/core';
import { MoveGeneratorService } from './move/generator/move-generator.service';
import { MoveExecutorService } from './move/executor/move-executor.service';
import { MoveStack } from '../models/move-stack';
import { Board } from '../models/board';
import { Player } from '../models/player';
import { Color } from '../enums/color';
import { PossibleMoveStore } from './move/possible-move-store';
import { Move } from '../models/move';

@Service()
export class GameService {
  board = inject(Board);
  private moveGenerator = inject(MoveGeneratorService);
  private moveExecutor = inject(MoveExecutorService);
  private moveStack = inject(MoveStack);
  private environmentInjector = inject(EnvironmentInjector);
  private possibleMoveStore = inject(PossibleMoveStore);

  private players = [new Player(Color.light), new Player(Color.dark)];

  private currentPlayerIdx = signal(0);

  currentPlayer = computed(() => this.players[this.currentPlayerIdx()]);

  constructor() {
    effect(() => {
      this.updateMovesFor(Color.invert(this.currentPlayer().color));
      this.updateMovesFor(this.currentPlayer().color);
    });
  }

  resetGame() {
    runInInjectionContext(this.environmentInjector, () => {
      this.board = inject(Board);
    });
  }

  newGame() {
    this.currentPlayerIdx.set(0);
  }

  executeMove(move: Move) {
    this.moveExecutor.execute(move, this.board);
    this.moveStack.push(move);
    this.nextPlayer();
  }

  private nextPlayer() {
    this.currentPlayerIdx.update((value) => (value + 1) % this.players.length);
  }

  private updateMovesFor(color: Color) {
    const moves = this.moveGenerator.generateValidMovesFor(color, this.board);
    this.possibleMoveStore.set(color, moves);
  }
}
