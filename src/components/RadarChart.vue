<template>
    <canvas ref="canvas"></canvas>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import Chart from 'chart.js/auto'

const props = defineProps({ dimensions: Object })
const canvas = ref(null)

onMounted(() => { drawChart() })
watch(() => props.dimensions, () => { drawChart() }, { deep: true })

function drawChart() {
    if (!canvas.value) return
    const ctx = canvas.value.getContext('2d')
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: Object.keys(props.dimensions),
            datasets: [{
                label: '命格分布',
                data: Object.values(props.dimensions),
                backgroundColor: 'rgba(127, 90, 240, 0.2)',
                borderColor: '#7f5af0',
                pointBackgroundColor: '#ffd700'
            }]
        },
        options: { responsive: true, scales: { r: { suggestedMin: 0, suggestedMax: 100 } } }
    })
}
</script>