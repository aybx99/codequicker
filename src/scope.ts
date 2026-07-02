// Practice scope: either 'all' or a specific category name. Random rotation
// (the results-screen "next" and the random button) draws only from the scope.
export type Scope = string

const KEY = 'codequicker.scope.v1'

export function loadScope(): Scope {
  return localStorage.getItem(KEY) || 'all'
}

export function saveScope(scope: Scope) {
  localStorage.setItem(KEY, scope)
}
