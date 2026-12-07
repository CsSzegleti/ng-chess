import {
  ApplicationConfig,
  InjectionToken,
  provideZonelessChangeDetection,
} from '@angular/core';
import { Board } from './models/board';
import { AbstractMoveGeneratorStrategy } from './services/move/generator/abstract-move-generator.strategy';
import { BishopMoveGeneratorStrategy } from './services/move/generator/bishop-move-generator.strategy';
import { PawnMoveGeneratorStrategy } from './services/move/generator/pawn-move-generator.strategy';
import { KnightMoveGeneratorStrategy } from './services/move/generator/knight-move-generator.strategy';
import { RookMoveGeneratorStrategy } from './services/move/generator/rook-move-generator.strategy';
import { QueenMoveGeneratorStrategy } from './services/move/generator/queen-move-generator.strategy';
import { KingMoveGeneratorStrategy } from './services/move/generator/king-move-generator.strategy';
import { BoardInitializerService } from './services/board-initializer.service';
import { MoveExecutorService } from './services/move/executor/move-executor.service';
import { MoveStack } from './models/move-stack';
import { PossibleMoveStore } from './services/move/possible-move-store';

export const boardFactory = (
  boardInitializer: BoardInitializerService,
  moveExecutor: MoveExecutorService,
  moveStack: MoveStack,
) => {
  const board = new Board();
  boardInitializer.init(board);
  moveStack.list().forEach((move) => moveExecutor.execute(move, board));
  return board;
};

export const MOVE_GENERATOR_TOKEN = new InjectionToken<
  Array<AbstractMoveGeneratorStrategy<any>>
>('moveGenerator');
export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    {
      provide: Board,
      useFactory: boardFactory,
      deps: [BoardInitializerService, MoveExecutorService, MoveStack],
    },
    {
      provide: MOVE_GENERATOR_TOKEN,
      useClass: PawnMoveGeneratorStrategy,
      multi: true,
    },
    {
      provide: MOVE_GENERATOR_TOKEN,
      useClass: BishopMoveGeneratorStrategy,
      multi: true,
    },
    {
      provide: MOVE_GENERATOR_TOKEN,
      useClass: KnightMoveGeneratorStrategy,
      multi: true,
    },
    {
      provide: MOVE_GENERATOR_TOKEN,
      useClass: RookMoveGeneratorStrategy,
      multi: true,
    },
    {
      provide: MOVE_GENERATOR_TOKEN,
      useClass: QueenMoveGeneratorStrategy,
      multi: true,
    },
    {
      provide: MOVE_GENERATOR_TOKEN,
      useClass: KingMoveGeneratorStrategy,
      multi: true,
    },
    {
      provide: PossibleMoveStore,
      useClass: PossibleMoveStore,
    }
  ],
};
