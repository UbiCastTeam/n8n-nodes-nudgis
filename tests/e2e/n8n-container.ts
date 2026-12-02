/* eslint-disable @n8n/community-nodes/no-restricted-imports, @n8n/community-nodes/no-restricted-globals, @n8n/community-nodes/no-dangerous-functions --
   Test tooling that is never shipped in the package: it has to start Docker and read the environment. */
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { IDataObject, INodeParameters } from 'n8n-workflow';

const projectDirectory = process.cwd();
const image = process.env.N8N_E2E_IMAGE ?? 'n8nio/n8n:2.50.6';
const containerName = `n8n-nodes-nudgis-e2e-${process.pid}`;
const containerFilesDirectory = '/home/node/.n8n-files';
const credential = { id: 'nudgisE2ECredential', name: 'Nudgis e2e' };

let apiKeyInUse = '';
let isStarted = false;
let workflowCount = 0;

interface N8nExecution {
	status: string;
	data: {
		resultData: {
			runData: Record<string, Array<{ data?: { main: Array<Array<{ json: IDataObject }>> } }>>;
		};
	};
}

export function requiredEnvironmentVariable(name: string) {
	const value = process.env[name];
	if (!value) {
		throw new Error(`The end-to-end tests need the environment variable ${name}`);
	}
	return value;
}

function runDocker(dockerArguments: string[], input?: string | Buffer) {
	return new Promise<{ exitCode: number | null; output: string }>((resolve, reject) => {
		const child = spawn('docker', dockerArguments);
		let output = '';
		child.stdout.on('data', (chunk) => (output += chunk));
		child.stderr.on('data', (chunk) => (output += chunk));
		child.on('error', reject);
		child.on('close', (exitCode) => {
			resolve({ exitCode, output: apiKeyInUse ? output.replaceAll(apiKeyInUse, '***') : output });
		});
		child.stdin.end(input);
	});
}

async function docker(dockerArguments: string[], input?: string | Buffer) {
	const { exitCode, output } = await runDocker(dockerArguments, input);
	if (exitCode !== 0) {
		throw new Error(`docker ${dockerArguments.join(' ')} failed:\n${output}`);
	}
	return output;
}

async function writeContainerFile(containerPath: string, content: string | Buffer) {
	await docker(['exec', '--interactive', containerName, 'tee', containerPath], content);
}

/** Starts a throwaway n8n with the built node loaded and one Nudgis credential. */
export async function startN8n(nudgisUrl: string, apiKey: string) {
	if (!existsSync(path.join(projectDirectory, 'dist/nodes/Nudgis/Nudgis.node.js'))) {
		throw new Error('The end-to-end tests load the node from dist/: build it first');
	}
	apiKeyInUse = apiKey;

	await docker([
		'run',
		'--detach',
		'--rm',
		'--name',
		containerName,
		'--entrypoint',
		'sleep',
		'--env',
		'N8N_CUSTOM_EXTENSIONS=/custom',
		'--env',
		'N8N_DIAGNOSTICS_ENABLED=false',
		'--env',
		'N8N_VERSION_NOTIFICATIONS_ENABLED=false',
		'--volume',
		`${projectDirectory}/dist:/custom/dist:ro`,
		'--volume',
		`${projectDirectory}/package.json:/custom/package.json:ro`,
		image,
		'infinity',
	]);
	isStarted = true;

	await writeContainerFile(
		'/tmp/credentials.json',
		JSON.stringify([{ ...credential, type: 'nudgisApi', data: { apiKey, nudgisUrl } }]),
	);
	await docker(['exec', containerName, 'n8n', 'import:credentials', '--input=/tmp/credentials.json']);
	await docker(['exec', containerName, 'mkdir', '-p', containerFilesDirectory]);
}

export async function stopN8n() {
	if (isStarted) {
		await docker(['kill', containerName]);
		isStarted = false;
	}
}

/** Makes a file of tests/e2e/fixtures readable by the workflows. */
export async function copyFixture(fileName: string) {
	const content = readFileSync(path.join(projectDirectory, 'tests/e2e/fixtures', fileName));
	await writeContainerFile(`${containerFilesDirectory}/${fileName}`, content);
}

function parseExecution(output: string) {
	const start = output.indexOf('\n{\n');
	const end = output.lastIndexOf('\n}');
	if (start === -1 || end === -1) {
		return undefined;
	}
	return JSON.parse(output.slice(start, end + 2)) as N8nExecution;
}

/**
 * Runs one operation of the node in n8n and returns the items it outputs.
 * With `inputFileName`, the fixture is read first and given to the node in the binary field `data`.
 */
export async function runOperation(parameters: INodeParameters, inputFileName?: string) {
	workflowCount += 1;
	const workflowId = `nudgisE2EWorkflow${workflowCount}`;

	const nudgis = {
		id: 'nudgis',
		name: 'Nudgis',
		type: 'CUSTOM.nudgis',
		typeVersion: 1,
		position: [400, 0],
		parameters,
		credentials: { nudgisApi: credential },
	};
	const start = {
		id: 'start',
		name: 'Start',
		type: 'n8n-nodes-base.manualTrigger',
		typeVersion: 1,
		position: [0, 0],
		parameters: {},
	};
	const readFile = {
		id: 'read-file',
		name: 'Read File',
		type: 'n8n-nodes-base.readWriteFile',
		typeVersion: 1.1,
		position: [200, 0],
		parameters: {
			operation: 'read',
			fileSelector: `${containerFilesDirectory}/${inputFileName}`,
			options: {},
		},
	};
	const nodes = inputFileName ? [start, readFile, nudgis] : [start, nudgis];

	const connections: IDataObject = {};
	for (let index = 0; index < nodes.length - 1; index++) {
		connections[nodes[index].name] = {
			main: [[{ node: nodes[index + 1].name, type: 'main', index: 0 }]],
		};
	}

	await writeContainerFile(
		'/tmp/workflow.json',
		JSON.stringify([
			{ id: workflowId, name: workflowId, active: false, nodes, connections, settings: {} },
		]),
	);
	await docker(['exec', containerName, 'n8n', 'import:workflow', '--input=/tmp/workflow.json']);

	const { exitCode, output } = await runDocker([
		'exec',
		containerName,
		'n8n',
		'execute',
		`--id=${workflowId}`,
		'--rawOutput',
	]);
	const execution = parseExecution(output);
	const items = execution?.data.resultData.runData[nudgis.name]?.[0]?.data?.main[0];
	if (exitCode !== 0 || execution?.status !== 'success' || !items) {
		throw new Error(`n8n could not run the operation:\n${output.split('\n').slice(-30).join('\n')}`);
	}
	return items.map((item) => item.json);
}
