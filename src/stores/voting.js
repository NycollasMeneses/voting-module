import { defineStore } from 'pinia'
import { event } from '../data/mockData.js'

export const useVotingStore = defineStore('voting', {
  state: () => ({
    title: event.title,
    description: event.description,
    options: structuredClone(event.options),
    hasVoted: false,
    votedOptionId: null,
  }),

  getters: {
    totalVotes(state) {
      return state.options.reduce((sum, opt) => sum + opt.votes, 0)
    },

    resultsWithPercentage(state) {
      const total = this.totalVotes
      return state.options.map((opt) => ({
        ...opt,
        percentage: total > 0 ? ((opt.votes / total) * 100).toFixed(1) : '0.0',
      }))
    },
  },

  actions: {
    submitVote(optionId) {
      if (this.hasVoted) return

      const option = this.options.find((o) => o.id === optionId)
      if (option) {
        option.votes++
        this.hasVoted = true
        this.votedOptionId = optionId
      }
    },

    resetVote() {
      this.options = structuredClone(event.options)
      this.hasVoted = false
      this.votedOptionId = null
    },
  },
})
