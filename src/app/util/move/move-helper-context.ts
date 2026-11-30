import { Injectable } from '@angular/core';
import { Color } from '../../enums/color';
import { LightMoveHelper } from './light-move-helper';
import { DarkMoveHelper } from './dark-move-helper';

@Injectable({ providedIn: 'root' })
export class MoveHelperContext {
  private lightMoveHelper = new LightMoveHelper();
  private darkMoveHelper = new DarkMoveHelper();

  getMoveHelper(color: Color) {
    switch (color) {
      case Color.light:
        return this.lightMoveHelper;
      case Color.dark:
        return this.darkMoveHelper;
    }
  }
}
