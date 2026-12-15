# @aws-sdk/dynamic-client

:warning:

> This package is experimental v0 software. Its APIs and behaviors are subject to change in minor
> versions. It is intended for evaluation and testing only. Do not use it for production workloads.

This package creates an untyped AWS SDK client class at runtime from a Smithy model JSON AST.

## Usage

`createDynamicClient` takes a parsed Smithy JSON AST and returns the exports a
generated client package would have: a bare client, an aggregated client, and
one command class per operation.

The command classes are emitted for consistency with the static generated client,
but since there's no concept of tree-shaking in this type of client, use the method
or string based operation dispatch modes.

```js
import { createDynamicClient } from "@aws-sdk/dynamic-client";

const model = await (await fetch("/models/dynamodb.json")).json();
```

The aggregated client has a method per operation, in camel case.

```js
const { S3 } = createDynamicClient(s3Model);

const s3 = new S3({ region: "us-west-2" });

const { Buckets } = await s3.listBuckets({ MaxBuckets: 5 });
```

`getClientClass()` returns the aggregated client class without knowing its
name, and `call` dispatches an operation by name.

```js
const Lambda = createDynamicClient(lambdaModel).getClientClass();

const lambda = new Lambda({ region: "us-west-2" });

// the next two lines are equivalent:
const { Functions } = await lambda.call("ListFunctions", { MaxItems: 1 });
const { Functions } = await lambda.listFunctions({ MaxItems: 1 });
```

### Deferred loading

Protocols and per-service customizations are imported on the first `send`.
To import them ahead of time, call `loadDependencies()`.

```js
const client = new DynamoDBClient({ region: "us-west-2" });
await client.loadDependencies();
```

### Options

One major point of difference, the dynamic client will have runtime typechecking
on by default due to being untyped. Runtime typecheck is not enabled by default
for standard statically generated AWS SDK clients.

```js
import { AwsSmithyRpcV2CborProtocol } from "@aws-sdk/core/protocols";

createDynamicClient(model, {
  // Candidate protocols, in preference order. Defaults to the AWS protocols.
  protocols: [AwsSmithyRpcV2CborProtocol],
  // Runtime typechecking. Defaults to { input: "throw", output: "warn" }.
  typecheck: { input: "throw", output: false },
});
```

A client instance also accepts a `protocol` constructor in its config to
override the selected protocol.

```js
const { CloudWatchClient } = createDynamicClient(cloudWatchModel);

const client = new CloudWatchClient({
  region: "us-west-2",
  protocol: AwsSmithyRpcV2CborProtocol,
});
```
