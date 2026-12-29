import { getE2eTestResources } from "@aws-sdk/aws-util-test/src";
import type { GetObjectCommandOutput } from "@aws-sdk/client-s3";
import { S3 } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Readable } from "node:stream";
import { afterAll, afterEach, beforeAll, describe, expect, test as it, vi } from "vitest";

import { S3TransferManager } from "./index";
import { internalEventHandler } from "./S3TransferManager";
import type { CannedFailurePolicy, DirectoryProgressSnapshot, S3TransferManagerConfig } from "./types";

describe(S3TransferManager.name, () => {
  const PATTERN = new Uint8Array([0x30, 0x31, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37]); // "01234567" as bytes

  function data(bytes: number): Uint8Array {
    const buf = new Uint8Array(bytes);
    if (bytes === 0) {
      return buf;
    }
    const seedLen = Math.min(PATTERN.length, bytes);
    buf.set(PATTERN.subarray(0, seedLen));
    let filled = seedLen;
    while (filled < bytes) {
      const copyLen = Math.min(filled, bytes - filled);
      buf.copyWithin(filled, 0, filled + copyLen);
      filled += copyLen;
    }
    return buf;
  }

  function check(buf: Uint8Array) {
    const expected = data(buf.length);
    expect(Buffer.from(buf).equals(Buffer.from(expected))).toBe(true);
  }

  // Byte i is i % 251. 5 MiB isn't a multiple of 251, so each part starts at a different value and a misplaced part changes the object.
  function distinctPartData(bytes: number): Uint8Array {
    const buf = new Uint8Array(bytes);
    for (let i = 0; i < bytes; i++) {
      buf[i] = i % 251;
    }
    return buf;
  }

  let client: S3;
  let tmPart: S3TransferManager;
  let tmRange: S3TransferManager;
  let Bucket: string;
  let region: string;

  // Fixture sizes in bytes
  const SIZE_5MB = 5 * 1024 * 1024;
  const SIZE_6MB = 6 * 1024 * 1024;
  const SIZE_11MB = 11 * 1024 * 1024;
  const SIZE_12MB = 12 * 1024 * 1024;
  const SIZE_19MB = 19 * 1024 * 1024;

  // Fixture keys — uploaded once in beforeAll, reused by all download tests
  const FIXTURES = {
    multipart_11mb: "fixture-multipart-11mb",
    multipart_19mb: "fixture-multipart-19mb",
    multipart_12mb_8mbParts: "fixture-multipart-12mb-8mbparts",
    single_6mb: "fixture-single-6mb",
    single_5mb: "fixture-single-5mb",
    empty: "fixture-empty",
  };

  beforeAll(async () => {
    const e2eEnv = await getE2eTestResources();
    Object.assign(process.env, e2eEnv);

    region = process?.env?.AWS_SMOKE_TEST_REGION as string;
    Bucket = process?.env?.AWS_SMOKE_TEST_BUCKET as string;

    client = new S3({
      region,
    });
    tmPart = new S3TransferManager({
      s3: client,
      multipartDownloadType: "PART",
    });
    tmRange = new S3TransferManager({
      s3: client,
      multipartDownloadType: "RANGE",
    });

    // Upload all fixtures in parallel
    await Promise.all([
      new Upload({ client, params: { Bucket, Key: FIXTURES.multipart_11mb, Body: data(SIZE_11MB) } }).done(),
      new Upload({ client, params: { Bucket, Key: FIXTURES.multipart_19mb, Body: data(SIZE_19MB) } }).done(),
      new Upload({
        client,
        partSize: 8 * 1024 * 1024,
        params: { Bucket, Key: FIXTURES.multipart_12mb_8mbParts, Body: data(SIZE_12MB) },
      }).done(),
      client.putObject({ Bucket, Key: FIXTURES.single_6mb, Body: data(SIZE_6MB) }),
      client.putObject({ Bucket, Key: FIXTURES.single_5mb, Body: data(SIZE_5MB) }),
      client.putObject({ Bucket, Key: FIXTURES.empty, Body: data(0) }),
    ]);
  }, 120_000);

  describe("multi part download", () => {
    const testCases: { mode: S3TransferManagerConfig["multipartDownloadType"]; key: string; size: number }[] = [
      { mode: "PART", key: FIXTURES.multipart_11mb, size: SIZE_11MB },
      { mode: "PART", key: FIXTURES.multipart_19mb, size: SIZE_19MB },
      { mode: "PART", key: FIXTURES.empty, size: 0 },
      { mode: "RANGE", key: FIXTURES.single_5mb, size: SIZE_5MB },
      { mode: "RANGE", key: FIXTURES.multipart_11mb, size: SIZE_11MB },
      { mode: "RANGE", key: FIXTURES.empty, size: 0 },
    ];

    for (const { mode, key: Key, size: totalBytes } of testCases) {
      it(`should download ${Key} (${totalBytes} bytes) with mode ${mode}`, async () => {
        const tm: S3TransferManager = mode === "PART" ? tmPart : tmRange;

        const expectBasicTransfer = (request: any, snapshot: any) => {
          expect(request.Bucket).toEqual(Bucket);
          expect(request.Key).toEqual(Key);
          expect(snapshot.totalBytes).toEqual(totalBytes);
        };

        let bytesTransferred = 0;
        let handleEventCalled = false;
        const download = await tm.download(
          { Bucket, Key },
          {
            eventListeners: {
              transferInitiated: [
                ({ request, snapshot }) => {
                  expectBasicTransfer(request, snapshot);
                  expect(snapshot.transferredBytes).toEqual(0);
                },
              ],
              bytesTransferred: [
                ({ request, snapshot }) => {
                  expectBasicTransfer(request, snapshot);
                  bytesTransferred = snapshot.transferredBytes;
                  expect(snapshot.transferredBytes).toEqual(bytesTransferred);
                },
              ],
              transferComplete: [
                ({ request, snapshot, response }) => {
                  expectBasicTransfer(request, snapshot);
                  expect(snapshot.transferredBytes).toEqual(totalBytes);
                  expect(response.ETag).toBeDefined();
                  expect((response as GetObjectCommandOutput).ContentLength).toEqual(totalBytes);
                },
                {
                  handleEvent: (event: any) => {
                    handleEventCalled = true;
                    expect(event.request.Bucket).toEqual(Bucket);
                    expect(event.response).toBeDefined();
                  },
                },
              ],
            },
          }
        );
        const downloaded = await download.Body?.transformToByteArray();
        check(downloaded!);

        expect(download.ContentLength).toEqual(totalBytes);
        expect(download.ContentRange).toEqual(`bytes 0-${totalBytes - 1}/${totalBytes}`);
        expect(bytesTransferred).toEqual(totalBytes);
        expect(handleEventCalled).toEqual(true);
      }, 60_000);
    }

    // a multipart download must report a single cumulative bytesTransferred stream,
    // not per-part sizes against the whole-object.
    it("should report only cumulative progress for a multipart download", async () => {
      const Key = FIXTURES.multipart_19mb;
      const totalBytes = SIZE_19MB;

      const observed: number[] = [];
      const download = await tmPart.download(
        { Bucket, Key },
        {
          eventListeners: {
            bytesTransferred: [
              ({ snapshot }) => {
                observed.push(snapshot.transferredBytes);
                // Every reading is against the whole-object total.
                expect(snapshot.totalBytes).toEqual(totalBytes);
                // No reading exceeds the total.
                expect(snapshot.transferredBytes).toBeLessThanOrEqual(totalBytes);
              },
            ],
          },
        }
      );

      // Consume the body so joinStreams reports progress through completion.
      const downloaded = await download.Body?.transformToByteArray();
      check(downloaded!);

      expect(observed.length).toBeGreaterThan(0);
      for (let i = 1; i < observed.length; i++) {
        expect(observed[i]).toBeGreaterThanOrEqual(observed[i - 1]);
      }
      // The final reading reaches the whole object size.
      expect(observed[observed.length - 1]).toEqual(totalBytes);
    }, 60_000);
  });

  describe("RANGE tests", () => {
    const testCases = [
      { key: FIXTURES.multipart_11mb, range: `bytes=0-${SIZE_5MB - 1}`, expectedBytes: SIZE_5MB },
      { key: FIXTURES.multipart_11mb, range: `bytes=0-${SIZE_11MB - 1}`, expectedBytes: SIZE_11MB },
      { key: FIXTURES.single_6mb, range: `bytes=0-${SIZE_5MB - 1}`, expectedBytes: SIZE_5MB },
      { key: FIXTURES.single_6mb, range: `bytes=0-${SIZE_6MB - 1}`, expectedBytes: SIZE_6MB },
    ];

    for (const { key: Key, range, expectedBytes } of testCases) {
      it(`should download ${Key} with range ${range}`, async () => {
        const rangeEnd = parseInt(range.split("-")[1]);

        const download = await tmRange.download({ Bucket, Key, Range: range });
        const downloaded = await download.Body?.transformToByteArray();
        check(downloaded!);

        expect(download.ContentLength).toEqual(expectedBytes);
        expect(download.ContentRange).toEqual(`bytes 0-${rangeEnd}/${rangeEnd + 1}`);
      }, 60_000);
    }
  });

  describe("error handling", () => {
    const modes = ["PART", "RANGE"] as S3TransferManagerConfig["multipartDownloadType"][];

    for (const mode of modes) {
      it(`should fail when ETag changes during a ${mode} download`, async () => {
        const objectSize = SIZE_11MB;
        const Body = data(objectSize);
        const Key = `${mode}-etag-test`;

        if (mode === "PART") {
          await new Upload({
            client,
            params: { Bucket, Key, Body },
          }).done();
        } else {
          await client.putObject({ Bucket, Key, Body });
        }

        let transferFailed = false;
        const tm: S3TransferManager = mode === "PART" ? tmPart : tmRange;

        try {
          internalEventHandler.afterInitialGetObject = async () => {
            try {
              const replacement = data(objectSize - 8);
              if (mode === "PART") {
                await new Upload({
                  client,
                  params: { Bucket, Key, Body: replacement },
                }).done();
              } else {
                await client.putObject({ Bucket, Key, Body: replacement });
              }
            } catch (err) {
              // ignore errors
            }
            internalEventHandler.afterInitialGetObject = async () => {};
          };

          const downloadResponse = await tm.download(
            { Bucket, Key },
            {
              eventListeners: {
                transferInitiated: [],
                bytesTransferred: [],
                transferFailed: [
                  () => {
                    transferFailed = true;
                  },
                ],
              },
            }
          );
          await downloadResponse.Body?.transformToByteArray();
          expect.fail("Download should have failed due to ETag mismatch");
        } catch (error) {
          expect(transferFailed).toBe(true);
          expect(error.name).toEqual("PreconditionFailed");
        } finally {
          internalEventHandler.afterInitialGetObject = async () => {};
        }
      }, 60_000);
    }
  });

  describe("download with abortController ", () => {
    it(`should cancel PART download on abort()`, async () => {
      const Key = FIXTURES.multipart_11mb;
      const controller = new AbortController();
      try {
        await tmPart.download(
          { Bucket, Key },
          {
            abortSignal: controller.signal,
            eventListeners: {
              transferInitiated: [
                () => {
                  controller.abort();
                },
              ],
            },
          }
        );
        expect.fail("Download should have been aborted");
      } catch (error) {
        expect(error.name).toEqual("AbortError");
      }
    }, 60_000);
  });

  describe("Required compliance download single object tests", () => {
    it("multipart object: multipartDownloadType = PART, range = full, partNumber = null", async () => {
      const download = await tmPart.download({
        Bucket,
        Key: FIXTURES.multipart_12mb_8mbParts,
        Range: `bytes=0-${SIZE_12MB}`,
      });
      const downloaded = await download.Body?.transformToByteArray();
      check(downloaded!);
      expect(downloaded!.length).toEqual(SIZE_12MB);
    }, 60_000);

    it("multipart object: multipartDownloadType = RANGE, range = full, partNumber = null", async () => {
      const download = await tmRange.download({
        Bucket,
        Key: FIXTURES.multipart_12mb_8mbParts,
        Range: `bytes=0-${SIZE_12MB}`,
      });
      const downloaded = await download.Body?.transformToByteArray();
      check(downloaded!);
      expect(downloaded!.length).toEqual(SIZE_12MB);
    }, 60_000);

    it("single object: multipartDownloadType = PART, range = null, partNumber = null", async () => {
      const download = await tmPart.download({ Bucket, Key: FIXTURES.single_6mb });
      const downloaded = await download.Body?.transformToByteArray();
      check(downloaded!);
      expect(downloaded!.length).toEqual(SIZE_6MB);
    }, 60_000);

    it("single object: multipartDownloadType = RANGE, range = null, partNumber = null", async () => {
      const download = await tmRange.download({ Bucket, Key: FIXTURES.single_6mb });
      const downloaded = await download.Body?.transformToByteArray();
      check(downloaded!);
      expect(downloaded!.length).toEqual(SIZE_6MB);
    }, 60_000);
  });

  describe("upload tests", () => {
    let uploadTm: S3TransferManager;

    afterEach(() => {
      // Create a fresh instance for each test to prevent listener leakage
      // when tests timeout and cleanup code doesn't execute.
      uploadTm = new S3TransferManager({
        s3: client,
        multipartDownloadType: "PART",
      });
    });

    it("should upload object below multipart threshold using single PutObject", async () => {
      uploadTm = new S3TransferManager({ s3: client, multipartDownloadType: "PART" });
      const Body = data(SIZE_6MB); // 6MB - below 16MB threshold
      const Key = `upload-single-${Date.now()}`;

      let transferInitiated = false;
      let bytesTransferred = 0;
      let transferComplete = false;

      const response = await uploadTm.upload(
        { Bucket, Key, Body, ChecksumAlgorithm: "CRC32" },
        {
          eventListeners: {
            transferInitiated: [
              ({ request, snapshot }) => {
                transferInitiated = true;
                expect(request.Bucket).toEqual(Bucket);
                expect(request.Key).toEqual(Key);
                expect(snapshot.transferredBytes).toEqual(0);
                expect(snapshot.totalBytes).toEqual(Body.length);
              },
            ],
            bytesTransferred: [
              ({ snapshot }) => {
                bytesTransferred = snapshot.transferredBytes;
              },
            ],
            transferComplete: [
              ({ snapshot, response }) => {
                transferComplete = true;
                expect(snapshot.transferredBytes).toEqual(Body.length);
                expect(response.ETag).toBeDefined();
              },
            ],
          },
        }
      );

      expect(transferInitiated).toBe(true);
      expect(bytesTransferred).toEqual(Body.length);
      expect(transferComplete).toBe(true);
      expect(response.ETag).toBeDefined();

      // Verify upload
      const download = await client.getObject({ Bucket, Key });
      const downloadedData = await download.Body?.transformToByteArray();
      expect(downloadedData?.length).toEqual(Body.length);

      await client.deleteObject({ Bucket, Key });
    }, 60_000);

    it("should upload object above multipart threshold using multipart upload", async () => {
      uploadTm = new S3TransferManager({ s3: client, multipartDownloadType: "PART" });
      const Body = data(16 * 1024 * 1024); // 16MB - above threshold, 3 parts at 5MB min
      const Key = `upload-multipart-${Date.now()}`;

      let transferInitiated = false;
      let bytesTransferredEvents = 0;
      let transferComplete = false;

      const response = await uploadTm.upload(
        { Bucket, Key, Body, ChecksumAlgorithm: "CRC32" },
        {
          eventListeners: {
            transferInitiated: [
              ({ request, snapshot }) => {
                transferInitiated = true;
                expect(request.Bucket).toEqual(Bucket);
                expect(request.Key).toEqual(Key);
                expect(snapshot.transferredBytes).toEqual(0);
                expect(snapshot.totalBytes).toEqual(Body.length);
              },
            ],
            bytesTransferred: [
              ({ snapshot }) => {
                bytesTransferredEvents++;
                expect(snapshot.transferredBytes).toBeGreaterThan(0);
                expect(snapshot.transferredBytes).toBeLessThanOrEqual(Body.length);
              },
            ],
            transferComplete: [
              ({ snapshot, response }) => {
                transferComplete = true;
                expect(snapshot.transferredBytes).toEqual(Body.length);
                expect(response.ETag).toBeDefined();
              },
            ],
          },
        }
      );

      expect(transferInitiated).toBe(true);
      expect(bytesTransferredEvents).toBeGreaterThan(0);
      expect(transferComplete).toBe(true);
      expect(response.ETag).toBeDefined();

      const download = await client.getObject({ Bucket, Key });
      const downloadedData = await download.Body?.transformToByteArray();
      expect(downloadedData?.length).toEqual(Body.length);

      await client.deleteObject({ Bucket, Key });
    }, 60_000);

    it("should upload multipart with uneven last part", async () => {
      const Body = data(10 * 1024 * 1024); // 10MB - 2 parts with uneven last part
      const Key = `upload-uneven-${Date.now()}`;
      const customPartSize = 8 * 1024 * 1024; // 8MB parts
      const expectedPartCount = 2;

      const tmCustom = new S3TransferManager({
        s3: client,
        targetPartSizeBytes: customPartSize,
        multipartUploadThresholdBytes: 8 * 1024 * 1024,
      });

      let partCount = 0;
      const response = await tmCustom.upload(
        { Bucket, Key, Body, ChecksumAlgorithm: "CRC32" },
        {
          eventListeners: {
            bytesTransferred: [
              () => {
                partCount++;
              },
            ],
          },
        }
      );

      expect(response.ETag).toBeDefined();
      expect(partCount).toEqual(expectedPartCount);

      const download = await client.getObject({ Bucket, Key });
      const downloadedData = await download.Body?.transformToByteArray();
      expect(downloadedData?.length).toEqual(Body.length);

      await client.deleteObject({ Bucket, Key });
    }, 60_000);

    it("should upload single object with full object checksum", async () => {
      uploadTm = new S3TransferManager({ s3: client, multipartDownloadType: "PART" });
      const Body = data(SIZE_6MB); // 6MB
      const Key = `upload-checksum-calc-${Date.now()}`;

      const response = await uploadTm.upload({ Bucket, Key, Body, ChecksumAlgorithm: "CRC32" });

      expect(response.ETag).toBeDefined();
      expect(response.ChecksumCRC32).toBeDefined();
      expect(response.ChecksumType).toBe("FULL_OBJECT");

      const download = await client.getObject({ Bucket, Key });
      const downloadedData = await download.Body?.transformToByteArray();
      expect(downloadedData?.length).toEqual(Body.length);

      await client.deleteObject({ Bucket, Key });
    }, 60_000);

    it("should abort multipart upload on error", async () => {
      uploadTm = new S3TransferManager({ s3: client, multipartDownloadType: "PART" });
      const Body = data(16 * 1024 * 1024); // 16MB
      const Key = `upload-abort-${Date.now()}`;
      const controller = new AbortController();

      let transferFailed = false;

      try {
        await uploadTm.upload(
          { Bucket, Key, Body, ChecksumAlgorithm: "CRC32" },
          {
            abortSignal: controller.signal,
            eventListeners: {
              transferInitiated: [
                () => {
                  controller.abort();
                },
              ],
              transferFailed: [
                () => {
                  transferFailed = true;
                },
              ],
            },
          }
        );
        expect.fail("Upload should have been aborted");
      } catch (error) {
        expect(error.name).toEqual("AbortError");
        expect(transferFailed).toBe(true);
      }
    }, 60_000);

    it("should upload empty file", async () => {
      uploadTm = new S3TransferManager({ s3: client, multipartDownloadType: "PART" });
      const Body = new Uint8Array(0);
      const Key = `upload-empty-${Date.now()}`;

      const response = await uploadTm.upload({ Bucket, Key, Body });

      expect(response.ETag).toBeDefined();

      const download = await client.getObject({ Bucket, Key });
      const downloadedData = await download.Body?.transformToByteArray();
      expect(downloadedData?.length).toEqual(0);

      await client.deleteObject({ Bucket, Key });
    }, 60_000);

    it("should upload a stream body with worker threads", async () => {
      const MiB = 1024 * 1024;
      // Not data(): it repeats every 8 bytes, so every part would be identical and a swapped part would go unnoticed.
      const Body = distinctPartData(21 * MiB);
      const Key = `upload-stream-workers-${Date.now()}`;
      // Uneven chunks, so parts don't line up with chunk boundaries.
      const chunks = function* () {
        for (
          let offset = 0, size = 64 * 1024;
          offset < Body.length;
          offset += size, size = 64 * 1024 + (offset % 7919)
        ) {
          yield Body.subarray(offset, offset + size);
        }
      };
      const streamClient = new S3({ region });
      const tmStream = new S3TransferManager({
        s3: streamClient,
        workerThreadCount: 5,
        maxConcurrentUploads: 5,
        targetPartSizeBytes: 5 * MiB,
        multipartUploadThresholdBytes: 5 * MiB,
      });
      const threadedUploadInPartsFromStream = vi.spyOn(tmStream as any, "threadedUploadInPartsFromStream");

      try {
        const response = await tmStream.upload({
          Bucket,
          Key,
          Body: Readable.from(chunks()),
          ContentLength: Body.length,
        });

        expect(threadedUploadInPartsFromStream).toHaveBeenCalledTimes(1);
        expect(response.ETag).toMatch(/-5"$/);
        expect(response.ChecksumType).toBe("COMPOSITE");

        const download = await client.getObject({ Bucket, Key });
        const downloadedData = await download.Body!.transformToByteArray();
        expect(Buffer.from(downloadedData).equals(Buffer.from(Body))).toBe(true);
      } finally {
        streamClient.destroy();
        await client.deleteObject({ Bucket, Key });
      }
    }, 120_000);

    it("should upload multipart with composite checksum", async () => {
      const Body = data(SIZE_11MB); // 11MB
      const Key = `upload-checksum-${Date.now()}`;

      const clientWithChecksumCalc = new S3({
        region,
        requestChecksumCalculation: "WHEN_SUPPORTED",
      });

      const tmCustom = new S3TransferManager({
        s3: clientWithChecksumCalc,
        targetPartSizeBytes: 5 * 1024 * 1024,
        multipartUploadThresholdBytes: 5 * 1024 * 1024,
      });

      const response = await tmCustom.upload({
        Bucket,
        Key,
        Body,
        ChecksumAlgorithm: "CRC32",
      });

      expect(response.ETag).toBeDefined();
      expect(response.ChecksumCRC32).toBeDefined();
      expect(response.ChecksumType).toBe("COMPOSITE");

      const download = await client.getObject({ Bucket, Key });
      const downloadedData = await download.Body?.transformToByteArray();
      expect(downloadedData?.length).toEqual(Body.length);

      await client.deleteObject({ Bucket, Key });
    }, 60_000);
  });

  describe("uploadDirectory tests", () => {
    const prefix = `upload-dir-e2e-${Date.now()}`;

    async function cleanupS3Objects(s3Prefix: string) {
      const listed = await client.listObjectsV2({ Bucket, Prefix: s3Prefix });
      if (listed.Contents?.length) {
        await Promise.all(listed.Contents.map((obj) => client.deleteObject({ Bucket, Key: obj.Key! })));
      }
    }

    it("should upload directory recursively", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-uploaddir-"));
      await writeFile(join(tmpDir, "photo1.jpg"), data(2048576));
      await mkdir(join(tmpDir, "2023", "jan"), { recursive: true });
      await writeFile(join(tmpDir, "2023", "jan", "photo2.jpg"), data(1048576));
      await writeFile(join(tmpDir, "readme.txt"), data(1024));

      const s3Prefix = `${prefix}/recursive`;
      const tm = new S3TransferManager({ s3: client });

      try {
        const result = await tm.uploadDirectory({
          bucket: Bucket,
          source: tmpDir,
          recursive: true,
          s3Prefix,
        });

        expect(result.objectsUploaded).toBe(3);
        expect(result.objectsFailed).toBe(0);
      } finally {
        await rm(tmpDir, { recursive: true });
        await cleanupS3Objects(s3Prefix);
      }
    });

    it("should upload directory with s3Prefix", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-uploaddir-"));
      await writeFile(join(tmpDir, "file1.txt"), data(1024));
      await mkdir(join(tmpDir, "sub"));
      await writeFile(join(tmpDir, "sub", "file2.txt"), data(1024));

      const s3Prefix = `${prefix}/backup`;
      const tm = new S3TransferManager({ s3: client });

      try {
        const result = await tm.uploadDirectory({
          bucket: Bucket,
          source: tmpDir,
          recursive: true,
          s3Prefix,
        });

        expect(result.objectsUploaded).toBe(2);
      } finally {
        await rm(tmpDir, { recursive: true });
        await cleanupS3Objects(s3Prefix);
      }
    });

    it("should upload only root-level files when non-recursive", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-uploaddir-"));
      await writeFile(join(tmpDir, "file1.txt"), data(1048576));
      await mkdir(join(tmpDir, "subdir"));
      await writeFile(join(tmpDir, "subdir", "file2.txt"), data(2048576));

      const s3Prefix = `${prefix}/nonrecursive`;
      const tm = new S3TransferManager({ s3: client });

      try {
        const result = await tm.uploadDirectory({
          bucket: Bucket,
          source: tmpDir,
          recursive: false,
          s3Prefix,
        });

        expect(result.objectsUploaded).toBe(1);
        expect(result.objectsFailed).toBe(0);
      } finally {
        await rm(tmpDir, { recursive: true });
        await cleanupS3Objects(s3Prefix);
      }
    });

    it("should apply filter to only upload the files that match.", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-uploaddir-"));
      await writeFile(join(tmpDir, "image.jpg"), data(2048576));
      await writeFile(join(tmpDir, "document.txt"), data(2048576));

      const s3Prefix = `${prefix}/filtered`;
      const tm = new S3TransferManager({ s3: client });

      try {
        const result = await tm.uploadDirectory({
          bucket: Bucket,
          source: tmpDir,
          recursive: true,
          s3Prefix,
          filter: (filePath) => filePath.endsWith(".jpg"),
        });

        expect(result.objectsUploaded).toBe(1);
        expect(result.objectsFailed).toBe(0);
      } finally {
        await rm(tmpDir, { recursive: true });
        await cleanupS3Objects(s3Prefix);
      }
    });

    it("test upload directory - failure handling with continue policy", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-uploaddir-"));
      await writeFile(join(tmpDir, "good.txt"), data(1024));
      await writeFile(join(tmpDir, "bad.txt"), data(1024));

      const s3Prefix = `${prefix}/continue-policy`;
      const tm = new S3TransferManager({ s3: client });

      try {
        const result = await tm.uploadDirectory({
          bucket: Bucket,
          source: tmpDir,
          recursive: true,
          s3Prefix,
          failurePolicy: "continue" as CannedFailurePolicy,
          uploadObjectRequestModifier: (req) => {
            if (req.Key?.endsWith("bad.txt")) {
              return { ...req, Bucket: "nonexistent-bucket-xyz-12345" };
            }
            return req;
          },
        });

        expect(result.objectsUploaded).toBe(1);
        expect(result.objectsFailed).toBe(1);
      } finally {
        await rm(tmpDir, { recursive: true });
        await cleanupS3Objects(s3Prefix);
      }
    });

    it("should terminate on first failure with default policy", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-uploaddir-"));
      await writeFile(join(tmpDir, "file1.txt"), data(1024));
      await writeFile(join(tmpDir, "file2.txt"), data(1024));

      const s3Prefix = `${prefix}/terminate-policy`;
      const tm = new S3TransferManager({ s3: client });

      try {
        await expect(
          tm.uploadDirectory({
            bucket: "nonexistent-bucket-xyz-12345",
            source: tmpDir,
            recursive: true,
            s3Prefix,
          })
        ).rejects.toThrow();
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should handle empty directory", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-uploaddir-"));

      const tm = new S3TransferManager({ s3: client });

      try {
        const result = await tm.uploadDirectory({
          bucket: Bucket,
          source: tmpDir,
          recursive: true,
        });

        expect(result.objectsUploaded).toBe(0);
        expect(result.objectsFailed).toBe(0);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    });

    it("should report directory upload transfer progress via event listeners", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-uploaddir-"));
      await writeFile(join(tmpDir, "file1.txt"), data(1024));
      await writeFile(join(tmpDir, "file2.txt"), data(2048));
      await mkdir(join(tmpDir, "sub"));
      await writeFile(join(tmpDir, "sub", "file3.txt"), data(4096));

      const s3Prefix = `${prefix}/progress`;
      const tm = new S3TransferManager({ s3: client });

      let initiated = false;
      let completed = false;
      const progressSnapshots: DirectoryProgressSnapshot[] = [];

      try {
        const result = await tm.uploadDirectory(
          {
            bucket: Bucket,
            source: tmpDir,
            recursive: true,
            s3Prefix,
          },
          {
            eventListeners: {
              transferInitiated: [
                (event) => {
                  const snapshot = event.snapshot as DirectoryProgressSnapshot;
                  if ("transferredFiles" in event.snapshot) {
                    initiated = true;
                    expect(snapshot.transferredBytes).toBe(0);
                    expect(snapshot.transferredFiles).toBe(0);
                    expect(snapshot.totalFiles).toBeUndefined();
                  }
                },
              ],
              bytesTransferred: [
                (event) => {
                  if ("transferredFiles" in event.snapshot) {
                    progressSnapshots.push({ ...(event.snapshot as DirectoryProgressSnapshot) });
                  }
                },
              ],
              transferComplete: [
                (event) => {
                  if ("transferredFiles" in event.snapshot) {
                    completed = true;
                    const snapshot = event.snapshot as DirectoryProgressSnapshot;
                    expect(snapshot.transferredFiles).toBe(3);
                    expect(snapshot.totalFiles).toBe(3);
                    expect(snapshot.transferredBytes).toBe(1024 + 2048 + 4096);
                  }
                },
              ],
            },
          }
        );

        expect(initiated).toBe(true);
        expect(completed).toBe(true);
        expect(progressSnapshots.length).toBe(3);
      } finally {
        await rm(tmpDir, { recursive: true });
        await cleanupS3Objects(s3Prefix);
      }
    }, 60_000);

    it("should emit only directory-level progress events (no per-file events)", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-uploaddir-"));
      await writeFile(join(tmpDir, "file1.txt"), data(1024));
      await writeFile(join(tmpDir, "file2.txt"), data(2048));
      await writeFile(join(tmpDir, "file3.txt"), data(4096));

      const s3Prefix = `${prefix}/dir-only`;
      const tm = new S3TransferManager({ s3: client });

      let initiated = 0;
      let byteEvents = 0;
      let completed = 0;
      try {
        await tm.uploadDirectory(
          {
            bucket: Bucket,
            source: tmpDir,
            s3Prefix,
          },
          {
            eventListeners: {
              transferInitiated: [() => initiated++],
              bytesTransferred: [() => byteEvents++],
              transferComplete: [() => completed++],
            },
          }
        );

        // Exactly the directory-level events: 1 initiated, 3 byte updates (one per file), 1 complete.
        expect(initiated).toBe(1);
        expect(byteEvents).toBe(3);
        expect(completed).toBe(1);
      } finally {
        await rm(tmpDir, { recursive: true });
        await cleanupS3Objects(s3Prefix);
      }
    }, 60_000);

    it("should report transferFailed event on terminate policy", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-uploaddir-"));
      await writeFile(join(tmpDir, "file1.txt"), data(1024));

      const s3Prefix = `${prefix}/progress-fail`;
      const tm = new S3TransferManager({ s3: client });

      let failedEvent = false;

      try {
        await tm.uploadDirectory(
          {
            bucket: "nonexistent-bucket-xyz-12345",
            source: tmpDir,
            recursive: true,
            s3Prefix,
          },
          {
            eventListeners: {
              transferFailed: [
                (event) => {
                  if ("transferredFiles" in event.snapshot) {
                    failedEvent = true;
                    const snapshot = event.snapshot as DirectoryProgressSnapshot;
                    expect(snapshot.transferredFiles).toBe(0);
                    expect(snapshot.totalFiles).toBe(1);
                  }
                },
              ],
            },
          }
        );
        expect.fail("Should have thrown");
      } catch (error) {
        expect(failedEvent).toBe(true);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    }, 60_000);

    it("should throw when source directory does not exist", async () => {
      const tm = new S3TransferManager({ s3: client });

      await expect(
        tm.uploadDirectory({
          bucket: Bucket,
          source: "/nonexistent/path/e2e-test",
          recursive: true,
        })
      ).rejects.toThrow("Cannot access directory at");
    });

    it("should use multipart upload for large files in directory", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-uploaddir-"));
      await writeFile(join(tmpDir, "large-video.mp4"), data(SIZE_6MB));
      await writeFile(join(tmpDir, "metadata.txt"), data(2048));

      const s3Prefix = `${prefix}/multipart`;
      const tm = new S3TransferManager({ s3: client });

      try {
        const result = await tm.uploadDirectory({
          bucket: Bucket,
          source: tmpDir,
          recursive: false,
          s3Prefix,
        });

        expect(result.objectsUploaded).toBe(2);
        expect(result.objectsFailed).toBe(0);
      } finally {
        await rm(tmpDir, { recursive: true });
        await cleanupS3Objects(s3Prefix);
      }
    });
  });

  describe("downloadToFile", () => {
    it("should download a multipart object to file with correct content and no leftover temp files", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-downloadToFile-"));

      try {
        const destination = join(tmpDir, "downloaded-multipart.bin");
        const expectedData = data(SIZE_11MB);

        const response = await tmPart.downloadToFile({
          Bucket,
          Key: FIXTURES.multipart_11mb,
          destination,
        });

        // Verify response metadata
        expect(response.bytesWritten).toBe(SIZE_11MB);

        // Verify file content matches the original
        const fileContent = await readFile(destination);
        expect(fileContent.length).toBe(SIZE_11MB);
        expect(Buffer.from(fileContent).equals(Buffer.from(expectedData))).toBe(true);

        // Verify no temp files remain
        const files = await readdir(tmpDir);
        expect(files.filter((f) => f.includes(".s3tmp."))).toHaveLength(0);
        expect(files).toEqual(["downloaded-multipart.bin"]);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    }, 60_000);

    it("should download a multipart object to file using RANGE mode", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-downloadToFile-"));

      try {
        const destination = join(tmpDir, "downloaded-range.bin");
        const expectedData = data(SIZE_11MB);

        const response = await tmRange.downloadToFile({
          Bucket,
          Key: FIXTURES.multipart_11mb,
          destination,
        });

        expect(response.bytesWritten).toBe(SIZE_11MB);

        const fileContent = await readFile(destination);
        expect(fileContent.length).toBe(SIZE_11MB);
        expect(Buffer.from(fileContent).equals(Buffer.from(expectedData))).toBe(true);

        // Verify no temp files remain
        const files = await readdir(tmpDir);
        expect(files.filter((f) => f.includes(".s3tmp."))).toHaveLength(0);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    }, 60_000);

    it("should download a single-part object to file", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-downloadToFile-"));

      try {
        const destination = join(tmpDir, "downloaded-single.bin");
        const expectedData = data(SIZE_6MB);

        const response = await tmPart.downloadToFile({
          Bucket,
          Key: FIXTURES.single_6mb,
          destination,
        });

        expect(response.bytesWritten).toBe(SIZE_6MB);

        const fileContent = await readFile(destination);
        expect(fileContent.length).toBe(SIZE_6MB);
        expect(Buffer.from(fileContent).equals(Buffer.from(expectedData))).toBe(true);

        const files = await readdir(tmpDir);
        expect(files.filter((f) => f.includes(".s3tmp."))).toHaveLength(0);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    }, 60_000);

    it("should clean up temp file on abort and leave no destination file", async () => {
      const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-downloadToFile-"));

      try {
        const destination = join(tmpDir, "aborted.bin");
        const controller = new AbortController();

        await expect(
          tmPart.downloadToFile(
            {
              Bucket,
              Key: FIXTURES.multipart_11mb,
              destination,
            },
            {
              abortSignal: controller.signal,
              eventListeners: {
                transferInitiated: [
                  () => {
                    controller.abort();
                  },
                ],
              },
            }
          )
        ).rejects.toThrow(/abort/i);

        // Verify no temp files and no destination file remain
        const files = await readdir(tmpDir);
        expect(files.filter((f) => f.includes(".s3tmp."))).toHaveLength(0);
        expect(files).toHaveLength(0);
      } finally {
        await rm(tmpDir, { recursive: true });
      }
    }, 60_000);
  });

  describe("downloadToFile with O_DIRECT", () => {
    const MiB = 1024 * 1024;
    let tmpDir: string;

    beforeAll(async () => {
      tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-odirect-"));
    });

    afterAll(async () => {
      await rm(tmpDir, { recursive: true, force: true });
    });

    // Uploads `body`, downloads it in RANGE mode with useODirect true, and returns the file and the worker logs.
    const downloadWithODirect = async (body: Uint8Array, options: { existing?: Buffer } = {}) => {
      const Key = `odirect-${body.length}-${Date.now()}`;
      const destination = join(tmpDir, Key);
      const logs: string[] = [];
      const logger = {
        trace: () => {},
        debug: (message: string) => logs.push(message),
        info: () => {},
        warn: (message: string) => logs.push(message),
        error: () => {},
      };
      // A separate client, so the worker handler isn't installed on the shared one.
      const downloadClient = new S3({ region });
      const tm = new S3TransferManager({
        s3: downloadClient,
        multipartDownloadType: "RANGE",
        useODirect: true,
        workerThreadCount: 5,
        logger,
      });

      await client.putObject({ Bucket, Key, Body: body });
      try {
        if (options.existing) {
          await writeFile(destination, options.existing);
        }
        const response = await tm.downloadToFile({ Bucket, Key, destination });
        return { response, file: await readFile(destination), logs, files: await readdir(tmpDir) };
      } finally {
        downloadClient.destroy();
        await client.deleteObject({ Bucket, Key });
        await rm(destination, { force: true });
      }
    };

    const expectSameBytes = (file: Buffer, body: Uint8Array) => {
      expect(file.length).toBe(body.length);
      // On a mismatch, the failure shows the first byte that differs.
      expect(file.findIndex((byte, i) => byte !== body[i])).toBe(-1);
    };

    // /dev/shm is tmpfs on Linux, which rejects O_DIRECT.
    it.skipIf(!existsSync("/dev/shm"))(
      "probes each filesystem separately, so a tmpfs download doesn't turn O_DIRECT off for the disk",
      async () => {
        const body = distinctPartData(80 * MiB + 5000);
        const Key = `odirect-filesystems-${Date.now()}`;
        const shmDir = await mkdtemp(join("/dev/shm", "tm-e2e-odirect-"));
        const logs: string[] = [];
        const logger = {
          trace: () => {},
          debug: (message: string) => logs.push(message),
          info: () => {},
          warn: (message: string) => logs.push(message),
          error: () => {},
        };
        const downloadClient = new S3({ region });
        // Two workers and 11 ranges, so both workers write to tmpfs before the disk.
        const tm = new S3TransferManager({
          s3: downloadClient,
          multipartDownloadType: "RANGE",
          useODirect: true,
          workerThreadCount: 2,
          logger,
        });

        await client.putObject({ Bucket, Key, Body: body });
        try {
          const shmDestination = join(shmDir, "object.bin");
          await tm.downloadToFile({ Bucket, Key, destination: shmDestination });
          const diskDestination = join(tmpDir, Key);
          await tm.downloadToFile({ Bucket, Key, destination: diskDestination });

          expectSameBytes(await readFile(shmDestination), body);
          expectSameBytes(await readFile(diskDestination), body);
          expect(
            logs.some((message) => message.includes(`O_DIRECT is not usable on the filesystem at "${shmDir}"`))
          ).toBe(true);
          expect(
            logs.some((message) => message.includes(`O_DIRECT probe succeeded for filesystem at "${tmpDir}"`))
          ).toBe(true);
        } finally {
          downloadClient.destroy();
          await client.deleteObject({ Bucket, Key });
          await rm(shmDir, { recursive: true, force: true });
          await rm(join(tmpDir, Key), { force: true });
        }
      },
      120_000
    );

    it("writes every part at its offset when the last part ends with a partial block", async () => {
      // 5 full 8 MiB ranges written with O_DIRECT, then a 5000-byte range: 4096 bytes with O_DIRECT and 904 buffered.
      const body = distinctPartData(40 * MiB + 5000);

      const { response, file, logs, files } = await downloadWithODirect(body);

      expect(response.bytesWritten).toBe(body.length);
      expectSameBytes(file, body);
      // The workers received the flag and tried O_DIRECT. Whether the filesystem accepts it depends on the host.
      expect(logs.some((message) => /O_DIRECT (probe succeeded|is not usable)/.test(message))).toBe(true);
      expect(files.filter((name) => name.includes(".s3tmp."))).toHaveLength(0);
    }, 120_000);

    it("writes an object that fits in the first range", async () => {
      const body = distinctPartData(3 * MiB + 7);

      const { file } = await downloadWithODirect(body);

      expectSameBytes(file, body);
    }, 60_000);

    it("replaces a larger existing file with exactly the object's bytes", async () => {
      const body = distinctPartData(16 * MiB + 100);

      const { file } = await downloadWithODirect(body, { existing: Buffer.alloc(2 * body.length, 0x78) });

      expectSameBytes(file, body);
    }, 120_000);
  });

  describe("per-part checksum validation on download", () => {
    const WORKER_SUPPORTED_ALGORITHMS = ["CRC32C", "CRC32", "SHA256", "SHA1"] as const;

    const PART_SIZE = 5 * 1024 * 1024; // 11 MB => 3 parts at the min part size

    let uploadClient: S3;
    let uploadTm: S3TransferManager;
    let downloadClient: S3;
    let downloadTm: S3TransferManager;

    beforeAll(() => {
      uploadClient = new S3({ region, requestChecksumCalculation: "WHEN_SUPPORTED" });
      uploadTm = new S3TransferManager({
        s3: uploadClient,
        targetPartSizeBytes: PART_SIZE,
        multipartUploadThresholdBytes: PART_SIZE,
        workerThreadCount: 4,
      });

      downloadClient = new S3({ region });
      downloadTm = new S3TransferManager({
        s3: downloadClient,
        multipartDownloadType: "PART",
        workerThreadCount: 4,
      });
    });

    afterAll(() => {
      uploadClient.destroy();
      downloadClient.destroy();
    });

    for (const algorithm of WORKER_SUPPORTED_ALGORITHMS) {
      it(`should validate per-part ${algorithm} checksums for downloadToFile and stream download`, async () => {
        const Key = `checksum-${algorithm}-${Date.now()}`;
        const Body = data(SIZE_11MB);
        const tmpDir = await mkdtemp(join(tmpdir(), "tm-e2e-checksum-"));

        try {
          const uploadResponse = await uploadTm.upload({ Bucket, Key, Body, ChecksumAlgorithm: algorithm });
          expect(uploadResponse.ChecksumType).toBe("COMPOSITE");
          expect(uploadResponse).toHaveProperty(`Checksum${algorithm}`);
          expect(uploadResponse[`Checksum${algorithm}` as keyof typeof uploadResponse]).toBeDefined();

          // downloadToFile validates each part checksum while writing to disk.
          const destination = join(tmpDir, `${algorithm}.bin`);
          const fileResponse = await downloadTm.downloadToFile({
            Bucket,
            Key,
            ChecksumMode: "ENABLED",
            destination,
          });
          expect(fileResponse.bytesWritten).toBe(SIZE_11MB);
          const fileBytes = new Uint8Array(await readFile(destination));
          expect(fileBytes.length).toBe(Body.length);
          check(fileBytes);

          // The stream path validates each part checksum while assembling the body.
          const streamResponse = await downloadTm.download({ Bucket, Key, ChecksumMode: "ENABLED" });
          const downloaded = await streamResponse.Body?.transformToByteArray();
          expect(downloaded).toBeDefined();
          expect(downloaded!.length).toBe(Body.length);
          check(downloaded!);
        } finally {
          await rm(tmpDir, { recursive: true });
          await client.deleteObject({ Bucket, Key }).catch(() => {});
        }
      }, 180_000);
    }
  });

  describe("downloadDirectory tests", () => {
    const prefix = `download-dir-e2e-${Date.now()}`;

    async function cleanupS3Objects(s3Prefix: string) {
      const listed = await client.listObjectsV2({ Bucket, Prefix: s3Prefix });
      if (listed.Contents?.length) {
        await Promise.all(listed.Contents.map((obj) => client.deleteObject({ Bucket, Key: obj.Key! })));
      }
    }

    it("first calls uploadDirectory to upload a nested tree then verifies if downloadDirectory reproduces the same relative paths and byte-identical file contents under the destination", async () => {
      const s3Prefix = `${prefix}/roundtrip`;
      const source = await mkdtemp(join(tmpdir(), "tm-e2e-src-"));
      const dest = await mkdtemp(join(tmpdir(), "tm-e2e-dst-"));
      const tm = new S3TransferManager({ s3: client });

      try {
        // Build a local source tree with nested directories and varied sizes.
        await writeFile(join(source, "photo1.jpg"), data(20 * 1024 * 1024));
        await mkdir(join(source, "2023", "jan"), { recursive: true });
        await writeFile(join(source, "2023", "jan", "photo2.jpg"), data(1048576));
        await writeFile(join(source, "readme.txt"), data(1024));

        // Upload the whole tree to S3 under the prefix.
        const up = await tm.uploadDirectory({ bucket: Bucket, source, recursive: true, s3Prefix });
        expect(up.objectsUploaded).toBe(3);
        expect(up.objectsFailed).toBe(0);

        // Download it back into a fresh local directory.
        const down = await tm.downloadDirectory({ bucket: Bucket, destination: dest, s3Prefix });
        expect(down.objectsDownloaded).toBe(3);
        expect(down.objectsFailed).toBe(0);

        // The downloaded tree lives under <dest>/<s3Prefix>/... (full key preserved).
        // readFile throws if a file is missing, so each call verifies both
        // existence and byte-identical content against the original.
        const downloadedRoot = join(dest, s3Prefix);
        check(await readFile(join(downloadedRoot, "photo1.jpg")));
        check(await readFile(join(downloadedRoot, "2023", "jan", "photo2.jpg")));
        check(await readFile(join(downloadedRoot, "readme.txt")));
      } finally {
        await rm(source, { recursive: true });
        await rm(dest, { recursive: true });
        await cleanupS3Objects(s3Prefix);
      }
    }, 180_000);

    it("apply the filter callback to only download objects matching the predicate (.jpg)", async () => {
      const s3Prefix = `${prefix}/roundtrip-filter`;
      const source = await mkdtemp(join(tmpdir(), "tm-e2e-src-"));
      const dest = await mkdtemp(join(tmpdir(), "tm-e2e-dst-"));
      const tm = new S3TransferManager({ s3: client });

      try {
        await writeFile(join(source, "keep.jpg"), data(1024));
        await writeFile(join(source, "skip.txt"), data(1024));

        const up = await tm.uploadDirectory({ bucket: Bucket, source, recursive: true, s3Prefix });
        expect(up.objectsUploaded).toBe(2);

        const down = await tm.downloadDirectory({
          bucket: Bucket,
          destination: dest,
          s3Prefix,
          filter: (object) => object.Key!.endsWith(".jpg"),
        });

        expect(down.objectsDownloaded).toBe(1);
        expect(down.objectsFailed).toBe(0);

        // Only the matching object was written; the destination holds exactly it.
        const downloadedRoot = join(dest, s3Prefix);
        expect(await readdir(downloadedRoot)).toEqual(["keep.jpg"]);
        check(await readFile(join(downloadedRoot, "keep.jpg")));
      } finally {
        await rm(source, { recursive: true });
        await rm(dest, { recursive: true });
        await cleanupS3Objects(s3Prefix);
      }
    }, 180_000);

    // only directory-level events fire (per-file downloadToFile
    // events are suppressed).
    it("should emit only directory-level progress events (no per-file events)", async () => {
      const s3Prefix = `${prefix}/dir-only`;
      const source = await mkdtemp(join(tmpdir(), "tm-e2e-src-"));
      const dest = await mkdtemp(join(tmpdir(), "tm-e2e-dst-"));
      const tm = new S3TransferManager({ s3: client });

      try {
        await writeFile(join(source, "a.bin"), data(1024));
        await writeFile(join(source, "b.bin"), data(2048));
        await writeFile(join(source, "c.bin"), data(4096));

        await tm.uploadDirectory({ bucket: Bucket, source, recursive: true, s3Prefix });

        let initiated = 0;
        let byteEvents = 0;
        let completed = 0;
        const down = await tm.downloadDirectory(
          { bucket: Bucket, destination: dest, s3Prefix },
          {
            eventListeners: {
              transferInitiated: [() => initiated++],
              bytesTransferred: [() => byteEvents++],
              transferComplete: [() => completed++],
            },
          }
        );

        expect(down.objectsDownloaded).toBe(3);
        expect(initiated).toBe(1);
        expect(byteEvents).toBe(3);
        expect(completed).toBe(1);
      } finally {
        await rm(source, { recursive: true });
        await rm(dest, { recursive: true });
        await cleanupS3Objects(s3Prefix);
      }
    }, 180_000);
  });

  describe("S3 directory bucket (S3 Express One Zone)", () => {
    const expressRegion = "us-east-1";
    const zone = "use1-az6";
    const MiB = 1024 * 1024;
    // Uploaded with direct multipart calls, since the transfer manager only makes equal parts.
    const PART_SIZES = [5 * MiB, 7 * MiB, 1 * MiB];
    const Key = "unequal-parts.bin";
    const body = Buffer.concat(PART_SIZES.map((size, i) => Buffer.alloc(size, 0x41 + i)));

    let expressClient: S3;
    let expressBucket: string;
    let tmpDir: string;

    beforeAll(async () => {
      tmpDir = await mkdtemp(join(tmpdir(), "tm-express-e2e-"));
      expressClient = new S3({ region: expressRegion });
      expressBucket = `js-tm-test-${crypto.randomUUID().slice(0, 8)}--${zone}--x-s3`;
      await expressClient.createBucket({
        Bucket: expressBucket,
        CreateBucketConfiguration: {
          Location: { Type: "AvailabilityZone", Name: zone },
          Bucket: { Type: "Directory", DataRedundancy: "SingleAvailabilityZone" },
        },
      });

      const { UploadId } = await expressClient.createMultipartUpload({
        Bucket: expressBucket,
        Key,
        ChecksumAlgorithm: "CRC32",
      });
      const parts = [];
      let offset = 0;
      for (const [i, size] of PART_SIZES.entries()) {
        const { ETag, ChecksumCRC32 } = await expressClient.uploadPart({
          Bucket: expressBucket,
          Key,
          UploadId,
          PartNumber: i + 1,
          Body: body.subarray(offset, offset + size),
          ChecksumAlgorithm: "CRC32",
        });
        parts.push({ PartNumber: i + 1, ETag, ChecksumCRC32 });
        offset += size;
      }
      await expressClient.completeMultipartUpload({
        Bucket: expressBucket,
        Key,
        UploadId,
        MultipartUpload: { Parts: parts },
      });
    }, 120_000);

    afterAll(async () => {
      await rm(tmpDir, { recursive: true, force: true });
      if (!expressBucket) {
        return;
      }
      const uploads = await expressClient
        .listMultipartUploads({ Bucket: expressBucket })
        .catch(() => ({ Uploads: [] }));
      await Promise.all(
        (uploads.Uploads ?? []).map((upload) =>
          expressClient.abortMultipartUpload({ Bucket: expressBucket, Key: upload.Key!, UploadId: upload.UploadId! })
        )
      );
      const list = await expressClient.listObjectsV2({ Bucket: expressBucket }).catch(() => ({ Contents: [] }));
      await Promise.all(
        (list.Contents ?? []).map((object) => expressClient.deleteObject({ Bucket: expressBucket, Key: object.Key! }))
      );
      await expressClient.deleteBucket({ Bucket: expressBucket }).catch(() => {});
      expressClient.destroy();
    }, 120_000);

    it("stores the object with the unequal part sizes", async () => {
      const attributes = await expressClient.getObjectAttributes({
        Bucket: expressBucket,
        Key,
        ObjectAttributes: ["ObjectParts"],
      });
      expect(attributes.ObjectParts?.TotalPartsCount).toBe(PART_SIZES.length);
    });

    for (const mode of ["PART", "RANGE"] as const) {
      it(`downloads an object with unequal part sizes as a stream, mode ${mode}`, async () => {
        const tm = new S3TransferManager({ s3: new S3({ region: expressRegion }), multipartDownloadType: mode });

        const download = await tm.download({ Bucket: expressBucket, Key });
        const downloaded = Buffer.from(await download.Body!.transformToByteArray());

        expect(downloaded.equals(body)).toBe(true);
      }, 60_000);

      it(`downloads an object with unequal part sizes to a file, mode ${mode}`, async () => {
        const tm = new S3TransferManager({ s3: new S3({ region: expressRegion }), multipartDownloadType: mode });
        const destination = join(tmpDir, `${mode}-${Key}`);

        await tm.downloadToFile({ Bucket: expressBucket, Key, destination });

        expect((await readFile(destination)).equals(body)).toBe(true);
      }, 60_000);
    }

    for (const bodyType of ["buffer", "stream"] as const) {
      it(`uploads a ${bodyType} body above the multipart threshold with a multipart upload`, async () => {
        const uploadBody = distinctPartData(21 * MiB);
        const uploadKey = `tm-upload-${bodyType}.bin`;
        const uploadClient = new S3({ region: expressRegion });
        const tm = new S3TransferManager({
          s3: uploadClient,
          workerThreadCount: 8,
          maxConcurrentUploads: 5,
          targetPartSizeBytes: 5 * MiB,
          multipartUploadThresholdBytes: 5 * MiB,
        });

        try {
          await tm.upload({
            Bucket: expressBucket,
            Key: uploadKey,
            Body: bodyType === "buffer" ? uploadBody : Readable.from([uploadBody]),
            ContentLength: uploadBody.length,
          });

          const attributes = await expressClient.getObjectAttributes({
            Bucket: expressBucket,
            Key: uploadKey,
            ObjectAttributes: ["ObjectParts"],
          });
          expect(attributes.ObjectParts?.TotalPartsCount).toBe(5);
          const download = await expressClient.getObject({ Bucket: expressBucket, Key: uploadKey });
          const downloaded = await download.Body!.transformToByteArray();
          expect(downloaded.length).toBe(uploadBody.length);
          // On a mismatch, the failure shows the first byte that differs.
          expect(downloaded.findIndex((byte, i) => byte !== uploadBody[i])).toBe(-1);
        } finally {
          uploadClient.destroy();
          await expressClient.deleteObject({ Bucket: expressBucket, Key: uploadKey });
        }
      }, 120_000);
    }
  });
});
