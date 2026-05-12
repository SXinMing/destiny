<template>
    <div class="flip-card" @click="flipped = !flipped" :class="{ flipped }">
        <div class="flip-inner">
            <div class="flip-front">
                <div class="card-back-design">🌙</div>
            </div>
            <div class="flip-back">
                <h4>{{ card.name }}</h4>
                <p><em>{{ card.position }}</em></p>
                <p>{{ card.meaning }}</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
defineProps({ card: Object })
const flipped = ref(false)
</script>

<style scoped>
.flip-card {
    width: 180px;
    height: 280px;
    perspective: 1000px;
    cursor: pointer;
}

.flip-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transition: transform 0.8s;
    transform-style: preserve-3d;
}

.flip-card.flipped .flip-inner {
    transform: rotateY(180deg);
}

.flip-front,
.flip-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 15px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.flip-front {
    background: linear-gradient(135deg, #2d1b69, #6246ea);
    color: #fff;
    font-size: 40px;
}

.flip-back {
    background: #f9f3e7;
    transform: rotateY(180deg);
    color: #333;
}
</style>