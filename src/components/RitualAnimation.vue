<template>
    <div class="ritual-container">
        <h2 class="ritual-title">✨ 正在为你感应天地之力... ✨</h2>
        <div class="steps-container">
            <div v-for="(step, index) in steps" :key="index" class="step-item"
                :class="{ active: index <= currentStep }">
                <span class="step-icon">{{ step.done ? '✔️' : '🔘' }}</span>
                <span class="step-text">{{ step.text }}</span>
            </div>
        </div>
        <div class="progress-ring">
            <!-- 简易旋转光环 -->
            <div class="ring"></div>
        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
    steps: Array,
    isStreaming: Boolean
})

const currentStep = ref(-1)

watch(() => props.steps, (newSteps) => {
    // 监控已完成步骤，更新当前高亮
    const doneCount = newSteps.filter(s => s.done).length
    currentStep.value = doneCount - 1
}, { deep: true })
</script>

<style lang="scss" scoped>
.ritual-container {
    text-align: center;
    color: #e0d6ff;
}

.ritual-title {
    font-size: 28px;
    margin-bottom: 50px;
    text-shadow: 0 0 15px #7f5af0;
}

.steps-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
}

.step-item {
    display: flex;
    align-items: center;
    gap: 15px;
    font-size: 18px;
    opacity: 0.3;
    transition: all 0.6s ease;

    .step-icon {
        font-size: 24px;
    }

    &.active {
        opacity: 1;
        color: #ffd700;
        text-shadow: 0 0 8px #ffb300;
        transform: scale(1.05);
    }
}

.progress-ring {
    margin-top: 40px;

    .ring {
        width: 60px;
        height: 60px;
        border: 3px solid rgba(255, 255, 255, 0.2);
        border-top-color: #7f5af0;
        border-radius: 50%;
        animation: spin 1.5s linear infinite;
        margin: 0 auto;
    }
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}
</style>