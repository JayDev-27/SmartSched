const ROUTE_TITLES: Record<string, string> = {
  '/planner': 'Planner · SmartSched',
  '/schedule': 'Tasks · SmartSched',
  '/reflection': 'Reflect · SmartSched',
  '/profile': 'Profile · SmartSched',
  '/survey': 'Survey · SmartSched',
  '/consent': 'Testing agreement · SmartSched',
  '/how-to-try': 'How to try it · SmartSched',
  '/auth': 'Log in · SmartSched',
  '/reset-password': 'Reset password · SmartSched',
};

export function titleForRoute(pathname: string, isLoggedIn: boolean): string {
  if (pathname === '/') {
    return isLoggedIn ? 'Today · SmartSched' : 'SmartSched';
  }
  return ROUTE_TITLES[pathname] ?? 'SmartSched';
}
