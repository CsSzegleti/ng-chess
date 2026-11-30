import { Move } from "../../../models/move";
import { Queen } from "../../../models/pieces/queen";
import { Position } from "../../../models/position";
import { AbstractMoveGeneratorService } from "./abstract-move-generator.service";

export class QueenMoveGeneratorServcie extends AbstractMoveGeneratorService<Queen> {
  constructor() {
    super(Queen);
  }

  possibleNewPositions(currentPosition: Position): Array<Move> {
    const rook: Queen = this.getValidPiece(currentPosition) as Queen;
    const moveHelper = this.moveHelperContext.getMoveHelper(rook.color);

    let possibleIndexes: Array<Move> = [];

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveUp),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDown),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveLeft),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveRight),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDiagonalUpLeft),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDiagonalUpRight),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDiagonalDownRight),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDiagonalDownLeft),
    );

    return possibleIndexes;
  }
}
