import { AbstractMoveGeneratorService } from './abstract-move-generator.service';
import { Pawn } from '../../../models/pieces/pawn';
import { Move } from '../../../models/move';
import { Direction } from '../../../util/move/move-helper';
import { Position } from '../../../models/position';
import { Board } from '../../../models/board';

export class PawnMoveGeneratorService extends AbstractMoveGeneratorService<Pawn> {
  constructor() {
    super(Pawn);
  }

  override possibleNewPositions(params: {
    currentPosition: Position;
    board: Board;
  }): Array<Move> {
    const pawn: Pawn = this.getValidPiece(
      params.currentPosition,
      params.board,
    ) as Pawn;
    const moveHelper = this.moveHelperContext.getMoveHelper(pawn.color);

    const possibleMoves: Array<Move> = [];

    const moveUp = (): Move | undefined => {
      const newPosition: Position | undefined = moveHelper.moveUp(
        params.currentPosition,
      );
      if (!newPosition) return;
      if (params.board.getPieceAt(newPosition)) return;

      return new Move(params.currentPosition, newPosition, pawn);
    };

    const moveDoubleUp = (): Move | undefined => {
      if (this.moveStack.hasMoved(pawn)) return;

      let i = 0;
      let newPosition: Position | undefined = params.currentPosition;

      while (i < 2 && newPosition) {
        newPosition = moveHelper.moveUp(newPosition);
        if (!newPosition) return;
        if (params.board.getPieceAt(newPosition)) return;
        i++;
      }

      return new Move(params.currentPosition, newPosition, pawn);
    };

    const checkCapture = (move: Direction): Move | undefined => {
      const newPosition = move(params.currentPosition);

      if (!newPosition) return;
      const pieceToCapture = params.board.getPieceAt(newPosition);
      if (!pieceToCapture || pawn.isFriendly(pieceToCapture)) return;

      const capture = new Move(params.currentPosition, newPosition, pawn);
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
      if (lastMove.to?.rank !== params.currentPosition.rank) return;
      if (Math.abs(lastMove.to.file - params.currentPosition.file) !== 1)
        return;
      const newPosition = moveHelper.moveUp(lastMove.to);
      return new Move(params.currentPosition, newPosition, pawn).with(
        new Move(lastMove.to, undefined, lastMove.piece),
      );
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
