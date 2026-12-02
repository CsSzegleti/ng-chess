import {
  ApplicationConfig,
  InjectionToken,
  provideZonelessChangeDetection,
} from '@angular/core';
import { Board } from './models/board';
import { AbstractMoveGeneratorService } from './services/move/generator/abstract-move-generator.service';
import { PawnMoveGeneratorService } from './services/move/generator/pawn-move-generator.service';
import { BishopMoveGeneratorService } from './services/move/generator/bishop-move-generator.service';
import { KnightMoveGeneratorService } from './services/move/generator/knight-move-generator.service';
import { RookMoveGeneratorServcie } from './services/move/generator/rook-move-generator.service';
import { QueenMoveGeneratorServcie } from './services/move/generator/queen-move-generator.service';
import { KingMoveGeneratorServcie } from './services/move/generator/king-move-generator.service';

export const MOVE_GENERATOR_TOKEN = new InjectionToken<Array<AbstractMoveGeneratorService<any>>>("moveGenerator")
export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    {
      provide: Board,
      useValue: new Board(),
    },
    {
      provide: MOVE_GENERATOR_TOKEN,
      useClass: PawnMoveGeneratorService,
      multi: true,
    },
    {
      provide: MOVE_GENERATOR_TOKEN,
      useClass: BishopMoveGeneratorService,
      multi: true,
    },
    {
      provide: MOVE_GENERATOR_TOKEN,
      useClass: KnightMoveGeneratorService,
      multi: true,
    },
    {
      provide: MOVE_GENERATOR_TOKEN,
      useClass: RookMoveGeneratorServcie,
      multi: true,
    },
    {
      provide: MOVE_GENERATOR_TOKEN,
      useClass: QueenMoveGeneratorServcie,
      multi: true,
    },
    {
      provide: MOVE_GENERATOR_TOKEN,
      useClass: KingMoveGeneratorServcie,
      multi: true,
    },
  ],
};
