<template>
    <div class="home-container">
        <div class="hero">
            <h1 class="title">🔮 AI命理研究所</h1>
            <p class="subtitle">赛博占卜 · 探索自我</p>
        </div>

        <el-card class="selection-card">
            <template #header>
                <span class="card-title">选择你的探索方式</span>
            </template>

            <el-radio-group v-model="mode" size="large" class="mode-group">
                <el-radio-button value="bazi">
                    <el-icon>
                        <Moon />
                    </el-icon> 八字命盘
                </el-radio-button>
                <el-radio-button value="tarot">
                    <el-icon>
                        <Star />
                    </el-icon> 今日塔罗
                </el-radio-button>
                <el-radio-button value="ai_chat">
                    <el-icon>
                        <ChatDotRound />
                    </el-icon> AI直接问
                </el-radio-button>
            </el-radio-group>

            <!-- 动态表单 -->
            <el-form :model="form" label-width="80px" class="form-container" @submit.prevent="handleSubmit">
                <template v-if="mode === 'bazi'">
                    <el-form-item label="出生日期" required>
                        <el-date-picker v-model="form.birth" type="date" placeholder="选择公历日期" value-format="YYYY-MM-DD"
                            style="width: 100%" />
                    </el-form-item>
                    <el-form-item label="出生时辰" required>
                        <el-select v-model="form.hour" placeholder="选择时辰">
                            <el-option v-for="h in hours" :key="h" :label="h" :value="h" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="性别" required>
                        <el-radio-group v-model="form.gender">
                            <el-radio value="男">男</el-radio>
                            <el-radio value="女">女</el-radio>
                        </el-radio-group>
                    </el-form-item>
                </template>

                <template v-else-if="mode === 'tarot'">
                    <el-form-item label="你的名字">
                        <el-input v-model="form.name" placeholder="可以不填" />
                    </el-form-item>
                    <el-form-item label="想问的事" required>
                        <el-input v-model="form.question" placeholder="例如：近期感情发展" />
                    </el-form-item>
                </template>

                <template v-else>
                    <el-form-item label="你的问题" required>
                        <el-input v-model="form.question" type="textarea" :rows="3" placeholder="任何你想问宇宙的事情..." />
                    </el-form-item>
                </template>

                <el-form-item>
                    <el-button type="primary" size="large" @click="handleSubmit" :disabled="!canSubmit"
                        class="submit-btn">
                        <el-icon>
                            <MagicStick />
                        </el-icon> 推演命盘
                    </el-button>
                </el-form-item>
            </el-form>
        </el-card>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const store = useStore()
const router = useRouter()

const mode = ref('bazi')
const form = ref({
    birth: '',
    hour: '子时 (23:00-01:00)',
    gender: '女',
    name: '',
    question: ''
})

const hours = ['子时 (23:00-01:00)', '丑时 (01:00-03:00)', '寅时 (03:00-05:00)', '卯时 (05:00-07:00)',
    '辰时 (07:00-09:00)', '巳时 (09:00-11:00)', '午时 (11:00-13:00)', '未时 (13:00-15:00)',
    '申时 (15:00-17:00)', '酉时 (17:00-19:00)', '戌时 (19:00-21:00)', '亥时 (21:00-23:00)']

const canSubmit = computed(() => {
    if (mode.value === 'bazi') return form.value.birth && form.value.gender
    if (mode.value === 'tarot') return form.value.question
    return form.value.question
})

async function handleSubmit() {
    store.commit('divination/SET_MODE', mode.value)
    store.commit('divination/SET_FORM', { ...form.value })
    router.push('/divination')
}
</script>

<style lang="scss" scoped>
.home-container {
    min-height: 100vh;
    background: linear-gradient(135deg, #0c0c1d 0%, #1a1a3e 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.hero {
    text-align: center;
    color: #e0d6ff;
    margin-bottom: 30px;
}

.title {
    font-size: 48px;
    text-shadow: 0 0 20px rgba(147, 112, 219, 0.6);
}

.subtitle {
    font-size: 18px;
    opacity: 0.8;
}

.selection-card {
    width: 600px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #fff;
}

.mode-group {
    margin-bottom: 30px;
    display: flex;
    justify-content: center;
}

.form-container {
    margin-top: 20px;
}

.submit-btn {
    width: 100%;
}
</style>