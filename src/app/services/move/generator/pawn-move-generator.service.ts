import { Injectable } from '@angular/core';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';
import { Pawn } from '../../../models/pieces/pawn';
import { Move } from '../../../models/move';
import { BoardUtils } from '../../../util/board-utils';
import { Direction } from '../../../util/move/move-helper';
import { Position } from '../../../models/position';

@Injectable({
  providedIn: 'root',
})
export class PawnMoveParserService extends AbstractMoveGeneratorService<Pawn> {
  constructor() {
    super(Pawn);
  }

  override possibleNewPositions(currentPosition: Position): Array<Move> {
    const pawn: Pawn = this.getValidPiece(currentPosition) as Pawn;
    const moveHelper = this.moveHelperContext.getMoveHelper(pawn.color);

    const possibleMoves: Array<Move> = [];

    const moveUp = (): Move | undefined => {
      const newPosition: Position | undefined =
        moveHelper.moveUp(currentPosition);
      if (!newPosition) return;
      if (this.board.getPieceAt(newPosition)) return;

      return new Move(currentPosition, newPosition, pawn);
    };

    const moveDoubleUp = (): Move | undefined => {
      if (this.moveStack.hasMoved(pawn)) return;

      let i = 0;
      let newPosition: Position | undefined = currentPosition;

      while (i < 2 && newPosition) {
        newPosition = moveHelper.moveUp(newPosition);
        if (!newPosition) return;
        if (this.board.getPieceAt(newPosition)) return;
        i++;
      }

      return new Move(currentPosition, newPosition, pawn);
    };

    const checkCapture = (move: Direction): Move | undefined => {
      const newPosition = move(currentPosition);

      if (!newPosition) return;
      const pieceToCapture = this.board.getPieceAt(newPosition);
      if (!pieceToCapture || pawn.isFriendly(pieceToCapture)) return;

      const capture = new Move(currentPosition, newPosition, pawn);
      capture.other = new Move(newPosition, undefined, pieceToCapture);

      return capture;
    };

    const chechAnPassant = (): Move | undefined => {
      const isDoublePawnMove = (move: Move) => {
        if (!(move.piece instanceof Pawn)) return;
        if (move.from == undefined || move.to == undefined) return;

        return Math.abs(move.from.rank - move.to.rank) === 2;
      };
      const lastMove = this.moveStack.last();

      if (!lastMove) return;
      if (!isDoublePawnMove(lastMove)) return;
      if (lastMove.to?.rank !== currentPosition.rank) return;
      const moveDirection: Direction = BoardUtils.isToLeft(
        currentPosition,
        lastMove.to!,
        pawn.color,
      )
        ? moveHelper.moveDiagonalUpLeft
        : moveHelper.moveDiagonalUpRight;
      const newPosition = moveDirection(currentPosition);
      const capture = new Move(currentPosition, newPosition, pawn);
      capture.other = new Move(lastMove.to, undefined, lastMove.piece);

      return capture;
    };

    const simpleMove = moveUp();
    if (simpleMove) possibleMoves.push(simpleMove);

    const doubleMove = moveDoubleUp();
    if (doubleMove) possibleMoves.push(doubleMove);

    const diagonalUpLeftCapture = checkCapture(moveHelper.moveDiagonalUpLeft);
    if (diagonalUpLeftCapture) possibleMoves.push(diagonalUpLeftCapture);

    const diagonalUpRightCapture = checkCapture(moveHelper.moveDiagonalUpRight);
    if (diagonalUpRightCapture) possibleMoves.push(diagonalUpRightCapture);

    const anPassant = chechAnPassant();
    if (anPassant) possibleMoves.push(anPassant);

    return possibleMoves;
  }
}
