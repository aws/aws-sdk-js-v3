# @aws-sdk/lib-storage

[![NPM version](https://img.shields.io/npm/v/@aws-sdk/lib-storage/latest.svg)](https://www.npmjs.com/package/@aws-sdk/lib-storage)
[![NPM downloads](https://img.shields.io/npm/dm/@aws-sdk/lib-storage.svg)](https://www.npmjs.com/package/@aws-sdk/lib-storage)

### Creating the client from config

Pass a config as `client` to let this package create the S3 client from its own copy of `@aws-sdk/client-s3`. This avoids version mismatches when the app and this package resolve different copies of the client, for example with a Lambda layer.

```js
import { Upload } from "@aws-sdk/lib-storage";

const upload = new Upload({
  client: { region: "us-west-2" },
  params: { Bucket, Key, Body },
});
await upload.done();
```

The client is destroyed after the upload has settled. Each `Upload` creates its own client, so to upload many objects, pass one shared `client` instead.

Everything exported by `@aws-sdk/client-s3` is also exported by `@aws-sdk/lib-storage/client-s3`, so you don't need a direct dependency on the client:

```js
import { S3Client, NoSuchKey } from "@aws-sdk/lib-storage/client-s3";
```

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

### Amazon S3 documentation

`Upload` is a wrapper over the Amazon S3 upload API operations, so the service limits and
permissions that apply to it are maintained in the _Amazon S3 User Guide_ rather than here.

- [Uploading objects](https://docs.aws.amazon.com/AmazonS3/latest/userguide/upload-objects.html)
  covers the single-request upload that `Upload` uses when the body fits in one part.
- [Uploading and copying objects using multipart upload in Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)
  covers the multipart flow that `partSize` and `queueSize` configure.
- [Amazon S3 multipart upload limits](https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html)
  lists the 5 MiB minimum part size and the 10,000 part maximum that `Upload` enforces.
- [Configuring a bucket lifecycle configuration to delete incomplete multipart uploads](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpu-abort-incomplete-mpu-lifecycle-config.html)
  is the recommended way to clean up the parts left behind when `leavePartsOnError` is `true`.
- [Identity and Access Management for Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-access-control.html)
  covers the permissions an upload requires.
