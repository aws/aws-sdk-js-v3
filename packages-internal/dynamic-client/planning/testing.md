### Deferred import testing

The intent of this test mode is to ensure that dynamic imports are pushed to near the point of use, rather than up front just from deciding
to use the dynamic client package.

The test should use the local AWS models, and incrementally load models containing more and more customizations, asserting that
the CJS require cache or whatever is standing in as the register of what's loaded does not have the customizations until
their clients are actually invoked at the command level.

### HTTP message snapshot diff testing

Using the `@smithy/snapshot-testing` and `@aws-sdk/snapshot-testing` packages along with a list of clients, generate request, response, and
error snapshots for the dynamic and static versions of the same model, then write the diff files to disk.

This makes known the remaining gap between the dynamic and statically generated clients.
