import { Color } from '../../enums/color';
import { Position } from '../../models/position';
import { BoardUtils } from '../board-utils';
import { Direction, MoveHelper } from './move-helper';

export class LightMoveHelper implements MoveHelper {
  color = Color.light;

  moveUp: Direction = (position: Position) => {
    if (BoardUtils.isOnOpponentBase(position, this.color)) return;
    return new Position(position.file, position.rank + 1);
  };

  moveDown: Direction = (position: Position) => {
    if (BoardUtils.isOnHomeBase(position, this.color)) return;
    return new Position(position.file, position.rank - 1);
  };

  moveDiagonalUpLeft: Direction = (position: Position) => {
    if (
      BoardUtils.isOnLeft(position, this.color) ||
      BoardUtils.isOnOpponentBase(position, this.color)
    )
      return;
    return new Position(position.file + 1, position.rank - 1);
  };

  moveDiagonalDownLeft: Direction = (position: Position) => {
    if (
      BoardUtils.isOnLeft(position, this.color) ||
      BoardUtils.isOnHomeBase(position, this.color)
    )
      return;
    return new Position(position.file - 1, position.rank - 1);
  };

  moveDiagonalUpRight: Direction = (position: Position) => {
    if (
      BoardUtils.isOnRight(position, this.color) ||
      BoardUtils.isOnOpponentBase(position, this.color)
    )
      return;
    return new Position(position.file + 1, position.rank + 1);
  };

  moveDiagonalDownRight: Direction = (position: Position) => {
    if (
      BoardUtils.isOnRight(position, this.color) ||
      BoardUtils.isOnHomeBase(position, this.color)
    )
      return;
    return new Position(position.file - 1, position.rank + 1);
  };

  moveRight: Direction = (position: Position) => {
    if (BoardUtils.isOnRight(position, this.color)) return;
    return new Position(position.file, position.rank + 1);
  };

  moveLeft: Direction = (position: Position) => {
    if (BoardUtils.isOnLeft(position, this.color)) return;
    return new Position(position.file, position.rank - 1);
  };
}
