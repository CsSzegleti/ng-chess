import { inject, Service } from '@angular/core';
import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { BoardInitializerService } from '../../board-initializer.service';
import { MoveExecutorService } from './move-executor.service';
import { MoveStack } from '../../../models/move-stack';

@Service()
export class MoveTesterService {
  boardInitializer = inject(BoardInitializerService);
  moveExecutor = inject(MoveExecutorService);
  moveStack = inject(MoveStack);

  play(...moves: Array<Move>): Board {
    const sandboxBoard = new Board();
    this.boardInitializer.init(sandboxBoard);
    this.moveStack
      .list()
      .forEach((move) => this.moveExecutor.execute(move, sandboxBoard));
    moves.forEach((move) => this.moveExecutor.execute(move, sandboxBoard));
    return sandboxBoard;
  }
}
