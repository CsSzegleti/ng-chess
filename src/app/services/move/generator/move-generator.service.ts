import {
  EnvironmentInjector,
  inject,
  runInInjectionContext,
  Service,
} from '@angular/core';
import { MOVE_GENERATOR_TOKEN } from '../../../app.config';
import { AbstractMoveGeneratorStrategy } from './abstract-move-generator.strategy';
import { Piece } from '../../../models/pieces/piece';
import { MoveGeneratorContext } from './move-generator-context';
import { Color } from '../../../enums/color';
import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { Position } from '../../../models/position';
import { CheckCheckerService } from '../../check-checker.service';
import { MoveTesterService } from '../executor/move-tester.service';

@Service()
export class MoveGeneratorService {
  private moveGenerators: Array<AbstractMoveGeneratorStrategy<Piece>> =
    inject(MOVE_GENERATOR_TOKEN);
  private moveGeneratorContext = inject(MoveGeneratorContext);
  private checkChecker = inject(CheckCheckerService);
  private moveTester = inject(MoveTesterService);
  private environmentInjector = inject(EnvironmentInjector);

  private setMoveGeneratorFor(piece: Piece) {
    runInInjectionContext(this.environmentInjector, () => {
      const moveGenerator = this.moveGenerators.find(
        (generator) => piece instanceof generator.pieceType,
      );
      if (!moveGenerator)
        throw new Error(`No move generator for ${piece?.manifest}`);

      this.moveGeneratorContext.strategy = moveGenerator;
    });
  }

  generateValidMovesFor(color: Color, board: Board): Map<Piece, Array<Move>> {
    let moves: Map<Piece, Array<Move>> = new Map();
    board.tiles.forEach((_, i) => {
      const position = Position.from(i);
      const piece = board.getPieceAt(position);
      if (piece && piece.color === color) {
        moves.set(
          piece,
          this.generateValidMoves({ position, piece, board }) ?? [],
        );
      }
    });

    return moves;
  }

  private getPossibleMovesFor(
    color: Color,
    board: Board,
  ): Map<Piece, Array<Move>> {
    let moves: Map<Piece, Array<Move>> = new Map();
    board.tiles.forEach((_, i) => {
      const position = Position.from(i);
      const piece = board.getPieceAt(position);
      if (piece && piece.color === color) {
        this.setMoveGeneratorFor(piece);
        moves.set(
          piece,
          this.moveGeneratorContext.generateMoves({
            position,
            board,
            opponentMoves: undefined,
          }) ?? [],
        );
      }
    });

    return moves;
  }

  private generateValidMoves(params: {
    position: Position;
    piece: Piece;
    board: Board;
  }): Array<Move> | undefined {
    this.setMoveGeneratorFor(params.piece);
    const moves = this.moveGeneratorContext.generateMoves({
      position: params.position,
      board: params.board,
      opponentMoves: [].flat(),
    });

    if (!moves) return;

    return moves.filter((move) => {
      const sandboxBoard = this.moveTester.play(move);
      const opponentMoves = [
        ...this.getPossibleMovesFor(
          Color.invert(params.piece.color),
          sandboxBoard,
        ).values(),
      ].flat();

      return !this.checkChecker.isChecked({
        color: params.piece.color,
        opponentMoves: opponentMoves,
        board: sandboxBoard,
      });
    });
  }
}
