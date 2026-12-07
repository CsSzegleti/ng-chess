import { AbstractMoveGeneratorStrategy } from './abstract-move-generator.strategy';
import { Piece } from '../../../models/pieces/piece';
import { Position } from '../../../models/position';
import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MoveGeneratorContext {
  private _strategy?: AbstractMoveGeneratorStrategy<Piece>;

  constructor() {}

  set strategy(value: AbstractMoveGeneratorStrategy<Piece>) {
    this._strategy = value;
  }

  generateMoves(params: {
    position: Position;
    board: Board;
    opponentMoves: Array<Move> | undefined;
  }): Array<Move> | undefined {
    if (!this._strategy) throw new Error('No move generator strategy set!');

    return this._strategy.generateMoves(params);
  }
}
