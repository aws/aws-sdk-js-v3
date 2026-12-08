# @aws-sdk/lib-storage

[![NPM version](https://img.shields.io/npm/v/@aws-sdk/lib-storage/latest.svg)](https://www.npmjs.com/package/@aws-sdk/lib-storage)
[![NPM downloads](https://img.shields.io/npm/dm/@aws-sdk/lib-storage.svg)](https://www.npmjs.com/package/@aws-sdk/lib-storage)

### Creating the client from config

Pass `clientConfig` instead of `client` to let this package create the S3 client from its own copy of `@aws-sdk/client-s3`. This avoids version mismatches when the app and this package resolve different copies of the client, for example with a Lambda layer.

```js
import { Upload } from "@aws-sdk/lib-storage";

const upload = new Upload({
  clientConfig: { region: "us-west-2" },
  params: { Bucket, Key, Body },
});
await upload.done();
```

The client is destroyed after the upload has settled. Each `Upload` creates its own client, so to upload many objects, pass one shared `client` instead.

Use the `client-s3` subpath to import commands and exceptions from the same copy:

```js
import { S3Client, NoSuchKey } from "@aws-sdk/lib-storage/client-s3";
```

Tests that mock your own `S3Client` do not intercept a client created from `clientConfig`. Mock the class from the subpath instead.

### Upload

Upload allows for easy and efficient uploading of buffers, blobs, or streams, using a configurable amount of concurrency to perform multipart uploads where possible. This abstraction enables uploading large files or streams of unknown size due to the use of multipart uploads under the hood.

```js
import { Upload } from "@aws-sdk/lib-storage";
import { S3Client, S3 } from "@aws-sdk/client-s3";

try {
  const parallelUploads3 = new Upload({
    client: new S3({}) || new S3Client({}),
    params: { Bucket, Key, Body },

    // optional tags
    tags: [/*...*/],

    // additional optional fields show default values below:

    // (optional) concurrency configuration
    queueSize: 4,

    // (optional) size of each part, in bytes, at least 5MB
    partSize: 1024 * 1024 * 5,

    // (optional) when true, do not automatically call AbortMultipartUpload when
    // a multipart upload fails to complete. You should then manually handle
    // the leftover parts.
    leavePartsOnError: false,
  });

  parallelUploads3.on("httpUploadProgress", (progress) => {
    console.log(progress);
  });

  await parallelUploads3.done();
} catch (e) {
  console.log(e);
}
```
