import { BoardFile } from '../../../enums/board-file';
import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { King } from '../../../models/pieces/king';
import { Rook } from '../../../models/pieces/rook';
import { Position } from '../../../models/position';
import { CheckCheckerService } from '../../check-checker.service';
import { MoveTesterService } from '../executor/move-tester.service';
import { inject } from '@angular/core';
import { AbstractMoveGeneratorStrategy } from './abstract-move-generator.strategy';

export class KingMoveGeneratorStrategy extends AbstractMoveGeneratorStrategy<King> {
  protected checkChecker = inject(CheckCheckerService);
  protected moveTester = inject(MoveTesterService);

  constructor() {
    super(King);
  }

  override generateMoves(params: {
    position: Position;
    board: Board;
    opponentMoves: Array<Move> | undefined;
  }): Array<Move> {
    const king: King = this.getValidPiece(
      params.position,
      params.board,
    ) as King;
    const moveHelper = this.moveHelperContext.getMoveHelper(king.color);

    const castleLong = (): Move | undefined => {
      if (this.moveStack.hasMoved(king)) return;

      if (
        this.checkChecker.isChecked({
          color: king.color,
          opponentMoves: params.opponentMoves ?? [],
          board: params.board,
        })
      )
        return;

      const rookPosition = new Position(
        BoardFile.a,
        params.position.rank,
      );
      const rook = params.board.getPieceAt(rookPosition);
      if (!(rook instanceof Rook) || this.moveStack.hasMoved(rook)) return;

      let file = rookPosition.file + 1;
      while (file < params.position.file) {
        const intermediaryPosition = new Position(
          file,
          params.position.rank,
        );
        if (params.board.getPieceAt(intermediaryPosition)) return;
        file++;
      }

      const intermediaryMove = new Move(
        params.position,
        new Position(
          params.position.file - 1,
          params.position.rank,
        ),
      );

      const testBoard = this.moveTester.play(intermediaryMove);
      if (
        this.checkChecker.isChecked({
          color: king.color,
          opponentMoves: params.opponentMoves ?? [],
          board: testBoard,
        })
      )
        return;

      return new Move(
        params.position,
        new Position(
          params.position.file - 2,
          params.position.rank,
        ),
      ).with(
        new Move(
          rookPosition,
          new Position(
            params.position.file - 1,
            params.position.rank,
          ),
          rook,
        ),
      );
    };

    const castleShort = (): Move | undefined => {
      if (this.moveStack.hasMoved(king)) return;
      if (
        this.checkChecker.isChecked({
          color: king.color,
          opponentMoves: params.opponentMoves ?? [],
          board: params.board,
        })
      )
        return;

      const rookPosition = new Position(
        BoardFile.h,
        params.position.rank,
      );
      const rook = params.board.getPieceAt(rookPosition);
      if (!(rook instanceof Rook) || this.moveStack.hasMoved(rook)) return;

      let file = rookPosition.file - 1;
      while (file > params.position.file) {
        const intermediaryPosition = new Position(
          file,
          params.position.rank,
        );
        if (params.board.getPieceAt(intermediaryPosition)) return;
        file--;
      }

      const intermediaryMove = new Move(
        params.position,
        new Position(
          params.position.file + 1,
          params.position.rank,
        ),
      );

      const testBoard = this.moveTester.play(intermediaryMove);
      if (
        this.checkChecker.isChecked({
          color: king.color,
          opponentMoves: params.opponentMoves ?? [],
          board: testBoard,
        })
      )
        return;

      return new Move(
        params.position,
        new Position(
          params.position.file + 2,
          params.position.rank,
        ),
      ).with(
        new Move(
          rookPosition,
          new Position(
            params.position.file + 1,
            params.position.rank,
          ),
          rook,
        ),
      );
    };

    return [
      moveHelper.moveUp,
      moveHelper.moveDown,
      moveHelper.moveLeft,
      moveHelper.moveRight,
      moveHelper.moveDiagonalUpLeft,
      moveHelper.moveDiagonalUpRight,
      moveHelper.moveDiagonalDownRight,
      moveHelper.moveDiagonalDownLeft,
    ]
      .map((direction) => {
        const newPosition = direction(params.position);
        if (!newPosition) return;
        const move = new Move(params.position, newPosition, king);
        const pieceInWay = params.board.getPieceAt(newPosition);
        if (pieceInWay) {
          if (king.isOpponent(pieceInWay)) {
            return move.with(new Move(newPosition, undefined, pieceInWay));
          } else {
            return;
          }
        } else {
          return move;
        }
      })
      .concat(castleLong())
      .concat(castleShort())
      .filter((move) => !!move);
  }
}
