import { Color } from '../enums/color';

export class Player {
  constructor(
    public color: Color,
    public name?: string,
    public elo?: number,
  ) {}
}
