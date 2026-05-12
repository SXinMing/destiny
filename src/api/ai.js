import axios from 'axios'
import { getPrompt } from '@/utils/prompt'

// 从环境变量读取 API Key
const API_KEY = process.env.VUE_APP_BAILIAN_API_KEY
// 百炼兼容模式下的完整路径（由代理转发）
const API_URL = '/api/compatible-mode/v1/chat/completions'


// 选择 DeepSeek 模型，百炼上可用的有：
// 'deepseek-v3'（通用对话）或 'deepseek-r1'（推理增强）
//qwen-turbo 时间短
const MODEL_ID = 'qwen-turbo'

// 普通非流式请求（备用）
export async function runDivinationNormal(mode, formData) {
  const prompt = getPrompt(mode, formData)
  const res = await axios.post(API_URL, {
    model: MODEL_ID,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.9
  }, {
    headers: { 'Authorization': `Bearer ${API_KEY}` } // 实际应放在环境变量
  })
  return JSON.parse(res.data.choices[0].message.content)
}

// 流式请求，模拟仪式步骤推进
export async function runDivinationStream(mode, formData) {
  const prompt = getPrompt(mode, formData)
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },

    body: JSON.stringify({
      model: MODEL_ID,
      messages: [{ role: 'user', content: prompt }],
      stream: false, //非流式
      temperature: 0.9
    })
  })

  if (!response.ok) {
    const errText = await response.text()
    throw new Error(`API 请求失败: ${response.status} - ${errText}`)
  }
  const data = await response.json()
  const content = data.choices[0].message.content

  try {
    return JSON.parse(content)   // 如果 AI 返回的是 JSON，解析并返回对象
  } catch {
    return content               // 否则返回原始文本
  }
}