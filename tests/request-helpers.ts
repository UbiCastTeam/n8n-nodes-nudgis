import { Workflow } from 'n8n-workflow';
import type {
	IDataObject,
	IExecuteSingleFunctions,
	IHttpRequestOptions,
	INode,
	INodeParameters,
	INodeTypes,
} from 'n8n-workflow';
import { Nudgis } from '../nodes/Nudgis/Nudgis.node';

export interface InputFile {
	binaryField: string;
	fileName: string;
	mimeType: string;
	content: string;
}

const nodeType = new Nudgis();

const nodeTypes: INodeTypes = {
	getByName: () => nodeType,
	getByNameAndVersion: () => nodeType,
	getKnownTypes: () => ({}),
};

export function operationRouting(resource: string, operation: string) {
	for (const property of nodeType.description.properties) {
		const isOperationOfResource =
			property.name === 'operation' && property.displayOptions?.show?.resource?.includes(resource);
		if (!isOperationOfResource) {
			continue;
		}
		for (const option of property.options ?? []) {
			if ('value' in option && option.value === operation && option.routing) {
				return option.routing;
			}
		}
	}
	throw new Error(`No routing found for resource "${resource}", operation "${operation}"`);
}

function fakeExecuteContext(parameters: INodeParameters, inputFile?: InputFile) {
	const context = {
		getNodeParameter(name: string, fallbackValue?: unknown) {
			const value = parameters[name] ?? fallbackValue;
			if (value === undefined) {
				throw new Error(`Could not get parameter "${name}"`);
			}
			return value;
		},
		helpers: {
			assertBinaryData(binaryField: string) {
				if (inputFile?.binaryField !== binaryField) {
					throw new Error(`The input item has no binary field "${binaryField}"`);
				}
				return { fileName: inputFile.fileName, mimeType: inputFile.mimeType, data: '' };
			},
			async getBinaryDataBuffer() {
				return Buffer.from(inputFile?.content ?? '');
			},
		},
	};
	return context as unknown as IExecuteSingleFunctions;
}

function formDataToObject(formData: FormData) {
	const fields: IDataObject = {};
	for (const [name, value] of formData.entries()) {
		fields[name] =
			typeof value === 'string'
				? value
				: { fileName: value.name, mimeType: value.type, size: value.size };
	}
	return fields;
}

/**
 * Builds the request of an operation the way n8n does: the declarative request is resolved with
 * the n8n expression engine, then the preSend functions of the operation run on the result.
 */
export async function resolveRequest(parameters: INodeParameters, inputFile?: InputFile) {
	const node: INode = {
		id: 'nudgis',
		name: 'Nudgis',
		type: 'nudgis',
		typeVersion: 1,
		position: [0, 0],
		parameters,
	};
	const workflow = new Workflow({ nodes: [node], connections: {}, active: false, nodeTypes });
	const workflowNode = workflow.getNode(node.name);
	if (!workflowNode) {
		throw new Error('The node is missing from the workflow');
	}

	const resolveExpressions = (values: object | undefined) => {
		const resolvedValues: IDataObject = {};
		for (const [name, value] of Object.entries(values ?? {})) {
			const resolvedValue = workflow.expression.getSimpleParameterValue(
				workflowNode,
				value,
				'manual',
				{},
			);
			if (resolvedValue !== undefined) {
				resolvedValues[name] = resolvedValue;
			}
		}
		return resolvedValues;
	};

	const routing = operationRouting(String(parameters.resource), String(parameters.operation));
	let requestOptions: IHttpRequestOptions = {
		method: routing.request?.method,
		url: routing.request?.url ?? '',
		qs: resolveExpressions(routing.request?.qs),
		body: resolveExpressions(routing.request?.body as object | undefined),
	};

	const context = fakeExecuteContext(workflowNode.parameters, inputFile);
	for (const preSend of routing.send?.preSend ?? []) {
		requestOptions = await preSend.call(context, requestOptions);
	}

	return {
		method: requestOptions.method,
		url: requestOptions.url,
		qs: requestOptions.qs,
		body:
			requestOptions.body instanceof FormData
				? formDataToObject(requestOptions.body)
				: requestOptions.body,
	};
}
