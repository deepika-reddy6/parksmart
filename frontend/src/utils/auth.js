export function getRoleDashboardPath(role) {
  return role === 'admin' ? '/admin' : '/lots';
}
