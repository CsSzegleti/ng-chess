import { inject, Injectable } from '@angular/core';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';
import { Piece } from '../../../models/pieces/piece';
import { MOVE_GENERATOR_TOKEN } from '../../../app.config';
import { Position } from '../../../models/position';
import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { CheckCheckerService } from '../../check-checker.service';
import { Color } from '../../../enums/color';
import { MoveTesterService } from '../executor/move-tester.service';

@Injectable({
  providedIn: 'root',
})
export class MoveGeneratorContext {
  private moveGenerators: Array<AbstractMoveGeneratorService<any>> =
    inject(MOVE_GENERATOR_TOKEN);
  private checkChecker = inject(CheckCheckerService);
  private moveTester = inject(MoveTesterService);

  constructor() {}

  getMoveGeneratorFor(piece: Piece): AbstractMoveGeneratorService<Piece> {
    const moveGenerator = this.moveGenerators.find(
      (generator) => piece instanceof generator.pieceType,
    );
    if (!moveGenerator)
      throw new Error(`No move generator for ${piece?.manifest}`);
    return moveGenerator;
  }

  private getOpponentPossibleMoves(color: Color, board: Board): Array<Move> {
    let opponentMoves: Array<Move> = [];
    board.tiles.forEach((_, i) => {
      const position = Position.from(i);
      const piece = board.getPieceAt(position);
      if (piece && piece.color === color * -1) {
        const moveGenerator = this.getMoveGeneratorFor(piece);
        opponentMoves = opponentMoves.concat(
          moveGenerator.possibleNewPositions({
            currentPosition: position,
            board,
            opponentCurrentMoves: undefined,
          }),
        );
      }
    });

    return opponentMoves;
  }

  getValidMoves(currentPosition: Position, board: Board): Array<Move> {
    const currentPiece = board.getPieceAt(currentPosition);
    if (!currentPiece) return [];
    const moveGenerator = this.getMoveGeneratorFor(currentPiece);
    const moves = moveGenerator.possibleNewPositions({
      currentPosition,
      board,
      opponentCurrentMoves: this.getOpponentPossibleMoves(
        currentPiece.color,
        board,
      ),
    });

    return moves.filter((move) => {
      const sandboxBoard = this.moveTester.play(move);
      const opponentMoves = this.getOpponentPossibleMoves(currentPiece.color, sandboxBoard)

      return !this.checkChecker.isChecked({
        color: currentPiece.color,
        opponentMoves: opponentMoves,
        board: sandboxBoard,
      });
    });
  }
}
