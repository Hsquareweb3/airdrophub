import { create } from 'zustand'
import { FarmingTask } from './types'

interface AppStore {
  connectedWallet: string
  setConnectedWallet: (wallet: string) => void
  
  tasks: FarmingTask[]
  addTask: (title: string, airdropId?: string) => void
  toggleTask: (id: string) => void
  deleteTask: (id: string) => void
  loadTasksFromStorage: () => void
  
  prices: { [key: string]: number }
  setPrices: (prices: { [key: string]: number }) => void
}

export const useAppStore = create<AppStore>((set, get) => ({
  connectedWallet: '@Hsquareweb3',
  setConnectedWallet: (wallet) => set({ connectedWallet: wallet }),
  
  tasks: [],
  
  addTask: (title, airdropId) => {
    const newTask: FarmingTask = {
      id: Date.now().toString(),
      title,
      completed: false,
      airdropId,
      createdAt: Date.now(),
    }
    const tasks = [...get().tasks, newTask]
    set({ tasks })
    if (typeof window !== 'undefined') {
      localStorage.setItem('airdrophub_tasks', JSON.stringify(tasks))
    }
  },
  
  toggleTask: (id) => {
    const tasks = get().tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
    set({ tasks })
    if (typeof window !== 'undefined') {
      localStorage.setItem('airdrophub_tasks', JSON.stringify(tasks))
    }
  },
  
  deleteTask: (id) => {
    const tasks = get().tasks.filter(t => t.id !== id)
    set({ tasks })
    if (typeof window !== 'undefined') {
      localStorage.setItem('airdrophub_tasks', JSON.stringify(tasks))
    }
  },
  
  loadTasksFromStorage: () => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('airdrophub_tasks')
      if (stored) {
        try {
          set({ tasks: JSON.parse(stored) })
        } catch (e) {
          console.error('Failed to load tasks:', e)
        }
      }
    }
  },
  
  prices: {},
  setPrices: (prices) => set({ prices }),
}))