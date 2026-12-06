import { signal } from '@angular/core';
import { Move } from '../../models/move';
import { Color } from '../../enums/color';
import { Piece } from '../../models/pieces/piece';

export class PossibleMoveStore {
  private readonly _lightMoves = signal<Map<Piece, Array<Move>>>(new Map());
  private readonly _darkMoves = signal<Map<Piece, Array<Move>>>(new Map());

  readonly lightMoves = this._lightMoves.asReadonly();
  readonly darkMoves = this._darkMoves.asReadonly();

  get(color: Color) {
    return color === Color.light ? this.lightMoves : this.darkMoves;
  }

  set(color: Color, moves: Map<Piece, Array<Move>>) {
    if (color === Color.light) {
      this.updateLightMoves(moves);
    } else {
      this.updateDarkMoves(moves);
    }
  }

  updateLightMoves(moves: Map<Piece, Array<Move>>) {
    this._lightMoves.set(moves);
  }

  updateDarkMoves(moves: Map<Piece, Array<Move>>) {
    this._darkMoves.set(moves);
  }
}
