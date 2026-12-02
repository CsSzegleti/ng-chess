import { inject, Injectable } from '@angular/core';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';
import { Piece } from '../../../models/pieces/piece';
import { MOVE_GENERATOR_TOKEN } from '../../../app.config';
import { Position } from '../../../models/position';
import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { MoveExecutorService } from '../executor/move-executor.service';
import { BoardInitializerService } from '../../board-initializer.service';
import { CheckCheckerService } from '../../check-checker.service';
import { MoveStack } from '../../../models/move-stack';

@Injectable({
  providedIn: 'root',
})
export class MoveGeneratorContext {
  private moveGenerators: Array<AbstractMoveGeneratorService<any>> =
    inject(MOVE_GENERATOR_TOKEN);
  private moveExecutor = inject(MoveExecutorService);
  private boardInitializer = inject(BoardInitializerService);
  private checkChecker = inject(CheckCheckerService);
  private moveStack = inject(MoveStack);

  constructor() {}

  getMoveGeneratorFor(piece: Piece): AbstractMoveGeneratorService<Piece> {
    const moveGenerator = this.moveGenerators.find(
      (generator) => piece instanceof generator.pieceType,
    );
    if (!moveGenerator)
      throw new Error(`No move generator for ${piece?.manifest}`);
    return moveGenerator;
  }

  getValidMoves(currentPosition: Position, board: Board): Array<Move> {
    const piece = board.getPieceAt(currentPosition);
    if (!piece) return [];
    const moveGenerator = this.getMoveGeneratorFor(piece);
    const moves = moveGenerator.possibleNewPositions(currentPosition, board);

    return moves.filter((move) => {
      const sandboxBoard = new Board();
      this.boardInitializer.init(sandboxBoard);
      this.moveStack
        .list()
        .forEach((move) => this.moveExecutor.execute(move, sandboxBoard));
      this.moveExecutor.execute(move, sandboxBoard);

      let allMoves: Array<Move> = [];
      sandboxBoard.tiles.forEach((_, i) => {
        const position = Position.from(i);
        const piece = sandboxBoard.getPieceAt(position);
        if (piece) {
          const moveGenerator = this.getMoveGeneratorFor(piece);
          allMoves = allMoves.concat(
            moveGenerator.possibleNewPositions(position, sandboxBoard),
          );
        }
      });


      return !this.checkChecker.isChecked(piece.color, allMoves);
    });
  }
}
