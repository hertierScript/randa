import { useEffect, useState } from 'react'
import { day } from './books'

// Re-renders when the date changes while the portal stays open, or is reopened.
export function useToday() {
  const [today, setToday] = useState(day)
  useEffect(() => {
    const check = () => setToday(day())
    const timer = setInterval(check, 60000)
    document.addEventListener('visibilitychange', check)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
  return today
}
