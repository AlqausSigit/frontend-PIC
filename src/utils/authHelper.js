export function isAdmin(user) {
  return user?.role === 'Administrator';
}

export function isPetugas(user) {
  return user?.role === 'Petugas';
}

export function isGuru(user) {
  return user?.role === 'Guru';
}

export function hasPermission(user, roles = []) {
  if (!user) return false;
  return roles.includes(user.role);
}
