import { AwsQueryProtocolBase } from "./AwsQueryProtocol";
import type { AwsEc2QueryProtocolDeclClass } from "./AwsEc2QueryProtocolDeclClass";
import type { AwsEc2QueryProtocolConstructor } from "./bindAwsEc2QueryProtocol";
import { bindAwsEc2QueryProtocol } from "./bindAwsEc2QueryProtocol";

/**
 * @public
 */
export type AwsEc2QueryProtocol = AwsEc2QueryProtocolDeclClass;

/**
 * @public
 */
export const AwsEc2QueryProtocol: AwsEc2QueryProtocolConstructor = bindAwsEc2QueryProtocol(AwsQueryProtocolBase);
