import { XmlShapeDeserializer2 } from "../xml/XmlShapeDeserializer2";
import type { AwsQueryProtocolDeclClass } from "./AwsQueryProtocolDeclClass";
import type { AwsQueryProtocolConstructor } from "./bindAwsQueryProtocol";
import { bindAwsQueryProtocol } from "./bindAwsQueryProtocol";

/**
 * @internal
 */
export const AwsQueryProtocolBase = bindAwsQueryProtocol(XmlShapeDeserializer2);

/**
 * @public
 */
export type AwsQueryProtocol = AwsQueryProtocolDeclClass;

/**
 * @public
 */
export const AwsQueryProtocol: AwsQueryProtocolConstructor = AwsQueryProtocolBase;
