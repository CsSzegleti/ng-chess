import { BoardFile } from '../../enums/board-file';
import { Position } from '../../models/position';
import { Direction, MoveHelper } from './move-helper';

export class LightMoveHelper implements MoveHelper {
  moveUp: Direction = (position: Position) => {
    if (this.isOnOpponentBackRank(position)) return;
    return new Position(position.file, position.rank + 1);
  };

  moveDown: Direction = (position: Position) => {
    if (this.isOnBackRank(position)) return;
    return new Position(position.file, position.rank - 1);
  };

  moveDiagonalUpLeft: Direction = (position: Position) => {
    if (this.isOnLeft(position) || this.isOnOpponentBackRank(position)) return;
    return new Position(position.file - 1, position.rank + 1);
  };

  moveDiagonalDownLeft: Direction = (position: Position) => {
    if (this.isOnLeft(position) || this.isOnBackRank(position)) return;
    return new Position(position.file - 1, position.rank - 1);
  };

  moveDiagonalUpRight: Direction = (position: Position) => {
    if (this.isOnRight(position) || this.isOnOpponentBackRank(position)) return;
    return new Position(position.file + 1, position.rank + 1);
  };

  moveDiagonalDownRight: Direction = (position: Position) => {
    if (this.isOnRight(position) || this.isOnBackRank(position)) return;
    return new Position(position.file + 1, position.rank - 1);
  };

  moveRight: Direction = (position: Position) => {
    if (this.isOnRight(position)) return;
    return new Position(position.file + 1, position.rank);
  };

  moveLeft: Direction = (position: Position) => {
    if (this.isOnLeft(position)) return;
    return new Position(position.file - 1, position.rank);
  };

  private isOnLeft(position: Position) {
    return position.file === BoardFile.a;
  }

  private isOnRight(position: Position) {
    return position.file === BoardFile.h;
  }
  private isOnBackRank(position: Position) {
    return position.rank === 1;
  }

  private isOnOpponentBackRank(position: Position) {
    return position.rank === 8;
  }
}
