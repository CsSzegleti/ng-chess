import { Color } from '../../enums/color';
import { Position } from '../../models/position';

export type Direction = (position: Position) => Position | undefined;

export interface MoveHelper {
  color: Color;
  moveUp: Direction;
  moveDown: Direction;
  moveDiagonalUpLeft: Direction;
  moveDiagonalDownLeft: Direction;
  moveDiagonalUpRight: Direction;
  moveDiagonalDownRight: Direction;
  moveRight: Direction;
  moveLeft: Direction;
}
