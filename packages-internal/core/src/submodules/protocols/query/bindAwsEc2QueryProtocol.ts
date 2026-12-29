import type { TypeRegistry } from "@smithy/core/schema";

import type {
  AwsQueryProtocolBase,
  AwsQueryProtocolBaseConstructor,
  AwsQueryProtocolOptions,
} from "./bindAwsQueryProtocol";
import type { AwsEc2QueryProtocolDeclClass } from "./AwsEc2QueryProtocolDeclClass";
import type { QuerySerializerSettings } from "./QuerySerializerSettings";

/**
 * @public
 */
export interface AwsEc2QueryProtocolOptions extends AwsQueryProtocolOptions {
  errorTypeRegistries?: TypeRegistry[];
}

/**
 * @public
 */
export interface AwsEc2QueryProtocolConstructor {
  new (options: AwsEc2QueryProtocolOptions): AwsEc2QueryProtocolDeclClass;
}

/**
 * @internal
 */
export type AwsEc2QueryProtocolBaseConstructor = new (options: AwsEc2QueryProtocolOptions) => AwsQueryProtocolBase;

/**
 * @internal
 */
export const bindAwsEc2QueryProtocol = (
  AwsQueryProtocol: AwsQueryProtocolBaseConstructor
): AwsEc2QueryProtocolBaseConstructor =>
  class AwsEc2QueryProtocol extends AwsQueryProtocol {
    public constructor(public options: AwsEc2QueryProtocolOptions) {
      super(options);
      const ec2Settings: Partial<QuerySerializerSettings> = {
        capitalizeKeys: true,
        flattenLists: true,
        serializeEmptyLists: false,
        ec2: true,
      };
      Object.assign(this.serializer.settings, ec2Settings);
    }

    public override getShapeId(): string {
      return "aws.protocols#ec2Query";
    }

    /**
     * EC2 Query reads XResponse.XResult instead of XResponse directly.
     */
    protected useNestedResult(): boolean {
      return false;
    }
  };
