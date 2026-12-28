import { useCallback, useEffect, useMemo, useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'
import { useAuth } from '@/shared/hooks/useAuth'
import { useToast } from '@/shared/hooks/useToast'
import { formatGreetingDate, getGreetingPeriod } from '@/shared/utils/dateTime'
import {
  buildDeploymentInsights,
  buildInventoryInsights,
  toActivityViewModel,
  toStatViewModel,
} from '@/modules/dashboard/models/dashboard.model'

const DEFAULT_ACTIVITY_LIMIT = 10
const EXPANDED_ACTIVITY_LIMIT = 50
const ACTIVITY_PAGE_SIZE = 5

export function useDashboardPresenter() {
  const { user } = useAuth()
  const { showError } = useToast()

  const [stats, setStats] = useState([])
  const [activities, setActivities] = useState([])
  const [inventoryInsights, setInventoryInsights] = useState(() => buildInventoryInsights([]))
  const [deploymentInsights, setDeploymentInsights] = useState(() => buildDeploymentInsights([], []))
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')
  const [showingAll, setShowingAll] = useState(false)
  const [activityQuery, setActivityQuery] = useState('')
  const [activityCategory, setActivityCategory] = useState('all')
  const [activityPage, setActivityPage] = useState(1)
  const [lastUpdated, setLastUpdated] = useState('')

  const load = useCallback(
    async (limit, { isRefresh = false } = {}) => {
      if (isRefresh) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }
      setError('')

      try {
        const [dashboardRes, inStockRes, soldRes, clientsRes] = await Promise.allSettled([
          apiClient.get('/dashboard', { activityLimit: limit }),
          apiClient.get('/inventory/in-stock'),
          apiClient.get('/inventory/sold'),
          apiClient.get('/clients'),
        ])

        if (dashboardRes.status !== 'fulfilled') {
          throw dashboardRes.reason
        }

        setStats(dashboardRes.value.data.stats.map(toStatViewModel))
        setActivities(dashboardRes.value.data.activities.map(toActivityViewModel))

        const inStockRows =
          inStockRes.status === 'fulfilled' && Array.isArray(inStockRes.value?.data)
            ? inStockRes.value.data
            : []
        const soldRows =
          soldRes.status === 'fulfilled' && Array.isArray(soldRes.value?.data)
            ? soldRes.value.data
            : []
        const clientRows =
          clientsRes.status === 'fulfilled' && Array.isArray(clientsRes.value?.data)
            ? clientsRes.value.data
            : []

        setInventoryInsights(buildInventoryInsights(inStockRows))
        setDeploymentInsights(buildDeploymentInsights(soldRows, clientRows))
        setLastUpdated(
          new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
          }),
        )
      } catch (err) {
        const message = err?.message || 'Failed to load dashboard data.'
        setError(message)
        showError(message)
      } finally {
        setLoading(false)
        setRefreshing(false)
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
    load(next ? EXPANDED_ACTIVITY_LIMIT : DEFAULT_ACTIVITY_LIMIT, { isRefresh: true })
  }

  const refresh = () => {
    load(showingAll ? EXPANDED_ACTIVITY_LIMIT : DEFAULT_ACTIVITY_LIMIT, { isRefresh: true })
  }

  const filteredActivities = useMemo(() => {
    const query = activityQuery.trim().toLowerCase()
    return activities.filter((item) => {
      if (activityCategory !== 'all' && item.category !== activityCategory) {
        return false
      }
      if (!query) return true
      return (
        item.name.toLowerCase().includes(query) ||
        item.action.toLowerCase().includes(query)
      )
    })
  }, [activities, activityCategory, activityQuery])

  const activityPageCount = Math.max(
    1,
    Math.ceil(filteredActivities.length / ACTIVITY_PAGE_SIZE),
  )
  const currentActivityPage = Math.min(activityPage, activityPageCount)

  useEffect(() => {
    setActivityPage(1)
  }, [activityQuery, activityCategory, activities])

  const pagedActivities = useMemo(() => {
    const start = (currentActivityPage - 1) * ACTIVITY_PAGE_SIZE
    return filteredActivities.slice(start, start + ACTIVITY_PAGE_SIZE)
  }, [filteredActivities, currentActivityPage])

  const activityRangeStart =
    filteredActivities.length === 0
      ? 0
      : (currentActivityPage - 1) * ACTIVITY_PAGE_SIZE + 1
  const activityRangeEnd = Math.min(
    currentActivityPage * ACTIVITY_PAGE_SIZE,
    filteredActivities.length,
  )

  const goToPrevActivityPage = () =>
    setActivityPage((page) => Math.max(1, page - 1))
  const goToNextActivityPage = () =>
    setActivityPage((page) => Math.min(activityPageCount, page + 1))

  const greeting = {
    period: getGreetingPeriod(),
    name: user?.name?.split(' ')[0] ?? 'there',
    date: formatGreetingDate(),
  }

  return {
    greeting,
    stats,
    activities: pagedActivities,
    totalActivitiesCount: activities.length,
    filteredActivitiesCount: filteredActivities.length,
    activityPage: currentActivityPage,
    activityPageCount,
    activityRangeStart,
    activityRangeEnd,
    goToPrevActivityPage,
    goToNextActivityPage,
    inventoryInsights,
    deploymentInsights,
    loading,
    refreshing,
    error,
    showingAll,
    activityQuery,
    activityCategory,
    lastUpdated,
    setActivityQuery,
    setActivityCategory,
    toggleViewAll,
    refresh,
  }
}
