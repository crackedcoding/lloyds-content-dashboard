'use client'

import { useRef, useEffect } from 'react'
import { useStore } from '@/lib/store'
import { Order, OrderEvent, AppProfile, AppNotification } from '@/lib/types'

export default function StoreInitializer({ 
  orders, 
  orderEvents, 
  profile, 
  notifications,
  userId
}: { 
  orders: Order[], 
  orderEvents: OrderEvent[], 
  profile: AppProfile, 
  notifications: AppNotification[],
  userId: string
}) {
  const initialized = useRef(false)
  
  // Set the store purely synchronously so SSR tree matches client tree
  if (!initialized.current) {
    useStore.setState({ orders, orderEvents, profile, notifications, userId })
    initialized.current = true
  }

  // To ensure the store always stays fresh if navigating back & forth
  useEffect(() => {
    useStore.setState({ orders, orderEvents, profile, notifications, userId })
  }, [orders, orderEvents, profile, notifications, userId])

  return null
}
