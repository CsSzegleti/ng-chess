import { Service } from '@angular/core';
import { Color } from '../enums/color';
import { King } from '../models/pieces/king';
import { Move } from '../models/move';
import { Board } from '../models/board';

@Service()
export class CheckCheckerService {
  isChecked(params: {
    color: Color;
    opponentMoves: Array<Move>;
    board: Board;
  }): boolean {
    return params.opponentMoves.some((move) => {
      const targeted = params.board.getPieceAt(move.to);
      return targeted instanceof King && targeted.color === params.color;
    });
  }
}
