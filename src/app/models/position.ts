import { BoardFile } from '../enums/board-file';

export class Position {

  constructor(
    public file: BoardFile,
    public rank: number,
  ) {}

  toString() {
    return `${BoardFile[this.file]}${this.rank}`;
  }

  toBoardIndex = () => 64 - (this.rank * 8 + this.file);
}
