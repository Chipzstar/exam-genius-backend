/** Standard indent for human-readable JSON in API responses and logs. */
export const JSON_PRETTY_INDENT = 2;

export function prettyJsonStringify(value: unknown): string {
	return JSON.stringify(value, null, JSON_PRETTY_INDENT);
}

/** True when running in a local / dev-like environment (pretty logs, not production). */
export function isDevLikeEnvironment(): boolean {
	return (
		process.env.NODE_ENV === 'development' ||
		process.env.DOPPLER_ENVIRONMENT === 'dev' ||
		process.env.RAILWAY_ENVIRONMENT_NAME === 'development'
	);
}
