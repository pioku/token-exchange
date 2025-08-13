import { inject, Injectable } from '@angular/core';
import { Actions, createEffect } from '@ngrx/effects';
import { interval, map } from 'rxjs';
import { setPrice } from './exchange.actions';

@Injectable()
export class ExchangeEffects {
  private actions$ = inject(Actions);

  price$ = createEffect(() =>
    interval(500).pipe(
      map(() => setPrice({ price: this.randomizePrice(3770, 3790), timeStamp: Date.now() }))
    )
  );

  randomizePrice = (min: number, max: number) => +(min + Math.random() * (max - min)).toFixed(2);
}
