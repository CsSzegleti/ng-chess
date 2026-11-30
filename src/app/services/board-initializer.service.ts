import { Service } from '@angular/core';
import { inject } from '@angular/core';
import { Board } from '../models/board';
import { Move } from '../models/move';
import { Rook } from '../models/pieces/rook';
import { Color } from '../enums/color';
import { MoveExecutorService } from './move/executor/move-executor.service';
import { Knight } from '../models/pieces/knight';
import { Bishop } from '../models/pieces/bishop';
import { Queen } from '../models/pieces/queen';
import { King } from '../models/pieces/king';
import { Pawn } from '../models/pieces/pawn';
import { Position } from '../models/position';
import { BoardFile } from '../enums/board-file';

@Service()
export class BoardInitializerService {
  private board = inject(Board);
  private moveExecutor = inject(MoveExecutorService);
  private moves: Array<Move> = [
    new Move(undefined, new Position(BoardFile.a, 8), new Rook(Color.dark)),
    new Move(undefined, new Position(BoardFile.b, 8), new Knight(Color.dark)),
    new Move(undefined, new Position(BoardFile.c, 8), new Bishop(Color.dark)),
    new Move(undefined, new Position(BoardFile.d, 8), new Queen(Color.dark)),
    new Move(undefined, new Position(BoardFile.e, 8), new King(Color.dark)),
    new Move(undefined, new Position(BoardFile.f, 8), new Bishop(Color.dark)),
    new Move(undefined, new Position(BoardFile.g, 8), new Knight(Color.dark)),
    new Move(undefined, new Position(BoardFile.h, 8), new Rook(Color.dark)),
    new Move(undefined, new Position(BoardFile.a, 7), new Pawn(Color.dark)),
    new Move(undefined, new Position(BoardFile.b, 7), new Pawn(Color.dark)),
    new Move(undefined, new Position(BoardFile.c, 7), new Pawn(Color.dark)),
    new Move(undefined, new Position(BoardFile.d, 7), new Pawn(Color.dark)),
    new Move(undefined, new Position(BoardFile.e, 7), new Pawn(Color.dark)),
    new Move(undefined, new Position(BoardFile.f, 7), new Pawn(Color.dark)),
    new Move(undefined, new Position(BoardFile.g, 7), new Pawn(Color.dark)),
    new Move(undefined, new Position(BoardFile.h, 7), new Pawn(Color.dark)),
    new Move(undefined, new Position(BoardFile.a, 2), new Pawn(Color.light)),
    new Move(undefined, new Position(BoardFile.b, 2), new Pawn(Color.light)),
    new Move(undefined, new Position(BoardFile.c, 2), new Pawn(Color.light)),
    new Move(undefined, new Position(BoardFile.d, 2), new Pawn(Color.light)),
    new Move(undefined, new Position(BoardFile.e, 2), new Pawn(Color.light)),
    new Move(undefined, new Position(BoardFile.f, 2), new Pawn(Color.light)),
    new Move(undefined, new Position(BoardFile.g, 2), new Pawn(Color.light)),
    new Move(undefined, new Position(BoardFile.h, 2), new Pawn(Color.light)),
    new Move(undefined, new Position(BoardFile.a, 1), new Rook(Color.light)),
    new Move(undefined, new Position(BoardFile.b, 1), new Knight(Color.light)),
    new Move(undefined, new Position(BoardFile.c, 1), new Bishop(Color.light)),
    new Move(undefined, new Position(BoardFile.d, 1), new Queen(Color.light)),
    new Move(undefined, new Position(BoardFile.e, 1), new King(Color.light)),
    new Move(undefined, new Position(BoardFile.f, 1), new Bishop(Color.light)),
    new Move(undefined, new Position(BoardFile.g, 1), new Knight(Color.light)),
    new Move(undefined, new Position(BoardFile.h, 1), new Rook(Color.light)),
  ];

  init() {
    this.resetBoard();
    for (const move of this.moves) {
      this.moveExecutor.execute(move);
    }
  }

  private resetBoard() {
    this.board.capturedPieces = [];
    this.board.tiles.forEach((tile) => (tile.piece = undefined));
  }
}
