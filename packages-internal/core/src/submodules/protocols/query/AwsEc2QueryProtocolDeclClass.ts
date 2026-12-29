import type { AwsQueryProtocolDeclClass } from "./AwsQueryProtocolDeclClass";

/**
 * This declared class provides visibility to the protected methods and properties for extenders, because
 * the export is now a dependency-injected bound value, making a plain interface insufficient for declaring
 * the protected-level class structure.
 */
declare class AwsEc2QueryProtocolDeclClass extends AwsQueryProtocolDeclClass {}

// do not export the declared class as-is (without the type restriction keyword), due to insufficient compiler guards against accessing it at runtime.
export type { AwsEc2QueryProtocolDeclClass };
