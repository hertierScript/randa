// Front-end stand-in for a backend. Email and password are never saved.
export function load() {
  try {
    return JSON.parse(localStorage.getItem('randa-portal')) || {}
  } catch {
    return {}
  }
}

export function save(data) {
  try {
    localStorage.setItem('randa-portal', JSON.stringify(data))
  } catch {
    // storage can be blocked
  }
}
