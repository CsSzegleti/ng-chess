import { Color } from '../enums/color';
import { Position } from '../models/position';

export class BoardUtils {
  private static files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  private static ranks = [1, 2, 3, 4, 5, 6, 7, 8];

  static isOnRight(position: Position, color: Color): boolean {
    return color === Color.light ? position.toBoardIndex() % 8 === 7 : position.toBoardIndex() % 7 === 0;
  }

  static isOnLeft(position: Position, color: Color): boolean {
    return color === Color.light ? position.toBoardIndex() % 8 === 0 : position.toBoardIndex() % 8 === 7;
  }

  static isOnOpponentBase(position: Position, color: Color) {
    return color === Color.light
      ? Math.floor(position.toBoardIndex() / 8) === 0
      : Math.floor(position.toBoardIndex() / 8) === 7;
  }

  static isToLeft(position: Position, other: Position, color: Color): boolean {
    return (position.toBoardIndex() - other.toBoardIndex()) * color.valueOf() > 0;
  }

  static isToRight(position: Position, other: Position, color: Color): boolean {
    return (position.toBoardIndex() - other.toBoardIndex()) * color.valueOf() < 0;
  }

  static isOnHomeBase(position: Position, color: Color) {
    return color === Color.light
      ? Math.floor(position.toBoardIndex() / 8) === 7
      : Math.floor(position.toBoardIndex() / 8) === 0;
  }
}
