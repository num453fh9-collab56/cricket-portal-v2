module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/cricapi.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fetchLiveMatches",
    ()=>fetchLiveMatches
]);
async function fetchLiveMatches() {
    try {
        // Using CricketData.org API (Free, real data)
        const response = await fetch('https://api.cricketdata.org/cricket/match/livescore', {
            next: {
                revalidate: 30
            },
            headers: {
                'Authorization': 'Bearer YOUR_KEY_HERE'
            }
        });
        const data = await response.json();
        if (data.data && Array.isArray(data.data)) {
            return data.data.map((match)=>({
                    id: match.match_id || Math.random(),
                    name: match.series_name || 'Match',
                    status: match.match_status || 'Scheduled',
                    league: extractLeague(match.series_name || ''),
                    competitors: [
                        {
                            name: match.team_1 || 'Team 1',
                            score: match.team_1_score || '-'
                        },
                        {
                            name: match.team_2 || 'Team 2',
                            score: match.team_2_score || '-'
                        }
                    ],
                    venue: match.venue || 'Unknown',
                    date: match.match_date || new Date().toISOString()
                }));
        }
        return getBackupMockData();
    } catch (error) {
        console.error('Error fetching live matches:', error);
        return getBackupMockData();
    }
}
function extractLeague(name) {
    const lower = name.toLowerCase();
    if (lower.includes('t20')) return 'T20';
    if (lower.includes('odi')) return 'ODI';
    if (lower.includes('test')) return 'Test';
    if (lower.includes('ipl')) return 'IPL';
    if (lower.includes('psl')) return 'PSL';
    return 'International';
}
function getBackupMockData() {
    return [
        {
            id: '1',
            name: 'Peshawar Zalmi vs Lahore Qalandars - PSL 2026',
            status: 'LIVE',
            league: 'PSL',
            competitors: [
                {
                    name: 'Peshawar Zalmi',
                    score: '156/4'
                },
                {
                    name: 'Lahore Qalandars',
                    score: '0/0'
                }
            ],
            venue: 'Gaddafi Stadium, Lahore',
            date: new Date().toISOString()
        },
        {
            id: '2',
            name: 'India vs New Zealand - T20',
            status: 'LIVE',
            league: 'T20',
            competitors: [
                {
                    name: 'India',
                    score: '142/3'
                },
                {
                    name: 'New Zealand',
                    score: '0/0'
                }
            ],
            venue: 'MCG, Melbourne',
            date: new Date().toISOString()
        },
        {
            id: '3',
            name: 'Mumbai Indians vs Delhi Capitals - IPL',
            status: 'Scheduled',
            league: 'IPL',
            competitors: [
                {
                    name: 'Mumbai Indians',
                    score: '-'
                },
                {
                    name: 'Delhi Capitals',
                    score: '-'
                }
            ],
            venue: 'Wankhede Stadium, Mumbai',
            date: new Date().toISOString()
        }
    ];
}
}),
"[project]/app/api/matches/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cricapi$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cricapi.ts [app-route] (ecmascript)");
;
;
async function GET() {
    try {
        const matches = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cricapi$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchLiveMatches"])();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(matches);
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch matches'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__10~l2wd._.js.map