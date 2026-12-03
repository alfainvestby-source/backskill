import { redirect } from '@tanstack/react-router'

/**
 * Permanent redirect to an absolute path. TanStack's typed API requires `to` + params, which double-slashes our
 * catch-all route under trailingSlash: 'always'; `href` redirects are supported at runtime and behave correctly.
 */
export function permanentRedirect(href: string) {
  return redirect({ href, statusCode: 301 } as unknown as Parameters<typeof redirect>[0])
}
