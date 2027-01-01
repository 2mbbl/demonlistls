import { fetchWardRanking } from '../content.js';
import { localize } from '../util.js';

import Spinner from '../components/Spinner.js';

export default {
    components: { Spinner },
    props: {
        mode: { type: String, default: 'main' },
    },
    data: () => ({
        wards: [],
        loading: true,
        selected: 0,
        err: [],
        search: '',
    }),
    template: `
        <main v-if="loading">
            <Spinner></Spinner>
        </main>
        <main v-else class="page-leaderboard-container">
            <div class="page-leaderboard">
                <div class="error-container">
                    <p class="error" v-if="err.length > 0">
                        Bảng xếp hạng có thể sai: {{ err.join('; ') }}
                    </p>
                </div>
                <div class="board-container">
                    <input type="text" class="board-search" v-model="search" placeholder="Tìm Xã/Phường...">
                    <p class="board-empty" v-if="wards.length === 0">Chưa có Xã/Phường nào.</p>
                    <p class="board-empty" v-else-if="filtered.length === 0">Không tìm thấy Xã/Phường nào.</p>
                    <table class="board">
                        <tr v-for="{ ward, i } in filtered" :key="ward.name">
                            <td class="rank"><p class="type-label-lg">#{{ i + 1 }}</p></td>
                            <td class="total"><p class="type-label-lg">{{ localize(ward.total) }}</p></td>
                            <td class="user" :class="{ 'active': selected == i }">
                                <button @click="selected = i">
                                    <span class="type-label-lg">{{ ward.name }}</span>
                                </button>
                            </td>
                        </tr>
                    </table>
                </div>
                <div class="player-container">
                    <div class="player" v-if="entry">
                        <h1>#{{ selected + 1 }} {{ entry.name }}</h1>
                        <h3>{{ localize(entry.total) }}</h3>
                        <h2>Player ({{ entry.players.length }})</h2>
                        <p v-if="entry.players.length === 0">Chưa có player nào.</p>
                        <table class="table">
                            <tr v-for="p in entry.players" :key="p.user">
                                <td class="rank"><p>{{ p.rank ? '#' + p.rank : '-' }}</p></td>
                                <td class="level"><p class="type-label-lg">{{ p.user }}</p></td>
                                <td class="score"><p>+{{ localize(p.total) }}</p></td>
                            </tr>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    `,
    computed: {
        entry() {
            return this.wards[this.selected];
        },
        // Giữ nguyên thứ hạng thật (i) khi lọc
        filtered() {
            const q = this.search.trim().toLowerCase();
            return this.wards
                .map((ward, i) => ({ ward, i }))
                .filter(({ ward }) => ward.name.toLowerCase().includes(q));
        },
    },
    async mounted() {
        [this.wards, this.err] = await fetchWardRanking(this.mode);
        this.loading = false;
    },
    methods: { localize },
};
