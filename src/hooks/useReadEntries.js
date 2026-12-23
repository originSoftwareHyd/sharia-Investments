import { useEffect, useState } from 'react'

// Entries the reader has opened, kept only in this browser — shown as a READ stamp.
const KEY = 'si-read-entries'

function load() {
  try {
    const value = JSON.parse(window.localStorage.getItem(KEY) || '[]')
    return new Set(Array.isArray(value) ? value : [])
  } catch {
    return new Set()
  }
}

export function markEntryRead(slug) {
  try {
    const read = load()
    if (read.has(slug)) return
    read.add(slug)
    window.localStorage.setItem(KEY, JSON.stringify([...read]))
  } catch {
    // Storage blocked (private mode) — the stamp simply doesn't appear
  }
}

export function useReadEntries() {
  const [read, setRead] = useState(() => new Set())
  useEffect(() => { setRead(load()) }, [])
  return read
}
