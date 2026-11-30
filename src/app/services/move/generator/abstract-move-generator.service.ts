import { Piece } from '../../../models/pieces/piece';
import { Color } from '../../../enums/color';
import { Move } from '../../../models/move';
import { inject } from '@angular/core';
import { Board } from '../../../models/board';
import { MoveStack } from '../../../models/move-stack';
import { MoveHelperContext } from '../../../util/move/move-helper-context';
import { Direction } from '../../../util/move/move-helper';
import { Position } from '../../../models/position';

export abstract class AbstractMoveGeneratorService<P extends Piece> {
  protected board = inject(Board);
  protected moveStack = inject(MoveStack);
  protected moveHelperContext = inject(MoveHelperContext);

  constructor(private pieceType: new (color: Color) => P) {}

  abstract possibleNewPositions(currentPosition: Position): Array<Move>;

  getValidPiece(currentPosition: Position): Piece {
    const piece = this.getPiece(currentPosition);
    if (!this.isValidPiece(piece)) {
      throw new Error('Not the expected piece!');
    }

    return piece;
  }

  private getPiece(currentPosition: Position): Piece {
    const piece = this.board.getPieceAt(currentPosition);

    if (!piece) {
      throw new Error('There is no piece on that location!');
    }

    return piece;
  }

  moveStraightLine(
    currentPosition: Position,
    direction: Direction,
  ): Array<Move> {
    const piece = this.getValidPiece(currentPosition);
    let newPosition: Position | undefined = direction(currentPosition);
    let possibleMoves: Array<Move> = [];
    if (newPosition == undefined) return [];
    let pieceInWay = this.board.getPieceAt(newPosition);

    while (newPosition != undefined && !pieceInWay) {
      pieceInWay = this.board.getPieceAt(newPosition);
      possibleMoves.push(new Move(currentPosition, newPosition, piece));
      newPosition = direction(newPosition);
    }

    if (
      pieceInWay &&
      !this.getValidPiece(currentPosition).isFriendly(pieceInWay)
    ) {
      const capture = new Move(currentPosition, newPosition, piece).with(
        new Move(newPosition, undefined, pieceInWay),
      );
      possibleMoves.push(capture);
    }

    return possibleMoves;
  }

  private isValidPiece(piece: Piece): boolean {
    return piece instanceof this.pieceType;
  }
}
