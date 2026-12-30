# Interface: TestResult

Represents the result of a single test.

## Properties

### duration

> **duration**: `number`

Time taken to run the test in milliseconds.

#### Defined in

[src/sdk/models.ts:855](https://github.com/harrisbmark/livecodes/blob/b52962f3b201d335eb27e625d0f2e86a534e4856/src/sdk/models.ts#L855)

***

### errors

> **errors**: `string`[]

Array of error messages if the test failed.

#### Defined in

[src/sdk/models.ts:857](https://github.com/harrisbmark/livecodes/blob/b52962f3b201d335eb27e625d0f2e86a534e4856/src/sdk/models.ts#L857)

***

### status

> **status**: `"pass"` \| `"fail"` \| `"skip"`

The status of the test.

#### Defined in

[src/sdk/models.ts:859](https://github.com/harrisbmark/livecodes/blob/b52962f3b201d335eb27e625d0f2e86a534e4856/src/sdk/models.ts#L859)

***

### testPath

> **testPath**: `string`[]

The path to the test in the test suite.

#### Defined in

[src/sdk/models.ts:861](https://github.com/harrisbmark/livecodes/blob/b52962f3b201d335eb27e625d0f2e86a534e4856/src/sdk/models.ts#L861)