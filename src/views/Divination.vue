<template>
    <div class="divination-bg">
        <!-- 仪式动画 -->
        <RitualAnimation v-if="!result" :steps="steps" :isStreaming="isStreaming" />

        <!-- 结果展示 -->
        <div v-else class="result-wrapper">
            <ResultCards :result="result" :mode="mode" />
            <el-button type="primary" size="large" @click="backHome" class="restart-btn">
                再测一次
            </el-button>
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import RitualAnimation from '@/components/RitualAnimation.vue'
import ResultCards from '@/components/ResultCards.vue'

const store = useStore()
const router = useRouter()

const mode = computed(() => store.state.divination.mode)
const steps = computed(() => store.state.divination.ritualSteps)
const isStreaming = computed(() => store.state.divination.isStreaming)
const result = computed(() => store.state.divination.result)
const question = computed(() => store.state?.formData?.question)

onMounted(() => {
    // store.dispatch('divination/startDivination')
})


function backHome() {
    store.commit('divination/RESET')
    router.push('/')
}
</script>

<style scoped>
.divination-bg {
    min-height: 100vh;
    background: radial-gradient(ellipse at center, #1b1b3a 0%, #0a0a1a 100%);
    display: flex;
    align-items: center;
    justify-content: center;
}

.result-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.restart-btn {
    margin-top: 30px;
}
</style>