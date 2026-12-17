import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { of } from 'rxjs';

@Component({
  selector: 'app-translate-pipe-preview',
  imports: [AsyncPipe, TranslatePipe],
  template: `
    <p>{{ 'app.title' | translate:undefined:'fr' }}</p>
    <p>{{ 'app.hello' | translate:{ name: name }:(language$ | async) }}</p>
    <p>{{ 'HELLO' | translate:(enabled ? params : undefined) }}</p>
  `,
})
export class TranslatePipePreview {
  name = 'Ada';
  language$ = of('fr');
  enabled = true;
  params = { name: this.name };
}

type Params = Parameters<TranslatePipe['transform']>[1];

export function readName(params: Params): unknown {
  return params != null && typeof params === 'object' ? params['name'] : undefined;
}

export function translateGreeting(pipe: TranslatePipe) {
  pipe.transform('HELLO');
  pipe.transform('HELLO', undefined, 'fr');
}
