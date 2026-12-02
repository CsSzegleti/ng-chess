import { Service } from '@angular/core';
import { Color } from '../enums/color';
import { King } from '../models/pieces/king';
import { Move } from '../models/move';

@Service()
export class CheckCheckerService {

  isChecked(color: Color, possibleMoves: Array<Move>): boolean {
    return possibleMoves.some(
      (move) =>
        move.other?.piece instanceof King && move.other?.piece.color === color,
    );
  }
}
