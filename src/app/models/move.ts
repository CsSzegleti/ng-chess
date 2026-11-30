import { Piece } from './pieces/piece';
import { Position } from './position';

export class Move {
  public other?: Move;

  constructor(
    public from?: Position,
    public to?: Position,
    public piece?: Piece,
  ) {}

  with(move: Move): Move {
    this.other = move;
    return this;
  }

  toUCI(): string | undefined {
    if (this.from == undefined || this.to == undefined) return;
    return `${this.from.toString()}${this.to.toString()}`;
  }
}
