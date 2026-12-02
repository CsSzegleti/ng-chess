import { Piece } from './pieces/piece';
import { Position } from './position';
import { Tile } from './tile';

export class Board {
  tiles: Array<Tile>;
  capturedPieces: Array<Piece>;

  constructor() {
    // prettier-ignore
    this.tiles = [
      new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(),
      new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(),
      new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(),
      new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(),
      new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(),
      new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(),
      new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(),
      new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(), new Tile(),
    ];
    this.capturedPieces = [];
  }

  getPieceAt(position: Position | undefined): Piece | undefined {
    if (!position) return;
    return this.getTileAt(position).piece;
  }

  getTileAt(position: Position): Tile {
    return this.tiles[position.toBoardIndex()];
  }
}
