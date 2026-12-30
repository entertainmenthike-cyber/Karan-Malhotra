import { permanentRedirect, redirect } from 'next/navigation'
import { findForward } from './data'

/** Sends a visitor on when the address was moved. Does nothing otherwise. */
export const forward = async (path: string) => {
  const to = await findForward(path)
  if (to) (to.permanent ? permanentRedirect : redirect)(to.url)
}
