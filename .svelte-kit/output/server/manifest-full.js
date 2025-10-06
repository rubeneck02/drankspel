export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["favicon.png","icons/dranken/bier-met-hand.png","icons/dranken/bier.png","icons/dranken/bierfles.png","icons/dranken/bierglazen proost.png","icons/dranken/champagne.png","icons/dranken/margarita.png","icons/dranken/shotglaasjesproost.png","icons/dranken/tequila.png","icons/dranken/wijnglazen_proost.png","icons/other/arrow-bottom-direction-green-icon.png","icons/other/arrow-goes-left-right-icon.png","icons/other/arrow-top-direction-green-icon.png","icons/other/backward-red-icon.png","icons/other/business-team-icon.png","icons/other/couple-icon.png","icons/other/dice-game-icon.png","icons/other/edit-list-icon.png","icons/other/end-icon.png","icons/other/euro-coin-color-icon.png","icons/other/friends-icon.png","icons/other/hand-finger-left-color-icon.png","icons/other/hand-protest-sign-icon.png","icons/other/hand-wave-icon.png","icons/other/male-remove-icon.png","icons/other/no-wc-icon.png","icons/other/number-seven-icon.png","icons/other/rest-relax-icon.png","icons/other/smartphone-mobile-icon.png","icons/other/speak-icon.png","icons/other/start-icon.png","icons/spelers/dieren/Haan zonder cirkel.png","icons/spelers/dieren/Haan.png","icons/spelers/dieren/Kikker zonder cirkel.png","icons/spelers/dieren/Kikker.png","icons/spelers/dieren/Koala zonder cirkel.png","icons/spelers/dieren/Koala.png","icons/spelers/dieren/Koe zonder cirkel.png","icons/spelers/dieren/Koe.png","icons/spelers/dieren/Krab zonder cirkel.png","icons/spelers/dieren/Krab.png","icons/spelers/dieren/Krikodil zonder cirkel.png","icons/spelers/dieren/Krokodil.png","icons/spelers/dieren/Kwal zonder cirkel.png","icons/spelers/dieren/Kwal.png","icons/spelers/dieren/Mol zonder cirkel.png","icons/spelers/dieren/Mol.png","icons/spelers/dieren/Muis zonder cirkel.png","icons/spelers/dieren/Muis.png","icons/spelers/dieren/Papegaai zonder cirkel.png","icons/spelers/dieren/Papegaai.png","icons/spelers/eten/burger zonder cirkel.png","icons/spelers/eten/burger.png","icons/spelers/eten/friet zonder cirkel.png","icons/spelers/eten/friet.png","icons/spelers/eten/hotdog zonder cirkel.png","icons/spelers/eten/hotdog.png","icons/spelers/eten/kip zonder cirkel.png","icons/spelers/eten/kip.png","icons/spelers/eten/nuggets zonder cirkel.png","icons/spelers/eten/nuggets.png","icons/spelers/eten/pizza zonder cirkel.png","icons/spelers/eten/pizza.png","icons/spelers/getallen/2spelers.png","icons/spelers/getallen/3spelers.png","icons/spelers/getallen/4spelers.png","icons/spelers/getallen/5spelers.png","icons/spelers/getallen/6spelers.png","icons/spelers/getallen/7spelers.png","icons/spelers/getallen/8spelers.png","icons/spelers/getallen/9spelers.png","logo/gob-1024.png","logo/gob-128.png","logo/gob-192.png","logo/gob-384.png","logo/gob-512.png","manifest.json","robots.txt","service-worker.js"]),
	mimeTypes: {".png":"image/png",".json":"application/json",".txt":"text/plain"},
	_: {
		client: {start:"_app/immutable/entry/start.C7Y4AtRa.js",app:"_app/immutable/entry/app.DKkH0cpb.js",imports:["_app/immutable/entry/start.C7Y4AtRa.js","_app/immutable/chunks/BXiYTCMb.js","_app/immutable/chunks/BhlZ5E7Y.js","_app/immutable/chunks/csQjN7xH.js","_app/immutable/chunks/WsgxsC_t.js","_app/immutable/chunks/CIFqOFj7.js","_app/immutable/entry/app.DKkH0cpb.js","_app/immutable/chunks/csQjN7xH.js","_app/immutable/chunks/WsgxsC_t.js","_app/immutable/chunks/CIFqOFj7.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/BhlZ5E7Y.js","_app/immutable/chunks/BJbOcmCi.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js')),
			__memo(() => import('./nodes/4.js'))
		],
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/createGame",
				pattern: /^\/createGame\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/game",
				pattern: /^\/game\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
