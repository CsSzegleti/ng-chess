import { Piece } from './pieces/piece';
import { Position } from './position';
import { Tile } from './tile';

export class Board {
  tiles: Array<Tile>;

  capturedPieces: Array<Piece>;

  constructor(_tiles: Array<Tile>) {
    if (_tiles.length != 64) throw new Error('Invalid number of tiles.');

    this.tiles = _tiles;
    this.capturedPieces = [];
  }

  getPieceAt(position: Position | undefined): Piece | undefined {
    if (!position) return;
    return this.tiles[position.toBoardIndex()].piece;
  }
}
