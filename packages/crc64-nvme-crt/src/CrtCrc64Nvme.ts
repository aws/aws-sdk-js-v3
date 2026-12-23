import { checksums } from "@aws-sdk/crt-loader";
import type { Checksum } from "@smithy/types";

export class CrtCrc64Nvme implements Checksum {
  private checksum: DataView = new DataView(new ArrayBuffer(8));

  update(data: Uint8Array) {
    this.checksum = checksums.crc64nvme(data as unknown as Buffer, this.checksum);
  }

  async digest(): Promise<Uint8Array> {
    const digest = new Uint8Array(8);
    // See https://github.com/aws/aws-sdk-js-v3/issues/8513
    new DataView(digest.buffer).setBigUint64(0, this.checksum.getBigUint64(0));
    return digest;
  }

  reset() {
    this.checksum = new DataView(new ArrayBuffer(8));
  }
}
