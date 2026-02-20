'use client'

import { useEffect, useState } from 'react'
import { useAppStore } from '@/lib/store'
import { AIRDROPS } from '@/lib/data'
import { Plus, Trash2, Check } from 'lucide-react'

export default function FarmingTasks() {
  const tasks = useAppStore((s) => s.tasks)
  const addTask = useAppStore((s) => s.addTask)
  const toggleTask = useAppStore((s) => s.toggleTask)
  const deleteTask = useAppStore((s) => s.deleteTask)
  const loadTasksFromStorage = useAppStore((s) => s.loadTasksFromStorage)

  const [newTask, setNewTask] = useState('')
  const [selectedAirdrop, setSelectedAirdrop] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    loadTasksFromStorage()
    setMounted(true)
  }, [loadTasksFromStorage])

  const handleAddTask = () => {
    if (!newTask.trim()) return
    addTask(newTask, selectedAirdrop || undefined)
    setNewTask('')
    setSelectedAirdrop('')
  }

  const completedCount = tasks.filter((t) => t.completed).length
  const completionRate = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0

  if (!mounted) return null

  return (
    <div className="card">
      <div className="mb-6">
        <h2 className="text-xl font-bold mb-2">My Farming Tasks</h2>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">Create and track your farming checklist</p>
          {tasks.length > 0 && (
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-dark-hover rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-brand transition-all"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-brand-400">{completionRate}%</span>
            </div>
          )}
        </div>
      </div>

      {/* Add Task Form */}
      <div className="mb-6 p-4 bg-dark-hover rounded-lg border border-dark-border">
        <label className="block text-sm font-medium mb-3">New Task</label>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="e.g., Complete 5 swaps on zkSync"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
            className="w-full"
          />
          <div className="flex gap-2">
            <select
              value={selectedAirdrop}
              onChange={(e) => setSelectedAirdrop(e.target.value)}
              className="flex-1"
            >
              <option value="">Link to airdrop (optional)</option>
              {AIRDROPS.map((airdrop) => (
                <option key={airdrop.id} value={airdrop.id}>
                  {airdrop.project}
                </option>
              ))}
            </select>
            <button onClick={handleAddTask} className="btn btn-primary flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {tasks.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">No tasks yet. Create one to get started! 🚀</p>
          </div>
        ) : (
          tasks.map((task) => {
            const airdrop = task.airdropId
              ? AIRDROPS.find((a) => a.id === task.airdropId)
              : null

            return (
              <div
                key={task.id}
                className="flex items-center gap-3 p-3 bg-dark-hover rounded-lg hover:border-brand-600/30 border border-dark-border transition-all group"
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                    task.completed
                      ? 'bg-green-500/20 border-green-500'
                      : 'border-gray-500 hover:border-brand-400'
                  }`}
                >
                  {task.completed && <Check className="w-4 h-4 text-green-400" />}
                </button>

                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium transition-all ${
                      task.completed ? 'text-gray-500 line-through' : 'text-white'
                    }`}
                  >
                    {task.title}
                  </p>
                  {airdrop && (
                    <p className="text-xs text-brand-400 mt-0.5">
                      → {airdrop.project}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="flex-shrink-0 p-2 text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )
          })
        )}
      </div>

      {tasks.length > 0 && (
        <div className="mt-6 pt-6 border-t border-dark-border">
          <p className="text-xs text-gray-500 text-center">
            {completedCount} of {tasks.length} tasks completed
          </p>
        </div>
      )}
    </div>
  )
}