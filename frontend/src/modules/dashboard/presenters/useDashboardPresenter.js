import { useCallback, useEffect, useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'
import { useAuth } from '@/shared/hooks/useAuth'
import { useToast } from '@/shared/hooks/useToast'
import { formatGreetingDate } from '@/shared/utils/dateTime'
import { toStatViewModel, toActivityViewModel } from '@/modules/dashboard/models/dashboard.model'

const DEFAULT_ACTIVITY_LIMIT = 10
const EXPANDED_ACTIVITY_LIMIT = 50

export function useDashboardPresenter() {
  const { user } = useAuth()
  const { showError } = useToast()

  const [stats, setStats] = useState([])
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showingAll, setShowingAll] = useState(false)

  const load = useCallback(
    async (limit) => {
      setLoading(true)
      setError('')
      try {
        const response = await apiClient.get('/dashboard', { activityLimit: limit })
        setStats(response.data.stats.map(toStatViewModel))
        setActivities(response.data.activities.map(toActivityViewModel))
      } catch (err) {
        const message = err.message || 'Failed to load dashboard data.'
        setError(message)
        showError(message)
      } finally {
        setLoading(false)
      }
    },
    [showError],
  )

  useEffect(() => {
    load(DEFAULT_ACTIVITY_LIMIT)
  }, [load])

  const toggleViewAll = () => {
    const next = !showingAll
    setShowingAll(next)
    load(next ? EXPANDED_ACTIVITY_LIMIT : DEFAULT_ACTIVITY_LIMIT)
  }

  const greeting = {
    name: user?.name?.split(' ')[0] ?? 'there',
    date: formatGreetingDate(),
  }

  return { greeting, stats, activities, loading, error, showingAll, toggleViewAll }
}
