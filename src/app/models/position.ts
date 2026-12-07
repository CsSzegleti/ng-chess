import { BoardFile } from '../enums/board-file';

export class Position {
  constructor(
    public file: BoardFile,
    public rank: number,
  ) {}

  toString() {
    return `${BoardFile[this.file]}${this.rank + 1}`;
  }

  toBoardIndex = () => 64 - this.rank * 8 + this.file;

  equals(other?: Position): boolean {
    if (!other) return false;

    return this.rank === other.rank && this.file === other.file;
  }

  static from(index: number): Position {
    const rank = Math.ceil((64 - index) / 8);
    const file = index % 8;
    return new Position(file, rank);
  }
}
