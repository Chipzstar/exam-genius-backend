import { FastifyInstance } from 'fastify';
import fp from 'fastify-plugin';
import { prettyJsonStringify } from '../utils/json';

/**
 * Pretty-prints all JSON HTTP responses (2-space indent) for human-readable output.
 */
export default fp(async function prettyJson(fastify: FastifyInstance) {
	fastify.addHook('onSend', async (_request, reply, payload) => {
		if (payload === undefined || payload === null) return payload;
		if (Buffer.isBuffer(payload)) return payload;
		if (typeof payload !== 'string') return payload;

		const contentType = reply.getHeader('content-type');
		if (!contentType || !String(contentType).includes('application/json')) return payload;

		try {
			return prettyJsonStringify(JSON.parse(payload));
		} catch {
			return payload;
		}
	});
});
