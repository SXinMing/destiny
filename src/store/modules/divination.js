import { ElMessage } from 'element-plus'
import { runDivinationStream } from '@/api/ai'


const state = () => ({
  mode: '',               // 当前选择的流派：bazi, tarot, ai_chat
  formData: {},           // 表单数据
  ritualSteps: [],        // 仪式步骤 [{text, done}]
  result: null,           // AI返回的最终JSON结果
  isStreaming: false,
  streamBuffer: ''
})

const mutations = {
  SET_MODE(state, mode) { state.mode = mode },
  SET_FORM(state, form) { state.formData = form },
  SET_RITUAL_STEPS(state, steps) { state.ritualSteps = steps },
  MARK_STEP_DONE(state, index) {
    if (state.ritualSteps[index]) state.ritualSteps[index].done = true
  },
  APPEND_BUFFER(state, chunk) { state.streamBuffer += chunk },
  SET_RESULT(state, result) { state.result = result },
  SET_STREAMING(state, bool) { state.isStreaming = bool },
  RESET(state) {
    state.ritualSteps = []
    state.result = null
    state.streamBuffer = ''
    state.isStreaming = false
  }
}

const actions = {
  async startDivination({ commit, state }) {
    commit('RESET')
    // 根据流派生成仪式步骤
    const steps = generateRitualSteps(state.mode)
    commit('SET_RITUAL_STEPS', steps.map(s => ({ text: s, done: false })))

    // 开始流式请求
    commit('SET_STREAMING', true)
    try {
      const result = await runDivinationStream(state.mode, state.formData)
      commit('SET_RESULT', result)
      // 一次性将所有步骤设为完成（动画会瞬间结束，如果你希望保留仪式感，看下方补充）
      commit('SET_RITUAL_STEPS', steps.map(s => ({ text: s, done: true })))
    } catch (e) {
      ElMessage.error('天机不可泄露，请稍后再试')
    } finally {
      commit('SET_STREAMING', false)
    }
  }
}

function generateRitualSteps(mode) {
  if (mode === 'bazi') {
    return ['排布命盘', '安放主星', '定命宫', '起大限', '感应流年', '洞见天机，为你书写批文']
  } else if (mode === 'tarot') {
    return ['感应你的能量', '洗牌切牌', '抽取三张牌', '开启牌阵', '解读牌意']
  } else {
    return ['聆听你的问题', '连接宇宙智慧', '洞悉真相', '正在回答']
  }
}

export default { namespaced: true, state, mutations, actions }