# Interface: Code

An object that contains the language, content and compiled code for each of the 3 [code editors](https://livecodes.io/docs/features/projects)
and the [result page](https://livecodes.io/docs/features/result) HTML.

See [docs](https://livecodes.io/docs/api/interfaces/Code) for details.

## Properties

### markup

> **markup**: `object`

Markup editor code.

#### compiled

> **compiled**: `string`

The compiled code.

#### content

> **content**: `string`

The source code.

#### language

> **language**: [`Language`](../type-aliases/Language.md)

The language of the code.

#### Defined in

[src/sdk/models.ts:1500](https://github.com/harrisbmark/livecodes/blob/b52962f3b201d335eb27e625d0f2e86a534e4856/src/sdk/models.ts#L1500)

***

### result

> **result**: `string`

The HTML content of the result page.

#### Defined in

[src/sdk/models.ts:1527](https://github.com/harrisbmark/livecodes/blob/b52962f3b201d335eb27e625d0f2e86a534e4856/src/sdk/models.ts#L1527)

***

### script

> **script**: `object`

Script editor code.

#### compiled

> **compiled**: `string`

The compiled code.

#### content

> **content**: `string`

The source code.

#### language

> **language**: [`Language`](../type-aliases/Language.md)

The language of the code.

#### Defined in

[src/sdk/models.ts:1518](https://github.com/harrisbmark/livecodes/blob/b52962f3b201d335eb27e625d0f2e86a534e4856/src/sdk/models.ts#L1518)

***

### style

> **style**: `object`

Style editor code.

#### compiled

> **compiled**: `string`

The compiled code.

#### content

> **content**: `string`

The source code.

#### language

> **language**: [`Language`](../type-aliases/Language.md)

The language of the code.

#### Defined in

[src/sdk/models.ts:1509](https://github.com/harrisbmark/livecodes/blob/b52962f3b201d335eb27e625d0f2e86a534e4856/src/sdk/models.ts#L1509)