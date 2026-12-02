import { Color } from '../../enums/color';

export abstract class Piece {

  constructor(
    public color: Color,
    public manifest: string,
  ) {}

  get assetName(): string {
    return `${this.manifest}${this.color == Color.dark ? 'd' : 'l'}t45.svg`;
  }

  isOpponent(other: Piece | undefined): boolean {
    return this.color !== other?.color;
  }

  isFriendly(other: Piece): boolean {
    return this.color === other.color;
  }
}
