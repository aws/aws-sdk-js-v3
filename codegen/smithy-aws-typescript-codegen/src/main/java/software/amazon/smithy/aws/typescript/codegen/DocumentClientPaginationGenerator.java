/*
 * Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */
package software.amazon.smithy.aws.typescript.codegen;

import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import software.amazon.smithy.codegen.core.CodegenException;
import software.amazon.smithy.codegen.core.Symbol;
import software.amazon.smithy.codegen.core.SymbolProvider;
import software.amazon.smithy.model.Model;
import software.amazon.smithy.model.knowledge.PaginatedIndex;
import software.amazon.smithy.model.knowledge.PaginationInfo;
import software.amazon.smithy.model.shapes.CollectionShape;
import software.amazon.smithy.model.shapes.MapShape;
import software.amazon.smithy.model.shapes.MemberShape;
import software.amazon.smithy.model.shapes.OperationShape;
import software.amazon.smithy.model.shapes.ServiceShape;
import software.amazon.smithy.model.shapes.Shape;
import software.amazon.smithy.typescript.codegen.TypeScriptDependency;
import software.amazon.smithy.typescript.codegen.TypeScriptWriter;
import software.amazon.smithy.utils.SmithyInternalApi;

@SmithyInternalApi
final class DocumentClientPaginationGenerator implements Runnable {

    static final String PAGINATION_FOLDER = "pagination";

    private final Model model;
    private final ServiceShape service;
    private final OperationShape operation;
    private final TypeScriptWriter writer;

    private final String operationTypeName;
    private final String inputTypeName;
    private final String outputTypeName;

    private final String operationName;

    private final String paginationType;

    DocumentClientPaginationGenerator(
        Model model,
        ServiceShape service,
        OperationShape operation,
        SymbolProvider symbolProvider,
        TypeScriptWriter writer
    ) {
        this.model = model;
        this.service = service;
        this.operation = operation;
        this.writer = writer;

        Symbol operationSymbol = symbolProvider.toSymbol(operation);
        Symbol inputSymbol = symbolProvider.toSymbol(operation).expectProperty("inputType", Symbol.class);
        Symbol outputSymbol = symbolProvider.toSymbol(operation).expectProperty("outputType", Symbol.class);

        this.operationTypeName = DocumentClientUtils.getModifiedName(operationSymbol.getName());
        this.inputTypeName = DocumentClientUtils.getModifiedName(inputSymbol.getName());
        this.outputTypeName = DocumentClientUtils.getModifiedName(outputSymbol.getName());

        // e.g. listObjects
        this.operationName = operationTypeName.replace("Command", "");
        this.paginationType = DocumentClientUtils.CLIENT_FULL_NAME + "PaginationConfiguration";
    }

    @Override
    public void run() {
        // Import Service Types
        Path commandFileLocation = Paths.get(
            ".",
            DocumentClientUtils.CLIENT_COMMANDS_FOLDER,
            DocumentClientUtils.getModifiedName(operationTypeName)
        );
        writer.addRelativeImport(operationTypeName, operationTypeName, commandFileLocation);
        writer.addRelativeTypeImport(inputTypeName, inputTypeName, commandFileLocation);
        writer.addRelativeTypeImport(outputTypeName, outputTypeName, commandFileLocation);
        writer.addRelativeImport(
            DocumentClientUtils.CLIENT_NAME,
            DocumentClientUtils.CLIENT_NAME,
            Paths.get(".", DocumentClientUtils.CLIENT_NAME)
        );

        // Import Pagination types
        writer.addImport("Paginator", "Paginator", TypeScriptDependency.SMITHY_TYPES);
        writer.addImport("createPaginator", "createPaginator", TypeScriptDependency.SMITHY_CORE);
        writer.addRelativeTypeImport(
            paginationType,
            paginationType,
            Paths.get(".", getInterfaceFilelocation().replace(".ts", ""))
        );

        writer.writeDocs("@public");
        writer.write("export type { Paginator };");

        writePager();
        writeItemsPager();
    }

    static String getOutputFilelocation(OperationShape operation) {
        return String.format(
            "%s%s/%s.ts",
            DocumentClientUtils.DOC_CLIENT_PREFIX,
            DocumentClientPaginationGenerator.PAGINATION_FOLDER,
            DocumentClientUtils.getModifiedName(operation.getId().getName()) + "Paginator"
        );
    }

    static String getInterfaceFilelocation() {
        return String.format(
            "%s%s/%s.ts",
            DocumentClientUtils.DOC_CLIENT_PREFIX,
            DocumentClientPaginationGenerator.PAGINATION_FOLDER,
            "Interfaces"
        );
    }

    static String getIndexFilelocation() {
        return String.format(
            "%s%s/index.ts",
            DocumentClientUtils.DOC_CLIENT_PREFIX,
            PAGINATION_FOLDER
        );
    }

    static void generateServicePaginationInterfaces(TypeScriptWriter writer) {
        writer.addImport("PaginationConfiguration", "PaginationConfiguration", TypeScriptDependency.SMITHY_TYPES);

        writer.addRelativeImport(
            DocumentClientUtils.CLIENT_NAME,
            DocumentClientUtils.CLIENT_NAME,
            Paths.get(".", DocumentClientUtils.CLIENT_NAME)
        );
        writer.addRelativeImport(
            DocumentClientUtils.CLIENT_FULL_NAME,
            DocumentClientUtils.CLIENT_FULL_NAME,
            Paths.get(".", DocumentClientUtils.CLIENT_FULL_NAME)
        );

        writer.writeDocs("@public");
        writer.write("export type { PaginationConfiguration };");
        writer.write("");

        writer.writeDocs("@public");
        writer.openBlock(
            "export interface $LPaginationConfiguration extends PaginationConfiguration {",
            "}",
            DocumentClientUtils.CLIENT_FULL_NAME,
            () -> {
                writer.write("client: $L | $L;", DocumentClientUtils.CLIENT_FULL_NAME, DocumentClientUtils.CLIENT_NAME);
            }
        );
    }

    private void writePager() {
        writer.writeDocs("@public");
        writer.write("""
                     export const paginate$1L: (
                       config: $2L,
                       input: $3L,
                       ...additionalArguments: any
                     ) => Paginator<$4L> = createPaginator<
                       $2L,
                       $3L,
                       $4L
                     >(DynamoDBDocumentClient, $1LCommand, "ExclusiveStartKey", "LastEvaluatedKey", "Limit");
                             """, operationName, paginationType, inputTypeName, outputTypeName);
    }

    private void writeItemsPager() {
        PaginationInfo info = PaginatedIndex.of(model).getPaginationInfo(service, operation).orElse(null);
        if (info == null || info.getItemsMemberPath().isEmpty()) {
            return;
        }
        List<MemberShape> itemsPath = info.getItemsMemberPath();
        StringBuilder accessor = new StringBuilder(outputTypeName);
        for (MemberShape member : itemsPath) {
            accessor.insert(0, "NonNullable<").append("[\"").append(member.getMemberName()).append("\"]>");
        }
        MemberShape last = itemsPath.get(itemsPath.size() - 1);
        Shape target = model.expectShape(last.getTarget());
        String itemType;
        if (target instanceof CollectionShape) {
            itemType = accessor + "[number]";
        } else if (target instanceof MapShape) {
            itemType = "[string, Exclude<" + accessor + "[string], undefined>]";
        } else {
            throw new CodegenException(
                "Paginated items member " + last.getId() + " must target a list or map, found " + target.getType()
            );
        }
        String itemsPathString = info.getPaginatedTrait().getItems().get();

        writer.addImport("createItemsPaginator", "createItemsPaginator", TypeScriptDependency.SMITHY_CORE);
        writer.writeDocs("@public");
        writer.write("""
                     export const paginate$1LItems: (
                       config: $2L,
                       input: $3L,
                       ...additionalArguments: any
                     ) => Paginator<$4L> = createItemsPaginator<
                       $2L,
                       $3L,
                       $4L
                     >(paginate$1L, $5S);
                             """, operationName, paginationType, inputTypeName, itemType, itemsPathString);
    }
}
