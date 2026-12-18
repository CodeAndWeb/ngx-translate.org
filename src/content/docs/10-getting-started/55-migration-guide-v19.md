---
title: Migration guide v18 → v19 (preview)
description: Update TranslatePipe arguments in Angular templates and TypeScript before upgrading to ngx-translate v19.
slug: getting-started/migration-guide-v19
---

**v19 is unreleased.** To prepare for the
[`TranslatePipe` changes](https://github.com/ngx-translate/core/pull/1701),
search for `| translate:` in templates and calls to `TranslatePipe.transform()`
in TypeScript. Calls with just a key or a key and a plain parameter object
can stay as they are.

## 1. Check interpolation parameters

When `enabled` is false, `enabled && params` passes `false` to the pipe.
Angular rejects this with `strictTemplates` enabled. Pass `undefined` or `null`
to omit parameters.

```html
<!-- v18 -->
{{ 'HELLO' | translate:(enabled && params) }}

<!-- v19 -->
{{ 'HELLO' | translate:(enabled ? params : undefined) }}
```

The new `TranslatePipeParams` type exported by `@ngx-translate/core` accepts
an interpolation object or a string containing a serialized object, such as `"{name:'Ada'}"`.
Objects typed with an interface still work.

TypeScript and strict templates reject numbers, booleans, functions, arrays (including readonly
arrays) and other iterables such as `Map` and `Set` as the whole argument.

- If a function builds the parameters, pass `makeParams()`.
- If you have a map with string keys, pass `Object.fromEntries(map)`.
- To interpolate a list, pass an object such as `{ names: ['Ada', 'Lin'] }`.

Your parser still determines which values it can format inside the object.
The shared `InterpolationParameters` type for service calls is unchanged.

## 2. Narrow extracted parameter types

If you use `Parameters<TranslatePipe['transform']>[1]`, check for an object
before reading properties. The argument can also be a string, `null` or
`undefined`.

```ts
import type { TranslatePipe } from '@ngx-translate/core';

type Params = Parameters<TranslatePipe['transform']>[1];

function readName(params: Params): unknown {
  return params != null && typeof params === 'object' ? params['name'] : undefined;
}
```

## 3. Check the language and remove extra arguments

The pipe accepts at most three arguments, including the key. In v18, it
ignored arguments after the interpolation parameters. In v19, the third
argument selects a language. Remove it if you want the current language.

```ts
// v18
pipe.transform('HELLO', undefined, 'fr', 'ignored');

// v19, keep the current language and configured fallbacks
pipe.transform('HELLO');

// v19, look up the key only in French
pipe.transform('HELLO', undefined, 'fr');
```

An [explicit language](/getting-started/translating-your-components/#override-the-language-for-one-binding-v19-preview)
must already be loaded. Use `null` or `undefined` to clear the override.

Run your Angular build with `strictTemplates` enabled to check the updated
bindings. Check any third argument that was already a string even if the
build succeeds, since it can now change the displayed language.
