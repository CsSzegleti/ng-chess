import { inject, Injectable } from '@angular/core';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';
import { Piece } from '../../../models/pieces/piece';
import { MOVE_GENERATOR_TOKEN } from '../../../app.config';

@Injectable({
  providedIn: 'root',
})
export class MoveGeneratorContext {
  private moveGenerators: Array<AbstractMoveGeneratorService<any>> = inject(MOVE_GENERATOR_TOKEN);

  constructor() {}

  getMoveGeneratorFor(piece: Piece): AbstractMoveGeneratorService<Piece> {
    const moveGenerator = this.moveGenerators.find((generator)=> piece instanceof generator.pieceType);
    if (!moveGenerator) throw new Error(`No move generator for ${piece?.manifest}`);
  return moveGenerator;
  }
}
