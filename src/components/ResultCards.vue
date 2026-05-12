<template>
    <div class="cards-area">
        <!-- 八字结果 -->
        <template v-if="mode === 'bazi'">
            <el-card class="result-card">
                <h3>📜 {{ result.overview }}</h3>
                <el-tag type="warning" size="large">{{ result.bazi }}</el-tag>
            </el-card>
            <el-row :gutter="20" class="info-row">
                <el-col :span="12"><el-card>
                        <h4>性格</h4>
                        <p>{{ result.personality }}</p>
                    </el-card></el-col>
                <el-col :span="12"><el-card>
                        <h4>事业</h4>
                        <p>{{ result.career }}</p>
                    </el-card></el-col>
            </el-row>
            <el-row :gutter="20" class="info-row">
                <el-col :span="12"><el-card>
                        <h4>情感</h4>
                        <p>{{ result.love }}</p>
                    </el-card></el-col>
                <el-col :span="12"><el-card>
                        <h4>四维命盘</h4>
                        <RadarChart :dimensions="result.dimensions" />
                    </el-card></el-col>
            </el-row>
            <div class="quote">「 {{ result.advice }} 」</div>
        </template>

        <!-- 塔罗结果 -->
        <template v-else-if="mode === 'tarot'">
            <div class="tarot-cards-list">
                <el-card v-for="card in result.cards" :key="card.name" class="tarot-card">
                    <TarotCard :card="card" />
                </el-card>
            </div>
            <el-card class="summary-card">{{ result.summary }}</el-card>
        </template>

        <!-- AI直答 -->
        <template v-else>
            <el-card class="direct-answer">
                <p>{{ result }}</p>
            </el-card>
        </template>
    </div>
</template>

<script setup>
import RadarChart from './RadarChart.vue'
import TarotCard from './TarotCard.vue'
defineProps({
    result: [Object, String],
    mode: String
})
</script>

<style scoped>
.cards-area {
    max-width: 900px;
    margin: 0 auto;
}

.result-card {
    text-align: center;
    margin-bottom: 20px;
    background: rgba(255, 255, 255, 0.05);
    color: #fff;
}

.info-row {
    margin-bottom: 20px;
}

.quote {
    font-style: italic;
    font-size: 24px;
    color: #ffd700;
    text-align: center;
    margin: 30px 0;
}

.tarot-cards-list {
    display: flex;
    gap: 20px;
    justify-content: center;
    flex-wrap: wrap;
    margin-bottom: 20px;
}
</style>