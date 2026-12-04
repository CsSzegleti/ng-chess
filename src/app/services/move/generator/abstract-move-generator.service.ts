import { Piece } from '../../../models/pieces/piece';
import { Color } from '../../../enums/color';
import { Move } from '../../../models/move';
import { inject } from '@angular/core';
import { MoveStack } from '../../../models/move-stack';
import { MoveHelperContext } from '../../../util/move/move-helper-context';
import { Direction } from '../../../util/move/move-helper';
import { Position } from '../../../models/position';
import { Board } from '../../../models/board';

export abstract class AbstractMoveGeneratorService<P extends Piece> {
  protected moveStack = inject(MoveStack);
  protected moveHelperContext = inject(MoveHelperContext);

  constructor(public pieceType: new (color: Color) => P) {}

  abstract possibleNewPositions(params: {currentPosition: Position, board: Board, opponentCurrentMoves: Array<Move> | undefined}): Array<Move>;

  protected getValidPiece(currentPosition: Position, board: Board): Piece {
    const piece = this.getPiece(currentPosition, board);
    if (!this.isValidPiece(piece)) {
      throw new Error('Not the expected piece!');
    }

    return piece;
  }

  protected moveStraightLine(
    currentPosition: Position,
    board: Board,
    direction: Direction,
  ): Array<Move> {
    const piece = this.getValidPiece(currentPosition, board);
    let newPosition: Position | undefined = direction(currentPosition);
    let possibleMoves: Array<Move> = [];
    if (newPosition == undefined) return [];
    let pieceInWay = board.getPieceAt(newPosition);

    while (newPosition != undefined && !pieceInWay) {
      possibleMoves.push(new Move(currentPosition, newPosition, piece));
      newPosition = direction(newPosition);
      pieceInWay = board.getPieceAt(newPosition);
    }

    if (
      pieceInWay &&
      !this.getValidPiece(currentPosition, board).isFriendly(pieceInWay)
    ) {
      const capture = new Move(currentPosition, newPosition, piece).with(
        new Move(newPosition, undefined, pieceInWay),
      );
      possibleMoves.push(capture);
    }

    return possibleMoves;
  }

  private getPiece(currentPosition: Position, board: Board): Piece {
    const piece = board.getPieceAt(currentPosition);

    if (!piece) {
      throw new Error('There is no piece on that location!');
    }

    return piece;
  }

  private isValidPiece(piece: Piece): boolean {
    return piece instanceof this.pieceType;
  }
}
