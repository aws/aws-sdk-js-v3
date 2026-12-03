### Smithy JSON AST model compression

This describes an encoding for the `shapes` entry of a Smithy JSON AST, which describes the shapes as streams of small numbers to save space.

### The smallest example

> Examples are in JSON5 (unquoted keys, inline comments).

One shape:

```json
{
  "smithy": "2.0",
  "shapes": {
    "org.namespace#Widget": { "type": "string" }
  }
}
```

Its `shapes` entry is encoded as three records, each keyed by stream name: strings, non-string scalars (numbers, booleans, and null), and
the tokens that refer to them. `smithy` is kept as it is.

The examples show the values before the tokens so that they read in order. The encoder writes the tokens first, because that order is
0.3% to 1.8% smaller after gzip on the AWS models below.

The tokens are:

| token   | meaning                                                                                |
| ------- | -------------------------------------------------------------------------------------- |
| `0`     | a new string: the next entry of this stream's strings                                  |
| `1`     | a new number, boolean, or null: the next entry of this stream's scalars                |
| `2, n`  | a new array of `n` elements                                                            |
| `3`     | a new object: its key list, then its values                                            |
| `4 + i` | a repeat of this stream's `i`-th distinct value, numbered in order of first appearance |

A distinct value is numbered when it first appears, before any values nested inside it.

```json5
{
  smithy: "2.0",
  shapes: [
    // strings
    { "@shapeId": ["org.namespace#Widget"], "@key": ["type"], type: ["string"] },
    // non-string scalars
    {},
    // tokens
    {
      "@shapes": [3], // 3: the shapes map is a new object
      "@shapes{}": [2, 1], // 2, 1: its key list is a new array of 1 element
      "@shapeId": [0], // 0: that key is a new string, "org.namespace#Widget"
      "@shape": [3], // 3: the shape is a new object
      "@shape{}": [2, 1], // 2, 1: its key list is a new array of 1 element
      "@key": [0], // 0: that key is a new string, "type"
      type: [0], // 0: the value of "type" is a new string, "string"
    },
  ],
}
```

Wait! I know this first example looks even larger than the input, but the compression shows up as we move beyond a trivial model.

Values are written depth-first, and an object's key list is written before its values, so decoding is a single pass that reads each stream
in order.

### Streams

A value is written to the stream named after the object key it sits under. These values have their own streams:

| value                                   | stream     |
| --------------------------------------- | ---------- |
| the shapes map                          | `@shapes`  |
| a shape                                 | `@shape`   |
| a member                                | `@member`  |
| a shapes map key, or a `target` value   | `@shapeId` |
| other object keys                       | `@key`     |
| the key list of an object in stream `X` | `X{}`      |
| an element of an array in stream `X`    | `X[]`      |

### Repeats

```json
{
  "smithy": "2.0",
  "shapes": {
    "org.namespace#Name": { "type": "string" },
    "org.namespace#Label": { "type": "string" },
    "org.namespace#Count": { "type": "integer" }
  }
}
```

```json5
{
  smithy: "2.0",
  shapes: [
    // strings
    {
      "@shapeId": [
        "org.namespace#Name",
        [14, "Label"], // the 14 means take the 14-length prefix of the previous string, "org.namespace#", then append "Label"
        [14, "Count"], // the same 14-length prefix, "org.namespace#", then "Count"
      ],
      "@key": ["type"],
      type: ["string", "integer"],
    },
    // non-string scalars
    {},
    // tokens
    {
      "@shapes": [3], // the shapes map is a new object
      "@shapes{}": [2, 3], // its key list is a new array of 3 elements
      "@shapeId": [
        0, // "org.namespace#Name"
        0, // "org.namespace#Label"
        0, // "org.namespace#Count"
      ],
      "@shape": [
        3, // Name: a new object
        4, // Label: a repeat of value 0 of @shape, Name's shape
        3, // Count: a new object
      ],
      "@shape{}": [
        2, // Name's key list: a new array
        1, // of 1 element, ["type"]
        4, // Count's key list: a repeat of value 0 of @shape{}
      ],
      "@key": [0], // "type", written once
      type: [
        0, // Name's type: "string"
        0, // Count's type: "integer". Label's type is not written.
      ],
    },
  ],
}
```

`org.namespace#Label` is identical to `org.namespace#Name`, so `@shape` holds `4`, a repeat of its first value, and nothing under it is written. `org.namespace#Count` is a new shape
object, but its key list `["type"]` repeats, so `@shape{}` holds `4`. The `type` stream holds two new strings, `"string"` and `"integer"`.

### Members and targets

```json
{
  "smithy": "2.0",
  "shapes": {
    "org.namespace#Name": { "type": "string" },
    "org.namespace#Widget": {
      "type": "structure",
      "members": {
        "name": { "target": "org.namespace#Name" },
        "label": { "target": "org.namespace#Name" }
      }
    }
  }
}
```

```json5
{
  smithy: "2.0",
  shapes: [
    // strings
    {
      "@shapeId": ["org.namespace#Name", [14, "Widget"]],
      "@key": ["type", "members", "name", "label", "target"],
      type: ["string", "structure"],
    },
    // non-string scalars
    {},
    // tokens
    {
      "@shapes": [3],
      "@shapes{}": [2, 2],
      "@shapeId": [
        0, // the key "org.namespace#Name"
        0, // the key "org.namespace#Widget"
        4, // name's target: a repeat of value 0, "org.namespace#Name"
      ],
      "@shape": [
        3, // Name: a new object
        3, // Widget: a new object
      ],
      "@shape{}": [
        2, // Name's key list: a new array
        1, // of 1 element, ["type"]
        2, // Widget's key list: a new array
        2, // of 2 elements, ["type", "members"]
      ],
      "@key": [
        0, // "type"
        4, // Widget's "type": a repeat of value 0
        0, // "members"
        0, // "name"
        0, // "label"
        0, // "target"
      ],
      type: [
        0, // "string"
        0, // "structure"
      ],
      members: [3], // a new object
      "members{}": [2, 2], // its key list, ["name", "label"]
      "@member": [
        3, // name: a new object
        4, // label: a repeat of value 0 of @member, name's member
      ],
      "@member{}": [2, 1], // name's key list, ["target"]
    },
  ],
}
```

`target` values share the `@shapeId` stream with the shapes map keys, so a shape ID is stored once. The first member is a new object whose
target is `4`, a repeat of `"org.namespace#Name"`. The second member is identical to the first, so `@member` holds `4`.

### Trait values

Trait values are ordinary JSON, and their streams are named after their keys.

```json
{
  "smithy": "2.0",
  "shapes": {
    "org.namespace#Name": {
      "type": "string",
      "traits": { "smithy.api#length": { "min": 1, "max": 9 } }
    }
  }
}
```

```json5
{
  smithy: "2.0",
  shapes: [
    // strings
    {
      "@shapeId": ["org.namespace#Name"],
      "@key": ["type", "traits", "smithy.api#length", "min", "max"],
      type: ["string"],
    },
    // non-string scalars
    { min: [1], max: [9] },
    // tokens
    {
      "@shapes": [3],
      "@shapes{}": [2, 1],
      "@shapeId": [0],
      "@shape": [3],
      "@shape{}": [2, 2], // the shape's key list, ["type", "traits"]
      "@key": [
        0, // "type"
        0, // "traits"
        0, // "smithy.api#length"
        0, // "min"
        0, // "max"
      ],
      type: [0],
      traits: [3], // a new object
      "traits{}": [2, 1], // its key list, ["smithy.api#length"]
      "smithy.api#length": [3], // a new object
      "smithy.api#length{}": [2, 2], // its key list, ["min", "max"]
      min: [1], // a new non-string scalar, the first entry of the "min" scalars
      max: [1], // a new non-string scalar, the first entry of the "max" scalars
    },
  ],
}
```

Repeats are found within a stream, so `"min": 1` and `"max": 1` would each store the
scalar `1`.

### Strings

A stream's strings are stored in order of first appearance. An entry is either the string or `[n, suffix]`, meaning the first `n` UTF-16
code units of the previous string in that stream followed by `suffix`. The second form is used when it is shorter in JSON.

```json
{
  "smithy": "2.0",
  "shapes": {
    "org.namespace#Widget": { "type": "string" },
    "org.namespace#WidgetList": { "type": "string" }
  }
}
```

```json5
{
  smithy: "2.0",
  shapes: [
    // strings
    {
      "@shapeId": [
        "org.namespace#Widget",
        [20, "List"], // the 20 means take the 20-length prefix of the previous string, "org.namespace#Widget", then append "List"
      ],
      "@key": ["type"],
      type: ["string"],
    },
    // non-string scalars
    {},
    // tokens
    {
      "@shapes": [3],
      "@shapes{}": [2, 2],
      "@shapeId": [
        0, // "org.namespace#Widget"
        0, // "org.namespace#WidgetList"
      ],
      "@shape": [
        3, // Widget: a new object
        4, // WidgetList: a repeat of value 0 of @shape, Widget's shape
      ],
      "@shape{}": [2, 1],
      "@key": [0],
      type: [0],
    },
  ],
}
```

The strings are not sorted, because a stream numbers its values in order of first appearance and the tokens refer to those numbers.
Prefix coding still works well in `@shapeId`, since the shapes map in a Smithy JSON AST is usually sorted by shape ID, so shape IDs mostly
appear in sorted order. A target that first appears before its own shape is the exception.

Sorted strings were measured as a variant: each stream's strings were sorted and numbered before encoding, so that each string use became
a repeat token. Prefixes were shared more often, but the repeat numbers no longer followed the order of use. With documentation removed, the five AWS
models below came to 303 KB after gzip, against 262 KB in order of first appearance.

### Why streams per key

An earlier version of this encoding used tables of strings, non-string scalars, arrays, and objects sharing one index space. It was
smaller than JSON before gzip and larger after it, because indices spread over thousands of values compress poorly.

With one stream per key, a stream has few distinct values (`type` has about 15), so its tokens are small numbers that repeat.

### AWS model benchmarks (2026-12-01)

Both sides are measured on the same input: the AWS model without data that a client does not read at runtime (the traits
`smithy.api#documentation`, `smithy.api#examples`, and `smithy.rules#endpointTests`, and `smithy.rules#endpointRuleSet` where
`smithy.rules#endpointBdd` is present). The encoded form is also given as a percentage of the JSON.

| model    | minified JSON (raw / gzip) | encoded (raw / gzip)            |
| -------- | -------------------------- | ------------------------------- |
| sts      | 47 KB / 5 KB               | 20 KB (42.6%) / 6 KB (106.5%)   |
| lambda   | 385 KB / 33 KB             | 92 KB (23.9%) / 22 KB (68.4%)   |
| dynamodb | 203 KB / 18 KB             | 57 KB (27.8%) / 15 KB (83.1%)   |
| s3       | 364 KB / 33 KB             | 99 KB (27.2%) / 26 KB (77.9%)   |
| ec2      | 2468 KB / 200 KB           | 589 KB (23.9%) / 135 KB (67.5%) |

The 30 largest AWS models by the size of the model file in `codegen/sdk-codegen/aws-models`.

| #   | model                      | model file | minified JSON (raw / gzip) | encoded (raw / gzip)            |
| --- | -------------------------- | ---------- | -------------------------- | ------------------------------- |
| 1   | ec2                        | 8,622 KB   | 2,468 KB / 200 KB          | 589 KB (23.9%) / 135 KB (67.5%) |
| 2   | sagemaker                  | 5,038 KB   | 1,484 KB / 131 KB          | 328 KB (22.1%) / 82 KB (62.7%)  |
| 3   | quicksight                 | 4,277 KB   | 1,336 KB / 108 KB          | 285 KB (21.3%) / 71 KB (65.6%)  |
| 4   | s3                         | 3,872 KB   | 364 KB / 33 KB             | 99 KB (27.2%) / 26 KB (77.9%)   |
| 5   | connect                    | 3,516 KB   | 1,065 KB / 86 KB           | 229 KB (21.5%) / 55 KB (64.2%)  |
| 6   | glue                       | 2,697 KB   | 767 KB / 69 KB             | 175 KB (22.8%) / 45 KB (65.2%)  |
| 7   | securityhub                | 2,647 KB   | 666 KB / 57 KB             | 157 KB (23.5%) / 42 KB (73.9%)  |
| 8   | rds                        | 2,243 KB   | 398 KB / 32 KB             | 93 KB (23.4%) / 23 KB (73.1%)   |
| 9   | bedrock-agentcore-control  | 2,141 KB   | 739 KB / 58 KB             | 142 KB (19.2%) / 36 KB (61.9%)  |
| 10  | datazone                   | 2,030 KB   | 649 KB / 51 KB             | 126 KB (19.4%) / 32 KB (61.8%)  |
| 11  | medialive                  | 1,919 KB   | 646 KB / 53 KB             | 147 KB (22.7%) / 34 KB (64.6%)  |
| 12  | mediaconvert               | 1,919 KB   | 488 KB / 48 KB             | 133 KB (27.2%) / 32 KB (65.6%)  |
| 13  | iot                        | 1,797 KB   | 542 KB / 49 KB             | 125 KB (23.1%) / 32 KB (65.3%)  |
| 14  | dynamodb                   | 1,752 KB   | 203 KB / 18 KB             | 57 KB (27.9%) / 15 KB (83.1%)   |
| 15  | ecs                        | 1,742 KB   | 328 KB / 33 KB             | 95 KB (29.0%) / 25 KB (77.7%)   |
| 16  | cognito-identity-provider  | 1,720 KB   | 397 KB / 28 KB             | 69 KB (17.4%) / 18 KB (66.2%)   |
| 17  | ssm                        | 1,713 KB   | 445 KB / 42 KB             | 113 KB (25.5%) / 30 KB (71.6%)  |
| 18  | iam                        | 1,624 KB   | 303 KB / 23 KB             | 70 KB (23.0%) / 18 KB (75.7%)   |
| 19  | s3-control                 | 1,546 KB   | 249 KB / 23 KB             | 69 KB (27.9%) / 19 KB (80.6%)   |
| 20  | kinesis                    | 1,486 KB   | 157 KB / 13 KB             | 44 KB (28.1%) / 12 KB (88.0%)   |
| 21  | guardduty                  | 1,469 KB   | 442 KB / 40 KB             | 113 KB (25.6%) / 28 KB (69.9%)  |
| 22  | gamelift                   | 1,423 KB   | 319 KB / 27 KB             | 85 KB (26.8%) / 19 KB (70.7%)   |
| 23  | lightsail                  | 1,380 KB   | 367 KB / 28 KB             | 80 KB (21.9%) / 20 KB (71.3%)   |
| 24  | cloudfront                 | 1,365 KB   | 392 KB / 26 KB             | 75 KB (19.2%) / 18 KB (69.0%)   |
| 25  | iotsitewise                | 1,355 KB   | 413 KB / 31 KB             | 83 KB (20.0%) / 21 KB (68.6%)   |
| 26  | database-migration-service | 1,318 KB   | 300 KB / 22 KB             | 59 KB (19.5%) / 16 KB (75.8%)   |
| 27  | bedrock                    | 1,307 KB   | 418 KB / 36 KB             | 98 KB (23.4%) / 25 KB (68.9%)   |
| 28  | lex-models-v2              | 1,304 KB   | 369 KB / 28 KB             | 81 KB (22.1%) / 21 KB (72.9%)   |
| 29  | lambda                     | 1,300 KB   | 385 KB / 33 KB             | 92 KB (23.9%) / 22 KB (68.4%)   |
| 30  | mediaconnect               | 1,189 KB   | 414 KB / 33 KB             | 96 KB (23.1%) / 23 KB (68.9%)   |

Below about 75 KB of minified JSON, the encoding is a wash if using gzip which brings the file under 9kb, even though the compressed
form is less JSON. For size on disk, the compressed form continues to be smaller for every AWS model.

### Example files

The STS model, with the inert traits removed, but not minified:

- [example-smithy-json-ast.json](./example-smithy-json-ast.json): the official Smithy JSON AST format.
- [example-smithy-json-ast-compressed.json](./example-smithy-json-ast-compressed.json): its encoded form, with the tokens first
