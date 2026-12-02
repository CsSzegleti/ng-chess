import { Position } from '../../models/position';

export type Direction = (position: Position) => Position | undefined;

export interface MoveHelper {
  moveUp: Direction;
  moveDown: Direction;
  moveDiagonalUpLeft: Direction;
  moveDiagonalDownLeft: Direction;
  moveDiagonalUpRight: Direction;
  moveDiagonalDownRight: Direction;
  moveRight: Direction;
  moveLeft: Direction;
}
