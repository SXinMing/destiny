export function getPrompt(mode, formData) {
    if (mode === 'bazi') {
      return `你是一位精通中国传统文化和心理学的大师，擅长用优雅、富有哲理的语言为用户进行娱乐性个性分析。
  请根据以下信息：生辰（公历${formData.birth} ${formData.hour}），性别${formData.gender}。
  严格按JSON格式返回，不要包含其他任何内容：
  {
    "bazi": "八字",
    "overview": "整体命格简述，30字内",
    "personality": "性格分析，80字内",
    "career": "事业建议，80字内",
    "love": "情感运势，80字内",
    "advice": "一句赠言，20字内",
    "dimensions": {"事业": 85, "情感": 70, "健康": 90, "财运": 60}
  }`
    } else if (mode === 'tarot') {
      return `你是一位塔罗牌大师，现在为问卜者解读三张牌阵（过去、现在、未来）。
  问卜者信息：${formData.name || '未知'}，问题：${formData.question}
  请以JSON格式返回：
  {
    "cards": [
      {"name": "牌名", "position": "过去", "meaning": "解读", "image": "描述牌面图案"},
      ...
    ],
    "summary": "整体总结，100字内"
  }`
    } else {
      return `用户的问题是：“${formData.question}”，请以一段富有哲理的话回答，150字左右。不要用任何JSON，直接回答。`
    }
  }