import { defineHandler, readBody } from 'nuxt/server';
import { exec } from 'node:child_process';
import { promisify } from 'node:util';

const execAsync = promisify(exec);

export default defineHandler(async (event) => {
	const body = await readBody<{ repo?: string }>(event);
	if (!body.repo) {
		throw createError({
			statusCode: 400,
			statusMessage: 'Bad Request',
			message: 'Missing required repo url'
		})
	}

	try {
		const { stdout, stderr } = await execAsync(`git clone ${body.repo}`);
	} catch (error) {
		console.error(error);
	}
});
