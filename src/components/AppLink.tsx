import { forwardRef, type AnchorHTMLAttributes } from 'react'
import { Link } from '@tanstack/react-router'

/**
 * Link adapter for Astryx's LinkProvider and our own markup:
 * internal paths use TanStack Router (client-side navigation), everything else is a plain <a>.
 */
export const AppLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(function AppLink({ href, ...rest }, ref) {
  if (href && href.startsWith('/')) {
    return <Link ref={ref} to={href as never} {...(rest as object)} />
  }
  return <a ref={ref} href={href} {...rest} />
})
