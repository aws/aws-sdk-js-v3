/*
 * Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */
package software.amazon.smithy.aws.typescript.codegen;

import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;
import software.amazon.smithy.codegen.core.CodegenException;
import software.amazon.smithy.codegen.core.Symbol;
import software.amazon.smithy.codegen.core.SymbolProvider;
import software.amazon.smithy.model.Model;
import software.amazon.smithy.model.knowledge.PaginatedIndex;
import software.amazon.smithy.model.knowledge.PaginationInfo;
import software.amazon.smithy.model.shapes.CollectionShape;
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
        if (getItemType().isPresent()) {
            writer.addImport("ItemsPaginator", "ItemsPaginator", TypeScriptDependency.SMITHY_TYPES);
        }
        writer.addImport("createPaginator", "createPaginator", TypeScriptDependency.SMITHY_CORE);
        writer.addRelativeTypeImport(
            paginationType,
            paginationType,
            Paths.get(".", getInterfaceFilelocation().replace(".ts", ""))
        );

        writer.writeDocs("@public");
        writer.write("export type { Paginator };");

        writePager();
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
        Optional<String> itemType = getItemType();
        String returnType = itemType
            .map(item -> "ItemsPaginator<" + outputTypeName + ", " + item + ">")
            .orElse("Paginator<" + outputTypeName + ">");
        String generics = paginationType + ",\n  " + inputTypeName + ",\n  " + outputTypeName
            + itemType.map(item -> ",\n  " + item).orElse("");
        String itemsArg = itemType.isPresent()
            ? ", \"" + PaginatedIndex.of(model).getPaginationInfo(service, operation).get()
                .getPaginatedTrait().getItems().get() + "\""
            : "";

        writer.writeDocs("@public");
        writer.write("""
                     export const paginate$1L: (
                       config: $2L,
                       input: $3L,
                       ...additionalArguments: any
                     ) => $4L = createPaginator<
                       $5L
                     >(DynamoDBDocumentClient, $1LCommand, "ExclusiveStartKey", "LastEvaluatedKey", "Limit"$6L);
                             """, operationName, paginationType, inputTypeName, returnType, generics, itemsArg);
    }

    private Optional<String> getItemType() {
        return getItemType(model, service, operation, outputTypeName);
    }

    private static Optional<String> getItemType(
        Model model,
        ServiceShape service,
        OperationShape operation,
        String outputTypeName
    ) {
        List<MemberShape> itemsPath = PaginatedIndex.of(model)
            .getPaginationInfo(service, operation)
            .map(PaginationInfo::getItemsMemberPath)
            .orElse(List.of());
        if (itemsPath.isEmpty()) {
            return Optional.empty();
        }
        StringBuilder accessor = new StringBuilder(outputTypeName);
        for (MemberShape member : itemsPath) {
            accessor.insert(0, "NonNullable<").append("[\"").append(member.getMemberName()).append("\"]>");
        }
        MemberShape last = itemsPath.get(itemsPath.size() - 1);
        Shape target = model.expectShape(last.getTarget());
        if (target instanceof CollectionShape) {
            return Optional.of(accessor + "[number]");
        }
        throw new CodegenException(
            "Document client paginated items member " + last.getId() + " must target a list, found " + target.getType()
        );
    }

    /**
     * Writes a paginate method on the aggregated document client that calls the standalone paginator.
     */
    static void generateAggregatedClientMethod(
        TypeScriptWriter writer,
        Model model,
        ServiceShape service,
        OperationShape operation,
        String inputTypeName,
        String outputTypeName
    ) {
        String operationName = DocumentClientUtils.getModifiedName(operation.getId().getName());
        String paginatorName = "paginate" + operationName;
        String paginationType = DocumentClientUtils.CLIENT_FULL_NAME + "PaginationConfiguration";
        Optional<String> itemType = getItemType(model, service, operation, outputTypeName);
        String returnType = itemType
            .map(item -> "ItemsPaginator<" + outputTypeName + ", " + item + ">")
            .orElse("Paginator<" + outputTypeName + ">");

        writer.addRelativeImport(
            paginatorName,
            paginatorName,
            Paths.get(".", PAGINATION_FOLDER, operationName + "Paginator")
        );
        writer.addRelativeTypeImport(
            paginationType,
            paginationType,
            Paths.get(".", PAGINATION_FOLDER, "Interfaces")
        );
        writer.addTypeImport(itemType.isPresent() ? "ItemsPaginator" : "Paginator", null, TypeScriptDependency.SMITHY_TYPES);

        writer.writeDocs("@see {@link " + paginatorName + "}");
        writer.write(
            """
            public $1L(
              args: $2L,
              paginationConfig?: Omit<$3L, "client">
            ): $4L {
              return $1L({ ...paginationConfig, client: this }, args);
            }
            """,
            paginatorName,
            inputTypeName,
            paginationType,
            returnType
        );
    }
}
