import List from './pages/List.js';
import Leaderboard from './pages/Leaderboard.js';
import Roulette from './pages/Roulette.js';
import Creators from './pages/Creators.js';
import Wards from './pages/Wards.js';

// Mobile List / Challenge List (và Leaderboard của chúng) dùng lại code của List / Leaderboard.
// Mỗi bản là một component riêng (object khác nhau) để khi chuyển tab,
// Vue tạo lại trang và tải đúng dữ liệu của list tương ứng.
const MobileList = { ...List, name: 'MobileList' };
const MobileLeaderboard = { ...Leaderboard, name: 'MobileLeaderboard' };
const ChallengeList = { ...List, name: 'ChallengeList' };
const ChallengeLeaderboard = { ...Leaderboard, name: 'ChallengeLeaderboard' };

const ChallengeCreators = { ...Creators, name: 'ChallengeCreators' };
const MobileWards = { ...Wards, name: 'MobileWards' };

export default [
    { path: '/wards', component: Wards, props: { mode: 'main' } },
    { path: '/mobile-wards', component: MobileWards, props: { mode: 'mobile' } },
    { path: '/', component: List, props: { mode: 'main' } },
    { path: '/leaderboard', component: Leaderboard, props: { mode: 'main' } },
    { path: '/mobile', component: MobileList, props: { mode: 'mobile' } },
    {
        path: '/mobile-leaderboard',
        component: MobileLeaderboard,
        props: { mode: 'mobile' },
    },
    { path: '/challenge', component: ChallengeList, props: { mode: 'challenge' } },
    {
        path: '/challenge-leaderboard',
        component: ChallengeLeaderboard,
        props: { mode: 'challenge' },
    },
    {
        path: '/challenge-creators',
        component: ChallengeCreators,
        props: { mode: 'challenge' },
    },
    { path: '/roulette', component: Roulette },
];
