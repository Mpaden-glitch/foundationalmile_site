import { env } from 'cloudflare:workers';
import { serverError } from './errors';

export function getPortalRuntime(_locals: App.Locals): { env: Env; db: Env['DB'] } {
  if (!env.DB) {
    throw serverError('Server configuration error.');
  }

  return {
    env,
    db: env.DB,
  };
}
