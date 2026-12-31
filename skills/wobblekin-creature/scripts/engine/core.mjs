/* Wobblekin, MIT licence. Built from src/lib by scripts/skill.ts: change it there. */
// src/lib/pets/birds.ts
var e = (e, t, n, r = {}) => ({
	coat: e,
	stripe: t,
	light: n,
	bare: "#ff9fa6",
	extra: "#f0b64c",
	nose: "#ff9d2e",
	line: "#2a1a2c",
	iris: "#5b6fb5",
	...r
}), t = (e = {}) => ({
	eye: [
		.27,
		0,
		.15,
		.175
	],
	mouth: [
		-.14,
		0,
		0
	],
	brow: [
		.27,
		.26,
		0
	],
	blush: [
		.42,
		-.19,
		.55
	],
	...e
}), n = [[
	"e",
	0,
	0,
	0,
	.57,
	.53,
	.53
], [
	"E",
	.2,
	-.16,
	.05,
	.38,
	.33,
	.38,
	.2
]], r = (e, t = 1) => [[
	"e",
	0,
	0,
	0,
	.52 * e,
	.5 * e,
	.54 * e * t
], [
	"E",
	.14 * e,
	-.1 * e,
	.08 * e,
	.36 * e,
	.34 * e,
	.4 * e,
	.15 * e
]], i = (e = 1, t = 0) => [
	[
		"s",
		0,
		-.03,
		0,
		.03 * e,
		.13 * e,
		-.03,
		.045 * e,
		.022 * e,
		.03,
		t
	],
	[
		"s",
		0,
		-.03,
		0,
		-.07 * e,
		.09 * e,
		-.01,
		.04 * e,
		.02 * e,
		.03,
		t
	],
	[
		"s",
		0,
		-.03,
		-.02,
		.1 * e,
		.07 * e,
		-.05,
		.038 * e,
		.018 * e,
		.03,
		t
	]
], a = (e, t, n = 1) => [
	"e",
	0,
	e,
	t,
	.045 * n,
	.018,
	.075 * n,
	.008,
	3,
	0
], o = (e = -.13, t = .53, n = .115, r = .145) => ({
	top: [[
		"e",
		0,
		e,
		t,
		n,
		.062,
		r,
		.03,
		5,
		0
	], [
		"e",
		0,
		e - .012,
		t + r * .75,
		n * .42,
		.034,
		r * .42,
		.06,
		5,
		0
	]],
	low: [[
		"e",
		0,
		e - .046,
		t - .012,
		n * .9,
		.034,
		r * .92,
		.02,
		5,
		0
	], [
		"e",
		0,
		e - .022,
		t - .005,
		n * .62,
		.022,
		r * .7,
		.008,
		3,
		0
	]],
	hinge: [
		0,
		e - .02,
		t - .1
	],
	gape: .85
}), s = (e, t, n, r = {}, i = .14) => Array.from({ length: e }, (a, o) => {
	let s = e > 1 ? o / (e - 1) * 2 - 1 : 0;
	return {
		side: s,
		long: Math.round(t * (1 - i * s * s) * 1e3) / 1e3,
		wide: n,
		...r
	};
}), c = (e, t, n, r, i) => [
	e,
	"B",
	t,
	n,
	.5,
	r,
	i,
	.4,
	.1
], l = (e, r = {}) => ({
	tall: 1.98,
	fur: [
		.02,
		.026,
		.012
	],
	skull: n,
	head: [],
	limbs: [0, 0],
	torso: [[
		"e",
		0,
		-.03,
		0,
		.51,
		.47,
		.46
	], [
		"e",
		0,
		.26,
		0,
		.47,
		.36,
		.42,
		.2
	]],
	face: t(),
	...e,
	bird: {
		high: .58,
		lean: .06,
		head: [
			0,
			.8,
			.05
		],
		ball: [.56, .42],
		hip: [
			.18,
			-.36,
			.03
		],
		leg: [
			.12,
			.14,
			.045
		],
		foot: 1,
		beak: o(),
		crest: i(),
		crestAt: [
			0,
			.55,
			-.02
		],
		wing: {
			size: .95,
			wide: 1.1,
			at: [
				.5,
				.18,
				.1
			],
			tints: [
				0,
				0,
				0,
				0
			],
			off: .1
		},
		tail: {
			at: [
				0,
				-.28,
				-.34
			],
			feathers: s(5, .3, .07),
			fan: [.2, .75],
			lift: [1, .25]
		},
		gait: "fly",
		beat: 4,
		waddle: .07,
		...r
	}
}), u = l({
	coat: e("#ffcf3a", "#f2a922", "#fff0b0", {
		nose: "#ff9233",
		bare: "#ff8f86",
		extra: "#8a5a2e",
		iris: "#6b4a3a",
		line: "#3a2413"
	}),
	tall: 1.8,
	fur: [
		.028,
		.034,
		.014
	],
	torso: [[
		"e",
		0,
		-.02,
		0,
		.62,
		.5,
		.57
	], [
		"e",
		0,
		.24,
		0,
		.57,
		.4,
		.52,
		.2
	]]
}, {
	high: .56,
	head: [
		0,
		.6,
		.05
	],
	beak: o(-.1, .53, .095, .115),
	hip: [
		.17,
		-.37,
		.03
	],
	crest: [
		[
			"s",
			0,
			-.03,
			0,
			.02,
			.12,
			-.02,
			.022,
			.016,
			.02,
			4
		],
		[
			"s",
			0,
			-.03,
			0,
			-.06,
			.09,
			0,
			.02,
			.014,
			.02,
			4
		],
		[
			"s",
			0,
			-.03,
			0,
			.08,
			.08,
			-.01,
			.02,
			.014,
			.02,
			4
		]
	],
	wing: {
		size: .8,
		wide: 1.25,
		at: [
			.6,
			.1,
			.12
		],
		tints: [
			0,
			0,
			0,
			0
		],
		off: .4
	},
	tail: {
		at: [
			0,
			-.18,
			-.42
		],
		feathers: s(3, .17, .07),
		fan: [.3, .7],
		lift: [1.5, .6]
	},
	gait: "walk",
	beat: 7,
	waddle: .12
}), d = l({
	coat: e("#3b4a9e", "#26306e", "#fff8f4", {
		extra: "#ff5a36",
		nose: "#ff9d2e",
		iris: "#4a7be0",
		bare: "#ff9a94"
	}),
	tall: 1.98,
	torso: [[
		"e",
		0,
		-.05,
		0,
		.55,
		.49,
		.49
	], [
		"e",
		0,
		.22,
		0,
		.5,
		.38,
		.44,
		.2
	]],
	more: [{
		bone: "chest",
		step: .02,
		blobs: [
			[
				"o",
				0,
				.33,
				.03,
				.445,
				.09,
				.1,
				.03,
				4,
				0
			],
			[
				"s",
				.16,
				.28,
				.5,
				.21,
				.04,
				.54,
				.06,
				.08,
				.03,
				4,
				0
			],
			[
				"s",
				.15,
				.28,
				.5,
				.06,
				.1,
				.55,
				.05,
				.065,
				.03,
				4,
				0
			],
			[
				"e",
				.155,
				.31,
				.52,
				.09,
				.085,
				.07,
				.02,
				4,
				0
			]
		]
	}],
	paint: {
		head: [c(2, .24, 0, .3, .33), [
			2,
			"b",
			0,
			-.3,
			.45,
			.42,
			.26,
			.4,
			.12
		]],
		torso: [[
			2,
			"b",
			0,
			-.08,
			.4,
			.36,
			.5,
			.32,
			.08
		]]
	}
}, {
	gait: "walk",
	beat: 5,
	waddle: .2,
	web: 1,
	foot: 1.1,
	beak: o(-.11, .54, .1, .13),
	wing: {
		size: 1,
		wide: 1.1,
		at: [
			.53,
			.14,
			.12
		],
		tints: [
			0,
			0,
			0,
			0
		],
		off: .2,
		long: .8
	},
	tail: {
		at: [
			0,
			-.34,
			-.36
		],
		feathers: s(3, .18, .08),
		fan: [.25, .6],
		lift: [1.2, .4]
	}
}), f = l({
	coat: e("#b06a35", "#8a4d22", "#fff3e2", {
		extra: "#ff8a2b",
		nose: "#5a3a2c",
		bare: "#ff9a8a",
		iris: "#7a4a2c"
	}),
	tall: 1.92,
	torso: [[
		"e",
		0,
		-.03,
		0,
		.56,
		.5,
		.51
	], [
		"e",
		0,
		.24,
		.02,
		.5,
		.38,
		.46,
		.2
	]],
	paint: {
		head: [c(4, .18, -.08, .34, .4), [
			4,
			"b",
			0,
			-.35,
			.42,
			.42,
			.3,
			.44,
			.1
		]],
		torso: [[
			2,
			"b",
			0,
			-.14,
			.36,
			.4,
			.42,
			.42,
			.08
		], [
			4,
			"b",
			0,
			.3,
			.34,
			.36,
			.28,
			.4,
			.1
		]]
	}
}, {
	lean: .22,
	beak: o(-.12, .53, .075, .12),
	legs: 5,
	leg: [
		.12,
		.15,
		.034
	],
	foot: .9,
	wing: {
		size: 1.05,
		wide: 1.1,
		at: [
			.54,
			.16,
			.08
		],
		tints: [
			1,
			0,
			0,
			0
		],
		off: .12
	},
	tail: {
		at: [
			0,
			-.3,
			-.34
		],
		feathers: s(5, .42, .07, { tint: 1 }),
		fan: [.12, .6],
		lift: [1.05, .25]
	},
	beat: 5
}), p = l({
	coat: e("#a5673c", "#5e3520", "#fbeedd", {
		extra: "#d9b48c",
		nose: "#4b3530",
		bare: "#ff9f92",
		iris: "#6b442e"
	}),
	tall: 1.92,
	torso: [[
		"e",
		0,
		-.03,
		0,
		.56,
		.5,
		.51
	], [
		"e",
		0,
		.24,
		.02,
		.5,
		.38,
		.46,
		.2
	]],
	paint: {
		head: [
			[
				2,
				"b",
				0,
				-.2,
				.36,
				.62,
				.44,
				.42,
				.08
			],
			[
				2,
				"B",
				.42,
				-.08,
				.22,
				.24,
				.24,
				.34,
				.1
			],
			[
				1,
				"S",
				.3,
				.05,
				-.2,
				0,
				.03,
				.05,
				.03,
				.3
			],
			[
				2,
				"b",
				0,
				-.3,
				.5,
				.4,
				.2,
				.3,
				.12
			]
		],
		torso: [[
			4,
			"b",
			0,
			-.05,
			.36,
			.44,
			.52,
			.42,
			.08
		], [
			2,
			"b",
			0,
			-.2,
			.4,
			.3,
			.3,
			.36,
			.1
		]]
	}
}, {
	lean: .22,
	beak: o(-.12, .53, .085, .11),
	leg: [
		.12,
		.15,
		.034
	],
	foot: .9,
	wing: {
		size: 1.05,
		wide: 1.1,
		at: [
			.54,
			.16,
			.08
		],
		tints: [
			1,
			0,
			0,
			0
		],
		tip: 4,
		off: .12
	},
	tail: {
		at: [
			0,
			-.3,
			-.34
		],
		feathers: s(5, .4, .07, { tint: 1 }),
		fan: [.12, .6],
		lift: [1.05, .25]
	},
	beat: 5.5
}), m = l({
	coat: e("#a9744a", "#6b4327", "#fff0da", {
		extra: "#d79a5e",
		nose: "#ffb02e",
		bare: "#ffa08c",
		iris: "#ffab1f"
	}),
	tall: 2.06,
	torso: [[
		"e",
		0,
		-.02,
		0,
		.55,
		.49,
		.48
	], [
		"e",
		0,
		.24,
		0,
		.5,
		.37,
		.43,
		.2
	]],
	head: [[
		"S",
		.34,
		.36,
		.02,
		.48,
		.66,
		0,
		.13,
		.03,
		.1,
		1
	]],
	paint: {
		head: [c(2, .245, -.01, .27, .29), [
			1,
			"f",
			0,
			.5,
			0,
			.12,
			.09,
			.02
		]],
		torso: [[
			2,
			"b",
			0,
			-.02,
			.38,
			.36,
			.46,
			.36,
			.08
		], ...[
			[-.18, .12],
			[0, .12],
			[.18, .12],
			[-.1, 0],
			[.1, 0],
			[-.18, -.12],
			[0, -.12],
			[.18, -.12],
			[-.1, -.24],
			[.1, -.24]
		].map(([e, t]) => [
			4,
			"b",
			e,
			t,
			.42,
			.045,
			.032,
			.2,
			.25
		])]
	},
	face: t({
		eye: [
			.245,
			0,
			.175,
			.195
		],
		blush: [
			.45,
			-.24,
			.45
		]
	})
}, {
	crest: void 0,
	beak: {
		top: [[
			"e",
			0,
			-.13,
			.54,
			.065,
			.085,
			.08,
			.03,
			5,
			0
		], [
			"e",
			0,
			-.2,
			.575,
			.034,
			.05,
			.045,
			.05,
			5,
			0
		]],
		low: [[
			"e",
			0,
			-.18,
			.52,
			.05,
			.04,
			.055,
			.02,
			5,
			0
		], a(-.16, .52, .7)],
		hinge: [
			0,
			-.16,
			.48
		],
		gape: .6
	},
	wing: {
		size: 1.05,
		wide: 1.2,
		at: [
			.54,
			.16,
			.1
		],
		tints: [
			1,
			0,
			0,
			0
		],
		tip: 4,
		off: .2
	},
	beat: 3
}), h = l({
	coat: e("#34313f", "#1f1c29", "#fffaf4", {
		extra: "#ef3b32",
		nose: "#e88a3a",
		bare: "#ff9a90",
		iris: "#5c6bb0"
	}),
	tall: 2.02,
	head: [
		[
			"e",
			0,
			.3,
			-.03,
			.46,
			.33,
			.47,
			.1,
			4
		],
		[
			"s",
			0,
			.42,
			-.1,
			0,
			.66,
			-.5,
			.2,
			.03,
			.1,
			4
		],
		[
			"s",
			0,
			.36,
			-.2,
			0,
			.47,
			-.68,
			.2,
			.03,
			.05,
			4
		],
		[
			"s",
			0,
			.26,
			-.26,
			0,
			.27,
			-.7,
			.18,
			.03,
			.05,
			4
		]
	],
	paint: {
		head: [c(2, .3, -.06, .27, .28), [
			2,
			"b",
			0,
			-.34,
			.42,
			.36,
			.2,
			.36,
			.12
		]],
		torso: [[
			2,
			"b",
			0,
			-.04,
			.38,
			.33,
			.48,
			.32,
			.08
		]]
	}
}, {
	crest: void 0,
	lean: .12,
	beak: {
		top: [[
			"s",
			0,
			-.11,
			.48,
			0,
			-.12,
			.86,
			.075,
			.022,
			.03,
			5,
			0
		]],
		low: [[
			"s",
			0,
			-.15,
			.48,
			0,
			-.145,
			.8,
			.05,
			.016,
			.02,
			5,
			0
		], a(-.13, .55)],
		hinge: [
			0,
			-.14,
			.46
		],
		gape: .36
	},
	wing: {
		size: 1.05,
		wide: 1.05,
		at: [
			.51,
			.18,
			.1
		],
		tints: [
			1,
			0,
			0,
			0
		],
		tip: 2,
		off: .16
	},
	beat: 4.4
}), g = l({
	coat: e("#ee3a2c", "#2f6fd6", "#fff6ee", {
		extra: "#ffc02e",
		nose: "#3a3440",
		bare: "#ff9a90",
		iris: "#6b4a2e"
	}),
	tall: 2,
	torso: [[
		"e",
		0,
		-.05,
		0,
		.49,
		.49,
		.44
	], [
		"e",
		0,
		.24,
		0,
		.47,
		.36,
		.42,
		.2
	]],
	paint: {
		head: [c(2, .27, -.05, .24, .29)],
		torso: [[
			4,
			"b",
			0,
			-.36,
			.3,
			.26,
			.22,
			.34,
			.14
		]]
	}
}, {
	beak: {
		top: [[
			"e",
			0,
			-.07,
			.53,
			.125,
			.125,
			.13,
			.03,
			5,
			0
		], [
			"s",
			0,
			-.1,
			.62,
			0,
			-.27,
			.65,
			.085,
			.028,
			.06,
			5,
			0
		]],
		low: [[
			"e",
			0,
			-.2,
			.52,
			.085,
			.06,
			.075,
			.02,
			5,
			0
		], a(-.165, .53)],
		hinge: [
			0,
			-.17,
			.46
		],
		gape: .55
	},
	wing: {
		size: 1.1,
		wide: 1.1,
		at: [
			.5,
			.2,
			.1
		],
		tints: [
			1,
			4,
			0,
			0
		],
		off: .14
	},
	tail: {
		at: [
			0,
			-.36,
			-.3
		],
		feathers: [...s(5, .62, .07, { tint: 0 }), ...s(2, .44, .06, { tint: 1 })],
		fan: [.1, .55],
		lift: [.62, .15]
	},
	beat: 3.6
}), _ = l({
	coat: e("#35323e", "#1f1c26", "#fffaf2", {
		extra: "#ffb52e",
		nose: "#ff8a1f",
		bare: "#ff9a90",
		iris: "#4a5a9a"
	}),
	tall: 1.98,
	paint: {
		head: [c(2, .27, -.05, .25, .28), [
			2,
			"b",
			0,
			-.38,
			.42,
			.4,
			.24,
			.4,
			.1
		]],
		torso: [[
			2,
			"b",
			0,
			.12,
			.36,
			.33,
			.4,
			.34,
			.08
		]]
	}
}, {
	beak: {
		top: [
			[
				"e",
				0,
				-.05,
				.56,
				.14,
				.16,
				.2,
				.03,
				5,
				0
			],
			[
				"s",
				0,
				-.03,
				.66,
				0,
				-.1,
				.98,
				.145,
				.105,
				.05,
				5,
				0
			],
			[
				"e",
				0,
				-.17,
				1.05,
				.07,
				.09,
				.06,
				.05,
				5,
				0
			]
		],
		low: [[
			"s",
			0,
			-.17,
			.52,
			0,
			-.18,
			.92,
			.085,
			.055,
			.03,
			5,
			0
		], a(-.13, .66, 1.3)],
		paint: [[
			1,
			"b",
			0,
			-.17,
			1.12,
			.3,
			.3,
			.2,
			.03
		]],
		hinge: [
			0,
			-.14,
			.48
		],
		gape: .42
	},
	wing: {
		size: 1.05,
		wide: 1.1,
		at: [
			.51,
			.18,
			.1
		],
		tints: [
			1,
			0,
			0,
			0
		],
		off: .16
	},
	beat: 3.6
}), v = l({
	coat: e("#fffaf3", "#e9dfd6", "#ffffff", {
		nose: "#ff9a24",
		bare: "#ffa79c",
		iris: "#6b5040",
		extra: "#ffcf5a"
	}),
	tall: 1.94,
	turn: .25,
	torso: [[
		"e",
		0,
		-.04,
		0,
		.51,
		.52,
		.48
	], [
		"e",
		0,
		.24,
		.02,
		.45,
		.36,
		.42,
		.2
	]]
}, {
	high: .54,
	lean: .5,
	head: [
		0,
		.82,
		.2
	],
	hip: [
		.18,
		-.32,
		-.02
	],
	web: 1,
	foot: 1.15,
	waddle: .18,
	beak: {
		top: [[
			"e",
			0,
			-.12,
			.52,
			.13,
			.07,
			.14,
			.03,
			5,
			0
		], [
			"e",
			0,
			-.15,
			.68,
			.145,
			.042,
			.13,
			.07,
			5,
			0
		]],
		low: [[
			"e",
			0,
			-.185,
			.62,
			.118,
			.028,
			.16,
			.02,
			5,
			0
		], a(-.16, .62, 1.4)],
		hinge: [
			0,
			-.17,
			.48
		],
		gape: .5
	},
	wing: {
		size: 1.08,
		wide: 1.15,
		at: [
			.48,
			.16,
			.06
		],
		tints: [
			0,
			0,
			0,
			0
		],
		off: .18
	},
	tail: {
		at: [
			0,
			-.42,
			-.2
		],
		feathers: s(5, .3, .08, { curl: -.12 }),
		fan: [.2, .65],
		lift: [1.35, .35]
	},
	beat: 3.8
}), y = l({
	coat: e("#a9a7cf", "#4f4d74", "#d9d8ee", {
		nose: "#f0923a",
		bare: "#a978d6",
		extra: "#43c3a2",
		iris: "#e2783a"
	}),
	tall: 1.86,
	turn: .3,
	skull: r(.94),
	torso: [[
		"e",
		0,
		-.04,
		0,
		.45,
		.54,
		.44
	], [
		"e",
		0,
		.26,
		.02,
		.37,
		.34,
		.36,
		.2
	]],
	tail: {
		long: .075,
		thick: [
			.33,
			.29,
			.27
		],
		paint: [[
			3,
			"y",
			-1,
			.2,
			.03
		], [
			4,
			"y",
			.2,
			.36,
			.03
		]]
	},
	paint: { torso: [[
		2,
		"b",
		0,
		-.16,
		.36,
		.36,
		.4,
		.4,
		.1
	]] },
	face: t({
		eye: [
			.24,
			.03,
			.125,
			.145
		],
		blush: [
			.36,
			-.13,
			.4
		]
	})
}, {
	high: .56,
	lean: .62,
	head: [
		0,
		.8,
		.3
	],
	ball: [.46, .44],
	hip: [
		.17,
		-.34,
		-.04
	],
	neck: [
		[
			0,
			.1,
			.04
		],
		[
			0,
			.16,
			.06
		],
		[
			0,
			-.2,
			-.04
		],
		[
			0,
			-.14,
			-.04
		]
	],
	beak: {
		...o(-.08, .5, .07, .12),
		top: [[
			"e",
			0,
			-.08,
			.5,
			.07,
			.05,
			.13,
			.03,
			5,
			0
		], [
			"e",
			0,
			-.045,
			.51,
			.055,
			.035,
			.05,
			.02,
			2,
			0
		]]
	},
	crest: void 0,
	wing: {
		size: 1.15,
		wide: 1.1,
		at: [
			.44,
			.16,
			.06
		],
		tints: [
			2,
			2,
			0,
			0
		],
		tip: 1,
		off: .14
	},
	tail: {
		at: [
			0,
			-.44,
			-.18
		],
		feathers: s(7, .42, .075, { tip: 1 }),
		fan: [.14, .8],
		lift: [.3, .1]
	},
	beat: 3.8,
	waddle: .09
}), b = l({
	coat: e("#fffdf9", "#2f2630", "#ffffff", {
		nose: "#ff8f2a",
		extra: "#e8e2ea",
		bare: "#ffb3ab",
		iris: "#5a4a5a"
	}),
	tall: 2.35,
	wide: 1.9,
	turn: .55,
	skull: r(.62, 1.1),
	torso: [[
		"e",
		0,
		-.1,
		0,
		.46,
		.62,
		.42
	], [
		"e",
		0,
		.26,
		.04,
		.38,
		.34,
		.36,
		.2
	]],
	tail: {
		long: .22,
		thick: [
			.23,
			.135,
			.15
		]
	},
	face: t({
		eye: [
			.165,
			.03,
			.085,
			.1
		],
		blush: [
			.24,
			-.08,
			.4
		]
	})
}, {
	high: .46,
	lean: 1.2,
	head: [
		0,
		1.5,
		.52
	],
	reach: [
		0,
		.34,
		1.42
	],
	ball: [.32, .46],
	hip: [
		.17,
		-.24,
		-.06
	],
	leg: [
		.12,
		.14,
		.045
	],
	web: 1,
	foot: 1.1,
	neck: [
		[
			0,
			.24,
			.02
		],
		[
			0,
			.75,
			-.24
		],
		[
			0,
			-.06,
			-.14
		],
		[
			0,
			.5,
			-.62
		]
	],
	beak: {
		top: [
			[
				"e",
				0,
				-.05,
				.36,
				.085,
				.07,
				.16,
				.03,
				5,
				0
			],
			[
				"e",
				0,
				-.09,
				.5,
				.07,
				.036,
				.09,
				.06,
				5,
				0
			],
			[
				"e",
				0,
				.03,
				.31,
				.06,
				.05,
				.06,
				.03,
				1,
				0
			]
		],
		low: [[
			"e",
			0,
			-.105,
			.42,
			.06,
			.026,
			.14,
			.02,
			5,
			0
		], a(-.09, .42)],
		paint: [[
			1,
			"b",
			0,
			.02,
			.27,
			.2,
			.12,
			.14,
			.1
		]],
		hinge: [
			0,
			-.09,
			.3
		],
		gape: .5
	},
	crest: void 0,
	wing: {
		size: 1.45,
		wide: 1.15,
		at: [
			.46,
			.22,
			-.04
		],
		tints: [
			0,
			0,
			0,
			0
		],
		off: .1
	},
	tail: {
		at: [
			0,
			-.6,
			-.08
		],
		feathers: s(5, .32, .09, { curl: -.1 }),
		fan: [.2, .7],
		lift: [.95, .2]
	},
	beat: 2.4,
	waddle: .1
}), x = l({
	coat: e("#ff7fae", "#3a2c38", "#ffd3e2", {
		nose: "#ffe3e4",
		extra: "#ff5c97",
		bare: "#ff4f88",
		iris: "#6a3a4a"
	}),
	tall: 2.7,
	wide: 1.6,
	turn: .55,
	skull: r(.6, 1.05),
	torso: [[
		"e",
		0,
		-.04,
		0,
		.38,
		.5,
		.36
	], [
		"e",
		0,
		.22,
		.04,
		.32,
		.3,
		.3,
		.2
	]],
	tail: {
		long: .2,
		thick: [
			.19,
			.11,
			.125
		]
	},
	face: t({
		eye: [
			.165,
			.03,
			.085,
			.1
		],
		blush: [
			.24,
			-.08,
			.35
		]
	})
}, {
	high: 1.12,
	lean: .95,
	head: [
		0,
		1.24,
		.44
	],
	reach: [
		0,
		.3,
		1.34
	],
	ball: [.31, .38],
	hip: [
		.13,
		-.28,
		-.02
	],
	leg: [
		.42,
		.42,
		.034
	],
	legs: 1,
	web: 1,
	foot: .95,
	neck: [
		[
			0,
			.2,
			.04
		],
		[
			0,
			.6,
			.1
		],
		[
			0,
			-.06,
			-.12
		],
		[
			0,
			.42,
			-.62
		]
	],
	beak: {
		top: [[
			"s",
			0,
			-.03,
			.28,
			0,
			-.08,
			.45,
			.085,
			.07,
			.03,
			5,
			0
		], [
			"s",
			0,
			-.08,
			.45,
			0,
			-.22,
			.52,
			.07,
			.035,
			.04,
			5,
			0
		]],
		low: [[
			"s",
			0,
			-.1,
			.3,
			0,
			-.17,
			.43,
			.05,
			.045,
			.03,
			5,
			0
		], a(-.1, .36)],
		paint: [[
			1,
			"b",
			0,
			-.24,
			.52,
			.2,
			.15,
			.13,
			.08
		]],
		hinge: [
			0,
			-.08,
			.26
		],
		gape: .45
	},
	crest: void 0,
	wing: {
		size: 1.15,
		wide: 1.1,
		at: [
			.38,
			.18,
			-.04
		],
		tints: [
			1,
			4,
			0,
			0
		],
		off: .12
	},
	tail: {
		at: [
			0,
			-.46,
			-.1
		],
		feathers: s(5, .26, .075),
		fan: [.2, .6],
		lift: [.8, .15]
	},
	beat: 2.8,
	waddle: .04
}), S = l({
	coat: e("#3a3542", "#26222e", "#fffaf6", {
		nose: "#f7a24a",
		extra: "#ff9fb0",
		bare: "#ff8f9f",
		iris: "#6a4a3a"
	}),
	tall: 2.75,
	wide: 1.6,
	turn: .55,
	fur: [
		.012,
		.03,
		.01
	],
	skull: r(.62),
	head: [],
	torso: [[
		"e",
		0,
		-.06,
		0,
		.47,
		.54,
		.44
	], [
		"e",
		0,
		.22,
		.02,
		.36,
		.32,
		.36,
		.2
	]],
	tail: {
		long: .17,
		thick: [
			.19,
			.115,
			.13
		],
		tint: 4
	},
	paint: { head: [[
		4,
		"b",
		0,
		0,
		0,
		2,
		2,
		2
	]] },
	face: t({
		eye: [
			.165,
			.05,
			.095,
			.11
		],
		blush: [
			.25,
			-.08,
			.5
		]
	})
}, {
	high: 1.12,
	lean: 1,
	head: [
		0,
		1.28,
		.42
	],
	reach: [
		0,
		.8,
		1
	],
	ball: [.32, .46],
	hip: [
		.17,
		-.3,
		-.02
	],
	leg: [
		.4,
		.42,
		.055
	],
	legs: 4,
	foot: 1.2,
	neck: [
		[
			0,
			.24,
			.06
		],
		[
			0,
			.4,
			.1
		],
		[
			0,
			-.2,
			-.06
		],
		[
			0,
			-.42,
			-.02
		]
	],
	beak: {
		top: [[
			"e",
			0,
			-.07,
			.32,
			.1,
			.05,
			.15,
			.03,
			5,
			0
		]],
		low: [[
			"e",
			0,
			-.115,
			.31,
			.082,
			.028,
			.135,
			.02,
			5,
			0
		], a(-.09, .32)],
		hinge: [
			0,
			-.1,
			.22
		],
		gape: .55
	},
	crest: [
		[
			"s",
			0,
			-.04,
			0,
			0,
			.13,
			.03,
			.05,
			.026,
			.02,
			1
		],
		[
			"S",
			.04,
			-.04,
			0,
			.1,
			.1,
			0,
			.045,
			.024,
			.02,
			1
		],
		[
			"s",
			0,
			-.04,
			-.06,
			0,
			.1,
			-.11,
			.05,
			.026,
			.02,
			1
		]
	],
	crestAt: [
		0,
		.3,
		0
	],
	wing: {
		size: 1.05,
		wide: 1.35,
		at: [
			.46,
			.18,
			-.04
		],
		tints: [
			2,
			1,
			0,
			0
		],
		tip: 2,
		off: .14
	},
	tail: {
		at: [
			0,
			-.52,
			-.06
		],
		feathers: [...s(5, .36, .11, {
			tint: 2,
			curl: .12
		}), ...s(4, .28, .1, {
			tint: 2,
			curl: .14,
			up: .45
		})],
		fan: [.6, .95],
		lift: [1.15, .9]
	},
	gait: "walk",
	beat: 3,
	waddle: .03
}), C = l({
	coat: e("#2f6fe0", "#2e9a58", "#f6f4ff", {
		nose: "#f0a04a",
		extra: "#ffcb3a",
		bare: "#19b7b0",
		iris: "#5a4a3a"
	}),
	tall: 2.55,
	wide: 2.75,
	skull: r(.72),
	torso: [[
		"e",
		0,
		-.04,
		0,
		.36,
		.46,
		.34
	], [
		"e",
		0,
		.2,
		.02,
		.29,
		.32,
		.28,
		.2
	]],
	tail: {
		long: .13,
		thick: [
			.24,
			.17,
			.2
		]
	},
	paint: { head: [c(2, .2, 0, .15, .16)] },
	face: t({
		eye: [
			.19,
			.02,
			.105,
			.125
		],
		blush: [
			.29,
			-.11,
			.3
		]
	})
}, {
	high: .68,
	lean: .55,
	head: [
		0,
		1.14,
		.28
	],
	reach: [
		0,
		.4,
		.98
	],
	ball: [.38, .36],
	hip: [
		.13,
		-.32,
		0
	],
	leg: [
		.18,
		.2,
		.036
	],
	neck: [
		[
			0,
			.22,
			.02
		],
		[
			0,
			.34,
			.06
		],
		[
			0,
			-.22,
			-.06
		],
		[
			0,
			-.3,
			-.06
		]
	],
	beak: {
		top: [[
			"e",
			0,
			-.07,
			.37,
			.06,
			.045,
			.12,
			.03,
			5,
			0
		]],
		low: [[
			"e",
			0,
			-.105,
			.36,
			.046,
			.024,
			.1,
			.02,
			5,
			0
		], a(-.09, .36, .7)],
		hinge: [
			0,
			-.095,
			.29
		],
		gape: .55
	},
	crest: [
		-.16,
		-.055,
		.055,
		.16
	].flatMap((e) => [[
		"s",
		e * .2,
		-.05,
		0,
		e,
		.2 - Math.abs(e) * .3,
		-.02,
		.02,
		.017,
		.01,
		1,
		0
	], [
		"e",
		e * 1.08,
		.24 - Math.abs(e) * .3,
		-.02,
		.036,
		.042,
		.03,
		.01,
		3,
		0
	]]),
	crestAt: [
		0,
		.35,
		-.03
	],
	wing: {
		size: .95,
		wide: 1.05,
		at: [
			.36,
			.16,
			0
		],
		tints: [
			1,
			3,
			0,
			0
		],
		off: .14
	},
	tail: {
		at: [
			0,
			-.34,
			-.2
		],
		lift: [2.36, .3],
		fan: [1.72, .16],
		feathers: [...s(13, 1.5, .15, {
			tint: 1,
			eye: [
				4,
				0,
				3
			]
		}, .06), ...s(10, 1.08, .135, {
			tint: 1,
			eye: [
				4,
				0,
				3
			],
			up: .07
		}, .04)]
	},
	beat: 3,
	waddle: .05,
	gait: "walk"
}), ee = {
	chick: u,
	owl: m,
	penguin: d,
	duck: v,
	toucan: _,
	flamingo: x,
	parrot: g,
	robin: f,
	pigeon: y,
	rooster: l({
		coat: e("#fffaf0", "#1f7a63", "#fff1cf", {
			nose: "#ffb02e",
			extra: "#ee3a30",
			bare: "#ff9a88",
			iris: "#a5561e"
		}),
		tall: 2.2,
		wide: 1.9,
		turn: .45,
		skull: r(.86),
		torso: [[
			"e",
			0,
			-.04,
			0,
			.44,
			.5,
			.42
		], [
			"e",
			0,
			.22,
			.02,
			.37,
			.34,
			.36,
			.2
		]],
		tail: {
			long: .075,
			thick: [
				.33,
				.27,
				.27
			]
		},
		face: t({
			eye: [
				.225,
				.02,
				.115,
				.135
			],
			blush: [
				.35,
				-.13,
				.45
			]
		}),
		more: [{
			bone: "head",
			step: .017,
			blobs: [[
				"E",
				.05,
				-.29,
				.36,
				.062,
				.12,
				.06,
				.03,
				4,
				0
			]]
		}]
	}, {
		high: .64,
		lean: .6,
		head: [
			0,
			.88,
			.28
		],
		ball: [.44, .44],
		hip: [
			.17,
			-.34,
			-.02
		],
		leg: [
			.15,
			.19,
			.042
		],
		neck: [
			[
				0,
				.1,
				.04
			],
			[
				0,
				.2,
				.06
			],
			[
				0,
				-.18,
				-.04
			],
			[
				0,
				-.18,
				-.04
			]
		],
		beak: {
			top: [[
				"e",
				0,
				-.07,
				.45,
				.075,
				.06,
				.13,
				.03,
				5,
				0
			], [
				"e",
				0,
				-.1,
				.55,
				.035,
				.04,
				.045,
				.05,
				5,
				0
			]],
			low: [[
				"e",
				0,
				-.115,
				.43,
				.058,
				.03,
				.105,
				.02,
				5,
				0
			], a(-.095, .44)],
			hinge: [
				0,
				-.105,
				.36
			],
			gape: .55
		},
		crest: [
			[
				.16,
				.12,
				.09
			],
			[
				.04,
				.19,
				.105
			],
			[
				-.1,
				.17,
				.1
			],
			[
				-.22,
				.08,
				.08
			]
		].map(([e, t, n]) => [
			"e",
			0,
			t,
			e,
			.05,
			n * 1.15,
			n,
			.03,
			4,
			0
		]).concat([[
			"e",
			0,
			.03,
			-.02,
			.05,
			.08,
			.24,
			.04,
			4,
			0
		]]),
		crestAt: [
			0,
			.37,
			.02
		],
		wing: {
			size: 1.08,
			wide: 1.15,
			at: [
				.44,
				.22,
				-.04
			],
			tints: [
				2,
				0,
				0,
				0
			],
			off: .14
		},
		tail: {
			at: [
				0,
				-.42,
				-.14
			],
			lift: [2.35, 1],
			fan: [.34, .5],
			feathers: [
				[
					0,
					.3,
					1,
					.115,
					.62
				],
				[
					-.7,
					.14,
					1,
					.11,
					.62
				],
				[
					.7,
					.14,
					1,
					.11,
					.62
				],
				[
					-.35,
					-.1,
					.95,
					.11,
					.55
				],
				[
					.35,
					-.1,
					.95,
					.11,
					.55
				],
				[
					-.9,
					-.33,
					.84,
					.105,
					.5
				],
				[
					.9,
					-.33,
					.84,
					.105,
					.5
				],
				[
					-.4,
					-.6,
					.66,
					.1,
					.36
				],
				[
					.4,
					-.6,
					.66,
					.1,
					.36
				]
			].map(([e, t, n, r, i]) => ({
				side: e,
				up: t,
				long: n,
				wide: r,
				curl: i,
				tint: 1,
				blade: 1
			}))
		},
		gait: "walk",
		beat: 3.6,
		waddle: .06
	}),
	peacock: C,
	swan: b,
	pelican: l({
		coat: e("#fffaf2", "#5a5266", "#fff0dc", {
			nose: "#ff9a3a",
			extra: "#ffcf4a",
			bare: "#ffa79c",
			iris: "#5a5a8a"
		}),
		tall: 2.14,
		wide: 1.7,
		turn: .45,
		skull: r(.8),
		torso: [[
			"e",
			0,
			-.04,
			0,
			.45,
			.52,
			.43
		], [
			"e",
			0,
			.22,
			.02,
			.36,
			.32,
			.35,
			.2
		]],
		tail: {
			long: .11,
			thick: [
				.28,
				.19,
				.22
			]
		},
		face: t({
			eye: [
				.205,
				.05,
				.11,
				.13
			],
			blush: [
				.31,
				-.1,
				.45
			]
		})
	}, {
		high: .6,
		lean: .75,
		head: [
			0,
			1.05,
			.26
		],
		reach: [
			0,
			.5,
			.86
		],
		ball: [.4, .44],
		hip: [
			.17,
			-.32,
			-.04
		],
		web: 1,
		foot: 1.15,
		waddle: .15,
		neck: [
			[
				0,
				.16,
				.02
			],
			[
				0,
				.36,
				.16
			],
			[
				0,
				-.14,
				-.12
			],
			[
				0,
				-.2,
				-.24
			]
		],
		beak: {
			top: [[
				"s",
				0,
				-.05,
				.34,
				0,
				-.17,
				.98,
				.105,
				.05,
				.03,
				5,
				0
			], [
				"e",
				0,
				-.2,
				1.01,
				.045,
				.05,
				.04,
				.03,
				0,
				0
			]],
			low: [
				[
					"s",
					0,
					-.13,
					.32,
					0,
					-.21,
					.93,
					.075,
					.034,
					.03,
					4,
					0
				],
				[
					"e",
					0,
					-.24,
					.54,
					.105,
					.14,
					.24,
					.08,
					4,
					0
				],
				a(-.11, .55, 1.4)
			],
			hinge: [
				0,
				-.11,
				.3
			],
			gape: .36
		},
		crestAt: [
			0,
			.38,
			-.1
		],
		wing: {
			size: 1.25,
			wide: 1.12,
			at: [
				.44,
				.22,
				-.04
			],
			tints: [
				1,
				0,
				0,
				0
			],
			off: .12
		},
		tail: {
			at: [
				0,
				-.48,
				-.12
			],
			feathers: s(5, .26, .085),
			fan: [.25, .7],
			lift: [.75, .15]
		},
		beat: 2.7
	}),
	hummingbird: l({
		coat: e("#2fae66", "#3f8fe0", "#fff4ee", {
			nose: "#3a3344",
			extra: "#ff5f93",
			bare: "#ff6f9f",
			iris: "#4a4a8a"
		}),
		tall: 1.95,
		wide: 2,
		turn: .35,
		skull: r(1),
		torso: [[
			"e",
			0,
			-.06,
			0,
			.35,
			.46,
			.33
		], [
			"e",
			0,
			.22,
			.02,
			.35,
			.32,
			.33,
			.2
		]],
		paint: {
			head: [[
				4,
				"b",
				0,
				-.42,
				.34,
				.38,
				.28,
				.4,
				.1
			]],
			torso: [[
				2,
				"b",
				0,
				-.14,
				.3,
				.27,
				.4,
				.28,
				.1
			], [
				4,
				"b",
				0,
				.32,
				.28,
				.32,
				.26,
				.34,
				.12
			]]
		},
		face: t({
			eye: [
				.245,
				.02,
				.135,
				.155
			],
			blush: [
				.38,
				-.15,
				.12
			]
		})
	}, {
		high: .56,
		lean: .3,
		head: [
			0,
			.76,
			.12
		],
		ball: [.5, .33],
		hip: [
			.12,
			-.36,
			0
		],
		leg: [
			.09,
			.12,
			.026
		],
		foot: .7,
		beak: {
			top: [[
				"s",
				0,
				-.06,
				.46,
				0,
				-.03,
				1.12,
				.045,
				.014,
				.02,
				5,
				0
			]],
			low: [[
				"s",
				0,
				-.085,
				.46,
				0,
				-.05,
				1.04,
				.028,
				.011,
				.02,
				5,
				0
			]],
			hinge: [
				0,
				-.08,
				.44
			],
			gape: .2
		},
		crestAt: [
			0,
			.48,
			-.04
		],
		wing: {
			size: 1.15,
			wide: .92,
			at: [
				.4,
				.16,
				.05
			],
			tints: [
				1,
				1,
				0,
				0
			],
			off: .14,
			long: 1.15
		},
		tail: {
			at: [
				0,
				-.4,
				-.18
			],
			feathers: [...s(5, .5, .07, { tint: 0 }, -.2), ...s(2, .4, .06, { tint: 1 })],
			fan: [.2, .7],
			lift: [.45, .05]
		},
		gait: "hover",
		beat: 8
	}),
	ostrich: S,
	woodpecker: h,
	sparrow: p
}, w = (e, t = 0, n = 1) => e < t ? t : e > n ? n : e, T = (e, t, n) => {
	let r = w((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, E = (e, t, n) => e + (t - e) * n, D = (e, t, n = 0) => Math.sqrt(e * e + t * t + n * n), O = (e, t, n) => {
	let r = Math.max(n - Math.abs(e - t), 0) / n;
	return Math.min(e, t) - r * r * n * .25;
}, k = (e, t, n) => -O(-e, -t, n), A = (e, t, n, r, i) => {
	let [a, o, s] = [
		(e - r[0]) / i[0],
		(t - r[1]) / i[1],
		(n - r[2]) / i[2]
	], c = D(a, o, s), l = D(a / i[0], o / i[1], s / i[2]);
	return l < 1e-6 ? -Math.min(i[0], i[1], i[2]) : c * (c - 1) / l;
}, j = (e, t, n, r, i, a, o) => {
	let [s, c, l] = [
		i[0] - r[0],
		i[1] - r[1],
		i[2] - r[2]
	], [u, d, f, p] = [
		e - r[0],
		t - r[1],
		n - r[2],
		s * s + c * c + l * l
	], m = (u * s + d * c + f * l) / p, h = (a - o) * (a - o) / p;
	return h > 1e-4 && (m -= (a - o) / p * Math.sqrt(Math.max(0, u * u + d * d + f * f - m * m * p) / Math.max(.1, 1 - h))), m = w(m), Math.sqrt((e - r[0] - m * s) ** 2 + (t - r[1] - m * c) ** 2 + (n - r[2] - m * l) ** 2) - (a + (o - a) * m);
}, M = (e, t, n, r, i, a, o = .02) => {
	let [s, c] = [r[0] - n[0], r[1] - n[1]], l = w(((e - n[0]) * s + (t - n[1]) * c) / (s * s + c * c));
	return 1 - T(-o, o, D(e - n[0] - l * s, t - n[1] - l * c) - (i + (a - i) * l));
}, N = .12, P = 4;
function* F(e, t, n, r) {
	let [i, a, o] = [
		0,
		1,
		2
	].map((e) => Math.ceil((n[e] - t[e]) / r / P) * P + 1), s = new Float32Array(i * a * o).fill(1e3), c = (e, t, n) => e + i * (t + a * n), l = (e, t, n, r) => {
		let i = e[0].at(t, n, r);
		for (let a = 1; a < e.length; a++) i = O(i, e[a].at(t, n, r), e[a].k);
		return i;
	}, u = P * r * Math.sqrt(3) / 2, d = [];
	for (let n = 0; n < o - 1; n += P) for (let o = 0; o < a - 1; o += P) for (let a = 0; a < i - 1; a += P) {
		let [i, f, p] = [
			t[0] + (a + P / 2) * r,
			t[1] + (o + P / 2) * r,
			t[2] + (n + P / 2) * r
		], m = e.map((e) => e.at(i, f, p)), h = Math.min(...m);
		if (h > u * 1.4 || l(e, i, f, p) < -u * 1.8) continue;
		let g = e.filter((e, t) => m[t] < Math.max(h, 0) + u * 2 + e.k);
		d.push([
			a,
			o,
			n,
			g,
			e.filter((e, t) => m[t] < u + .27)
		]), d.length % 24 == 0 && (yield);
		for (let e = n; e <= n + P; e++) for (let n = o; n <= o + P; n++) for (let i = a; i <= a + P; i++) {
			let a = c(i, n, e);
			s[a] === 1e3 && (s[a] = l(g, t[0] + i * r, t[1] + n * r, t[2] + e * r));
		}
	}
	let f = /* @__PURE__ */ new Map(), p = [], m = [], h = [
		[0, 1],
		[2, 3],
		[4, 5],
		[6, 7],
		[0, 2],
		[1, 3],
		[4, 6],
		[5, 7],
		[0, 4],
		[1, 5],
		[2, 6],
		[3, 7]
	], g = /* @__PURE__ */ new Float32Array(8), _ = 0;
	for (let [e, n, i, a, o] of d) for (let l = i; l < i + P; l++) for (let i = n; i < n + P; i++) for (let n = e; n < e + P; n++) {
		++_ % 8e3 == 0 && (yield);
		let e = 0;
		for (let t = 0; t < 8; t++) (g[t] = s[c(n + (t & 1), i + (t >> 1 & 1), l + (t >> 2))]) < 0 && e++;
		if (!e || e === 8) continue;
		let [u, d, v, y] = [
			0,
			0,
			0,
			0
		];
		for (let [e, t] of h) if (g[e] < 0 != g[t] < 0) {
			let n = g[e] / (g[e] - g[t]);
			u += E(e & 1, t & 1, n), d += E(e >> 1 & 1, t >> 1 & 1, n), v += E(e >> 2, t >> 2, n), y++;
		}
		f.set(c(n, i, l), m.length), p.push(t[0] + (n + u / y) * r, t[1] + (i + d / y) * r, t[2] + (l + v / y) * r), m.push([a, o]);
	}
	let v = [], y = (e, t, n, r, i) => {
		e !== void 0 && t !== void 0 && n !== void 0 && r !== void 0 && (i ? v.push(e, t, n, e, n, r) : v.push(e, n, t, e, r, n));
	};
	for (let e of f.keys()) {
		++_ % 4e3 == 0 && (yield);
		let [t, n, r] = [
			e % i,
			Math.floor(e / i) % a,
			Math.floor(e / i / a)
		], o = s[e] < 0, l = (e, i, a) => f.get(c(t - e, n - i, r - a));
		o !== s[c(t + 1, n, r)] < 0 && y(l(0, 0, 0), l(0, 1, 0), l(0, 1, 1), l(0, 0, 1), o), o !== s[c(t, n + 1, r)] < 0 && y(l(0, 0, 0), l(0, 0, 1), l(1, 0, 1), l(1, 0, 0), o), o !== s[c(t, n, r + 1)] < 0 && y(l(0, 0, 0), l(1, 0, 0), l(1, 1, 0), l(0, 1, 0), o);
	}
	let b = m.length, x = new ArrayBuffer(b * 32), [S, C, ee] = [
		new Float32Array(x),
		new Int8Array(x),
		new Uint8Array(x)
	], T = r * .35;
	for (let e = 0; e < b; e++) {
		e % 96 == 95 && (yield);
		let [t, n] = m[e], [i, a, o] = [
			p[e * 3],
			p[e * 3 + 1],
			p[e * 3 + 2]
		], [s, c, u] = [
			0,
			0,
			0
		];
		for (let e = 0; e < 2; e++) {
			let [n, d, f, p] = [
				l(t, i + T, a - T, o - T),
				l(t, i - T, a - T, o + T),
				l(t, i - T, a + T, o - T),
				l(t, i + T, a + T, o + T)
			];
			[s, c, u] = [
				n - d - f + p,
				f - n - d + p,
				d - n - f + p
			];
			let m = D(s, c, u) || 1;
			if ([s, c, u] = [
				s / m,
				c / m,
				u / m
			], e) break;
			let h = w((n + d + f + p) / 4 / Math.max(m / (4 * T), .4), -r * .5, r * .5);
			[i, a, o] = [
				i - s * h,
				a - c * h,
				o - u * h
			];
		}
		let d = t.map((e) => e.at(i, a, o)), f = Math.min(...d), h = [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		], g = /* @__PURE__ */ new Map(), [_, v] = [0, 0];
		t.forEach((e, t) => {
			let [n, r] = [Math.exp((f - d[t]) / .012), Math.exp((f - d[t]) / (.02 + e.k * .35))];
			if (n > .004) {
				let t = e.skin(i, a, o), r = D(...t.way) || 1;
				[
					...t.marks,
					t.fur,
					...t.way.map((e) => e / r),
					t.extra ?? 0
				].forEach((e, t) => h[t] += e * n), _ += n;
			}
			if (r > .01) for (let [t, n] of e.bones(i, a, o)) g.set(t, (g.get(t) ?? 0) + n * r), v += n * r;
		});
		let y = 0;
		for (let e of [
			.06,
			.14,
			.26
		]) y += w(l(n.length ? n : t, i + s * e, a + c * e, o + u * e) / e);
		let b = e * 32;
		S.set([
			i,
			a,
			o
		], b / 4), C.set([
			s * 127,
			c * 127,
			u * 127,
			w(h[7] / _, -1, 1) * 127
		], b + 12);
		for (let e = 0; e < 3; e++) ee[b + 16 + e] = Math.round(w(h[e] / _) * 255);
		ee[b + 19] = Math.round(w(h[3] / _ / N) * 255);
		let x = D(h[4], h[5], h[6]) || 1;
		for (let e = 0; e < 3; e++) C[b + 20 + e] = Math.round(h[4 + e] / x * 127);
		C[b + 23] = Math.round(y / 3 * 127);
		let E = [...g].sort((e, t) => t[1] - e[1]).slice(0, 4), O = E.reduce((e, [, t]) => e + t, 0) || v || 1;
		E.forEach(([e, t], n) => (ee[b + 24 + n] = e, ee[b + 28 + n] = Math.round(t / O * 255)));
	}
	return {
		corners: x,
		tris: Uint32Array.from(v),
		count: b
	};
}
function I({ corners: e, tris: t, count: n }, r) {
	let i = e.slice(0), [a, o, s] = [
		new Float32Array(i),
		new Int8Array(i),
		new Uint8Array(i)
	];
	for (let e = 0; e < n; e++) {
		let t = e * 32;
		a[t / 4] *= -1, o[t + 12] *= -1, o[t + 20] *= -1;
		for (let e = 0; e < 4; e++) s[t + 28 + e] && (s[t + 24 + e] += r);
	}
	return {
		corners: i,
		tris: t.map((e, n) => t[n % 3 ? n + (n % 3 == 1 ? 1 : -1) : n]),
		count: n
	};
}
var L = .058;
function* R(e, t, n) {
	let r = t.map((e) => Math.floor(e / L) - 1), [i, a, o] = n.map((e, t) => Math.ceil(e / L) + 1 - r[t]), s = new Uint8Array(i * a * o), c = (e, t, n) => e + i * (t + a * n), l = (e, t) => (r[t] + e + .5) * L;
	for (let t = 0; t < o; t++) {
		for (let n = 0; n < a; n++) for (let r = 0; r < i; r++) {
			let [i, a, o] = [
				l(r, 0),
				l(n, 1),
				l(t, 2)
			], u = e[0].at(i, a, o);
			for (let t = 1; t < e.length; t++) u = Math.min(u, e[t].at(i, a, o));
			u < .00696 && (s[c(r, n, t)] = 1);
		}
		yield;
	}
	let [u, d, f] = [
		[],
		[],
		[]
	], p = [
		[
			1,
			0,
			0
		],
		[
			-1,
			0,
			0
		],
		[
			0,
			1,
			0
		],
		[
			0,
			-1,
			0
		],
		[
			0,
			0,
			1
		],
		[
			0,
			0,
			-1
		]
	];
	for (let t = 1; t < o - 1; t++) for (let n = 1; n < a - 1; n++) for (let r = 1; r < i - 1; r++) {
		if (!s[c(r, n, t)]) continue;
		let i = p.filter(([e, i, a]) => !s[c(r + e, n + i, t + a)]);
		if (!i.length) continue;
		let [a, o, m] = [
			l(r, 0),
			l(n, 1),
			l(t, 2)
		], h = e[0];
		for (let t of e) t.at(a, o, m) < h.at(a, o, m) && (h = t);
		let g = h.skin(a, o, m), [_] = h.bones(a, o, m).reduce((e, t) => t[1] > e[1] ? t : e);
		for (let [e, t, n] of i) {
			let r = u.length / 3, i = e ? [
				0,
				1,
				0
			] : [
				1,
				0,
				0
			], s = n ? [
				0,
				1,
				0
			] : [
				0,
				0,
				1
			];
			for (let [r, c] of [
				[-1, -1],
				[1, -1],
				[1, 1],
				[-1, 1]
			]) u.push(...[
				a,
				o,
				m
			].map((a, o) => a + ([
				e,
				t,
				n
			][o] + i[o] * r + s[o] * c) * L * .5)), d.push([
				e * 127,
				t * 127,
				n * 127,
				w(g.extra ?? 0, -1, 1) * 127,
				...g.marks.map((e) => Math.round(w(e) * 255)),
				0,
				0,
				-127,
				0,
				127,
				_,
				0,
				0,
				0,
				255,
				0,
				0,
				0
			]);
			let c = (i[1] * s[2] - i[2] * s[1]) * e + (i[2] * s[0] - i[0] * s[2]) * t + (i[0] * s[1] - i[1] * s[0]) * n > 0;
			f.push(...c ? [
				r,
				r + 1,
				r + 2,
				r,
				r + 2,
				r + 3
			] : [
				r,
				r + 2,
				r + 1,
				r,
				r + 3,
				r + 2
			]);
		}
	}
	let m = d.length, h = new ArrayBuffer(m * 32), [g, _] = [new Float32Array(h), new Uint8Array(h)];
	for (let e = 0; e < m; e++) g.set(u.slice(e * 3, e * 3 + 3), e * 32 / 4), _.set(d[e].map((e) => e & 255), e * 32 + 12);
	return {
		corners: h,
		tris: Uint32Array.from(f),
		count: m
	};
}
function z(e) {
	let t = e.reduce((e, t) => e + t.count, 0), n = new Uint8Array(t * 32), r = new Uint32Array(e.reduce((e, t) => e + t.tris.length, 0)), [i, a] = [0, 0];
	for (let t of e) {
		n.set(new Uint8Array(t.corners), i * 32);
		for (let e of t.tris) r[a++] = e + i;
		i += t.count;
	}
	return {
		corners: n.buffer,
		tris: r,
		count: t
	};
}
// src/lib/pets/shapes.ts
var B = Math.max, te = (e, t, n, r) => {
	let i = [];
	for (let a = 0; a < n; a++) {
		let o = (a ? T(-r, r, t - a) : 1) * (a < n - 1 ? 1 - T(-r, r, t - a - 1) : 1);
		o > .002 && i.push([e + a, o]);
	}
	return i;
}, ne = (e) => e !== e.toLowerCase(), V = (e) => Array.from({ length: e }, (t, n) => {
	let r = 1 - (n + .5) * 2 / e, i = Math.sqrt(1 - r * r);
	return [
		Math.cos(n * 2.39996) * i,
		r,
		Math.sin(n * 2.39996) * i
	];
}), H = (e, t) => [0, 1].map((n) => [
	0,
	1,
	2
].map((r) => n ? Math.max(...e.map((e) => e[r])) + t : Math.min(...e.map((e) => e[r])) - t));
function re([e, ...t]) {
	let n = ne(e), r = (e) => n ? [...e, ...e.map(([e, t, n]) => [
		-e,
		t,
		n
	])] : e, [i, a] = [t.slice(0, 3), t.slice(3, 6)];
	switch (e.toLowerCase()) {
		case "e": {
			let [e, o] = H(r([[
				i[0] - a[0],
				i[1] - a[1],
				i[2] - a[2]
			], [
				i[0] + a[0],
				i[1] + a[1],
				i[2] + a[2]
			]]), 0);
			return [{
				at: (e, t, r) => A(n ? Math.abs(e) : e, t, r, i, a),
				k: t[6] ?? .1,
				tint: t[7] ?? 0,
				fur: t[8] ?? -1,
				low: e,
				high: o
			}];
		}
		case "s": {
			let [e, o] = H(r([i, a]), Math.max(t[6], t[7]));
			return [{
				at: (e, r, o) => j(n ? Math.abs(e) : e, r, o, i, a, t[6], t[7]),
				k: t[8] ?? .05,
				tint: t[9] ?? 0,
				fur: t[10] ?? -1,
				low: e,
				high: o
			}];
		}
		case "o": {
			let [e, n] = H([[
				i[0] - t[3],
				i[1] - t[5] + t[4],
				i[2] - t[3]
			], [
				i[0] + t[3],
				i[1] + t[5] - t[4],
				i[2] + t[3]
			]], t[4]);
			return [{
				at: (e, n, r) => D(D(e - i[0], r - i[2]) - t[3], (n - i[1]) * t[4] / t[5]) - t[4],
				k: t[6] ?? .03,
				tint: t[7] ?? 0,
				fur: t[8] ?? -1,
				low: e,
				high: n
			}];
		}
		case "q": {
			let [e, n, r, o, s, c = 0, l = .4, u = .3, d = -1] = t.slice(6);
			return V(e).filter((e) => e[2] < u && e[1] > d).map((e) => {
				let t = [
					i[0] + e[0] * a[0],
					i[1] + e[1] * a[1],
					i[2] + e[2] * a[2]
				], u = [
					e[0] / a[0],
					e[1] / a[1] - l * (1.2 - e[1]) * 1.6,
					e[2] / a[2] - .35 * l
				], d = D(u[0], u[1], u[2]) / n, f = [
					t[0] + u[0] / d,
					t[1] + u[1] / d,
					t[2] + u[2] / d
				], [p, m] = H([t, f], r);
				return {
					at: (e, n, i) => j(e, n, i, t, f, r, r * .22),
					k: o,
					tint: s,
					fur: c,
					low: p,
					high: m
				};
			});
		}
		default: {
			let [e, n, r, o, s = 0, c = 2, l = -1] = t.slice(6);
			return V(e).filter((e) => e[2] < c && e[1] > l).map((e) => {
				let t = [
					i[0] + e[0] * a[0],
					i[1] + e[1] * a[1],
					i[2] + e[2] * a[2]
				], [c, l] = H([t], n);
				return {
					at: (e, r, i) => D(e - t[0], r - t[1], i - t[2]) - n,
					k: r,
					tint: o,
					fur: s,
					low: c,
					high: l
				};
			});
		}
	}
}
var U = (e, t, n) => {
	if (!(n <= 0)) for (let r = 0; r < 4; r++) e[r] = E(e[r], t === r + 1 ? 1 : t === 5 && r === 3 ? -1 : 0, n);
};
function ie([, e, ...t], n, r, i) {
	let a = ne(e) ? Math.abs(n) : n;
	switch (e.toLowerCase()) {
		case "b": {
			let e = t[6] ?? .12;
			return T(1 + e, 1 - e, D((a - t[0]) / t[3], (r - t[1]) / t[4], (i - t[2]) / t[5]));
		}
		case "y": {
			let e = r + (t[3] ?? .005) * Math.sin(Math.atan2(n, i) * 9);
			return T(t[0] - t[2], t[0] + t[2], e) * T(t[1] + t[2], t[1] - t[2], e);
		}
		case "m": {
			let [e, a, o, s, c] = t, l = Math.abs(n), u = e * Math.sqrt(w(1 - ((r - a) / o) ** 2)) + .03 * Math.sin(r * 60), d = T(a + .13, a - .01, r) * T(e + .16, e + .04, l), f = s > 0 ? T(.03, -.02, l - s * T(c - .04, a + .21, r)) * T(c, c - .11, r) : 0;
			return T(.05, .3, i) * B(T(.05, -.05, l - u) * T(a + o + .065, a + o - .015, r), f, d);
		}
		case "t": {
			let [e, a] = [D(i - t[0], r - t[1]), Math.atan2(r - t[1], i - t[0]) / (Math.PI * 2)], o = Math.abs(((e / t[2] - a) % 1 + 1) % 1 - .5) * t[2];
			return T(t[3] + .012, t[3] - .012, o) * T(t[4], t[4] - .04, e) * T(.06, .12, Math.abs(n));
		}
		case "f": return M(a, r, [t[0], t[1]], [t[2], t[3]], t[4], t[5], t[6] ?? .025) * T(.05, .15, i);
		case "h": return M(a, r, [t[0], t[1]], [t[2], t[3]], t[4], t[5], t[6] ?? .025) * T(-.2, -.26, i);
		case "s": return M(i, r, [t[0], t[1]], [t[2], t[3]], t[4], t[5], t[6] ?? .025) * T(t[7] ?? .02, (t[7] ?? .02) + .09, a);
		case "c": {
			let e = Math.atan2(r, i);
			return e < -1.2 && (e += Math.PI * 2), M(a, e, [t[0], t[1]], [t[2], t[3]], t[4], t[5], t[6] ?? .03) * (t[1] > 1.6 ? T(0, -.12, i) : 1);
		}
		default: return M(Math.abs(Math.atan2(n, -i)) * (ne(e) ? 1 : Math.sign(n) || 1), r, [t[0], t[1]], [t[2], t[3]], t[4], t[5], t[6] ?? .022);
	}
}
function W(e, t, n, r, i, a) {
	let [o, s] = [e.filter(([e]) => !/[qw]/i.test(e)).flatMap(re), e.filter(([e]) => /[qw]/i.test(e)).flatMap(re)], c = (e, t, n) => {
		let r = o[0].at(e, t, n);
		for (let i = 1; i < o.length; i++) r = O(r, o[i].at(e, t, n), o[i].k);
		return r;
	}, l = (e) => (n, r, o) => {
		let s = [
			0,
			0,
			0,
			0
		], c = -1;
		if (e.length > 1) {
			let t = e.map((e) => e.at(n, r, o)), i = Math.min(...t), [a, l, u] = [
				0,
				0,
				0
			];
			t.forEach((t, n) => {
				let r = Math.exp((i - t) / .012);
				if (r < .004) return;
				a += r;
				let { tint: o } = e[n];
				o && (s[o === 5 ? 3 : o - 1] += o === 5 ? -r : r), e[n].fur >= 0 && (l += r * e[n].fur, u += r);
			});
			for (let e = 0; e < 4; e++) s[e] /= a;
			u > a / 2 && (c = l / u);
		} else U(s, e[0].tint, 1), c = e[0].fur;
		for (let e of t) e[1] !== "keep" && U(s, e[0], ie(e, n, r, o));
		return {
			marks: [
				s[0],
				s[1],
				s[2]
			],
			extra: s[3],
			fur: c >= 0 ? c : i(n, r, o, s),
			way: a(n, r, o, s)
		};
	}, u = [...o, ...s], [d] = H(u.map((e) => e.low), .07), [, f] = H(u.map((e) => e.high), .07);
	return {
		low: d,
		high: f,
		step: n,
		parts: [{
			at: c,
			k: .01,
			skin: l(o),
			bones: r
		}, ...s.map((e) => ({
			at: e.at,
			k: e.k,
			skin: l([e]),
			bones: r
		}))]
	};
}
// src/lib/pets/bird.ts
var G = {
	jaw: 3,
	crest: 4,
	star: 24,
	branch: 25,
	quill: 27,
	tail: 71
}, K = [
	.15,
	.2,
	.15
];
function ae(e, t, n, r) {
	let i = r ? Math.max(e.wide, .062) : e.wide, a = r ? .034 : .019, { long: o, curl: s = 0 } = e, c = (t, n, r) => {
		let [c, l] = e.blade ? [r + s * Math.max(0, -n / o) ** 2, t] : [t, r], u = -n / o, d = l + (e.blade ? 0 : s * Math.max(0, u) ** 2) + .16 * Math.abs(c), f = Math.sqrt(1 + (2 * s * Math.max(0, u)) ** 2 / o ** 2), p = j(c, n, 0, [
			0,
			-.02,
			0
		], [
			0,
			-(o - i),
			0
		], i * .5, i) / (e.blade ? f : 1), m = c / i;
		return k(p, Math.abs(d) - a * (e.blade ? 1.5 : f) * (1.1 - .35 * m * m), .02) / (e.blade ? 1 : f);
	}, l = (t, n) => {
		let r = [
			0,
			0,
			0,
			0
		];
		if (U(r, e.tint ?? 0, 1), e.tip !== void 0 && U(r, e.tip, T(o * .82, o * .87, -n + .35 * Math.abs(t))), e.eye) {
			let a = D(t / i, (n + o - i * 1.05) / (i * 1.15));
			U(r, e.eye[0], T(.92, .84, a)), U(r, e.eye[1], T(.66, .58, a)), U(r, e.eye[2], T(.36, .28, a));
		}
		return {
			marks: [
				r[0],
				r[1],
				r[2]
			],
			extra: r[3],
			fur: .006,
			way: [
				Math.sign(t) * .5,
				-1,
				0
			]
		};
	}, u = .05 + .16 * i;
	return e.blade ? {
		low: [
			-.07,
			-o - .03,
			-i - .03 - Math.max(0, s)
		],
		high: [
			.07,
			i * .5 + .05,
			i + .03 - Math.min(0, s)
		],
		step: n,
		parts: [{
			at: c,
			k: .01,
			skin: l,
			bones: () => [[t, 1]]
		}]
	} : {
		low: [
			-i - .03,
			-o - .03,
			-u - Math.max(0, s)
		],
		high: [
			i + .03,
			i * .5 + .05,
			u - Math.min(0, s)
		],
		step: n,
		parts: [{
			at: c,
			k: .01,
			skin: l,
			bones: () => [[t, 1]]
		}]
	};
}
function oe({ wing: { size: e, wide: t, tints: n, tip: r, long: i = 1 } }) {
	let a = [];
	for (let o = 0; o < 7; o++) a.push({
		side: 0,
		long: e * i * [
			.4,
			.45,
			.5,
			.54,
			.56,
			.55,
			.5
		][o],
		wide: e * t * (.072 - .002 * o),
		curl: .03,
		tint: n[0],
		tip: r
	});
	for (let i = 0; i < 6; i++) a.push({
		side: 0,
		long: e * (.36 + .012 * i),
		wide: e * t * .078,
		curl: .03,
		tint: n[1],
		tip: r
	});
	for (let r = 0; r < 8; r++) a.push({
		side: 0,
		long: e * (r < 5 ? .22 : .23 + .015 * (r - 5)),
		wide: e * t * .07,
		tint: n[2]
	});
	return a;
}
var se = (e, t, n) => [
	[
		"e",
		0,
		.01,
		0,
		.055 * e,
		.05 * e,
		.055 * e,
		.03,
		n,
		0
	],
	...[
		[-.62, .17],
		[0, .2],
		[.62, .17]
	].map(([t, r]) => [
		"s",
		0,
		0,
		.02 * e,
		Math.sin(t) * r * e,
		-.012,
		Math.cos(t) * r * e,
		.034 * e,
		.03 * e,
		.025,
		n,
		0
	]),
	[
		"s",
		0,
		0,
		0,
		0,
		-.01,
		-.1 * e,
		.032 * e,
		.024 * e,
		.025,
		n,
		0
	],
	...t ? [[
		"e",
		0,
		-.008,
		.1 * e,
		.1 * e,
		.022,
		.09 * e,
		.03,
		n,
		0
	]] : []
];
function* ce(e, t) {
	let n = e.bird, r = e.fur[1], i = () => 0, a = () => [
		0,
		-1,
		.1
	], o = (e) => () => [[e, 1]], s = (e, t, n, r = i, s = []) => W(e, s, n, o(t), r, a), { beak: c, wing: l, leg: u, legs: d = 5 } = n;
	yield s(c.top, 2, .0135, i, c.paint), yield s(c.low, G.jaw, .0135, i, c.paint), n.crest && (yield s(n.crest, G.crest, .017, () => Math.min(.012, e.fur[0])));
	let { size: f } = l, p = [
		.088,
		.078,
		.06
	];
	for (let [e, t] of [
		5,
		6,
		7
	].entries()) {
		let n = K[e] * f;
		yield {
			...s([[
				"e",
				0,
				-n / 2,
				0,
				p[e] * f,
				n * .5 + .055 * f,
				.056 * f,
				.03,
				l.tints[3]
			]], t, .02, () => Math.min(.02, r)),
			twin: 3
		};
	}
	for (let [e, r] of oe(n).entries()) yield {
		...ae(r, G.quill + e, .0155, t),
		twin: 22
	};
	yield {
		...s([[
			"e",
			0,
			-.15 * f,
			0,
			.15 * f,
			.215 * f,
			.062 * f,
			.03,
			l.tints[3]
		], [
			"e",
			0,
			-.29 * f,
			0,
			.09 * f,
			.13 * f,
			.05 * f,
			.08,
			l.tints[3]
		]], G.quill + 22 - 1, .02, () => Math.min(.02, r)),
		twin: 22
	};
	for (let [e, r] of n.tail.feathers.entries()) yield ae(r, G.tail + e, r.long > .8 && !r.eye ? .02 : .0165, t);
	let [m, h, g] = u;
	yield {
		...s([[
			"e",
			0,
			-m * .35,
			0,
			g * 2.6,
			m * .62 + .03,
			g * 2.8
		], [
			"s",
			0,
			-m * .4,
			0,
			0,
			-m,
			0,
			g * 1.6,
			g * 1.15,
			.05
		]], 11, .02, () => r * .8),
		twin: 3
	}, yield {
		...s([[
			"s",
			0,
			0,
			0,
			0,
			-h,
			0,
			g * 1.12,
			g,
			.02,
			d,
			0
		]], 12, .0145),
		twin: 3
	}, yield {
		...s(se(n.foot, !!n.web, d), 13, .0145),
		twin: 3
	}, yield {
		low: [
			-.24,
			-.24,
			-.1
		],
		high: [
			.24,
			.24,
			.1
		],
		step: .017,
		parts: [{
			at: (e, t, n) => {
				let r = (Math.atan2(e, t) / (Math.PI * 2) * 5 % 1 + 1.5) % 1 - .5, i = D(e, t), [a, o] = [Math.abs(Math.sin(r * Math.PI * 2 / 5)) * i, Math.cos(r * Math.PI * 2 / 5) * i];
				return k(a * .897 + o * .443 - .105, Math.abs(n) - .055 + .16 * i, .035);
			},
			k: .01,
			skin: () => ({
				marks: [
					0,
					0,
					0
				],
				extra: 0,
				fur: 0,
				way: [
					0,
					-1,
					0
				]
			}),
			bones: o(G.star)
		}]
	}, yield s([
		[
			"s",
			-.85,
			-.08,
			0,
			-.2,
			0,
			.02,
			.075,
			.085,
			.03
		],
		[
			"s",
			-.2,
			0,
			.02,
			.35,
			-.02,
			0,
			.085,
			.078,
			.05
		],
		[
			"s",
			.35,
			-.02,
			0,
			.9,
			.1,
			-.03,
			.078,
			.05,
			.05
		],
		[
			"s",
			.45,
			0,
			0,
			.66,
			.2,
			.05,
			.045,
			.028,
			.04
		],
		[
			"s",
			-.55,
			-.04,
			0,
			-.68,
			.14,
			.05,
			.04,
			.026,
			.04
		]
	], G.branch, .024);
}
var le = (e, t) => E(.04, 1, e / (t - 1)), ue = 28, de = 6, et = /* @__PURE__ */ new WeakMap();
function tt(e) {
	let t = et.get(e);
	if (!t) {
		let n = ue;
		t = e.limbs.map(({ joints: e, one: t }) => {
			let r = n;
			return n += t ? e : e * 2, {
				left: r,
				right: t ? r : r + e
			};
		}), et.set(e, t);
	}
	return t;
}
var [nt, rt] = [L * .78, L * .62], it = (e) => e.map(([e, ...t]) => {
	if (/s/i.test(e)) t[6] = Math.max(t[6], nt), t[7] = Math.max(t[7], nt);
	else if (/e/i.test(e)) for (let e of [
		3,
		4,
		5
	]) t[e] = Math.max(t[e], rt);
	return [e, ...t];
});
function* at(e, t = !1) {
	let n = e.critter;
	for (let [e, { left: r }] of tt(n).entries()) {
		let i = n.limbs[e], a = i.long / i.joints, o = i.role === "leg" || i.role === "arm" ? .3 : .5;
		yield {
			...W(t ? it(i.blobs) : i.blobs, i.paint ?? [], i.step ?? .02, i.joints > 1 ? (e, t) => te(r, w(-t / a, 0, i.joints - .01), i.joints, o) : () => [[r, 1]], () => i.fur ?? 0, () => [
				0,
				-1,
				.1
			]),
			twin: i.one ? void 0 : i.joints
		};
	}
	if (!n.plays?.includes("flower")) return;
	let r = t ? 1.3 : 1, i = Array.from({ length: de }, (e, t) => {
		let n = t / de * Math.PI * 2 + .3;
		return [
			"e",
			Math.cos(n) * .115 * r,
			.3 + Math.sin(n) * .115 * r,
			.02,
			.078 * r,
			.078 * r,
			.036 * r,
			.012,
			2,
			0
		];
	});
	yield W([
		[
			"s",
			0,
			-.2,
			0,
			0,
			.28,
			-.01,
			.024 * r,
			.022 * r,
			.01,
			4,
			0
		],
		[
			"e",
			.085,
			-.02,
			0,
			.085,
			.04,
			.026,
			.02,
			4,
			0
		],
		[
			"e",
			-.075,
			.05,
			0,
			.075,
			.036,
			.026,
			.02,
			4,
			0
		],
		...i,
		[
			"e",
			0,
			.3,
			.045,
			.07 * r,
			.07 * r,
			.045 * r,
			.01,
			1,
			0
		]
	], [], .015, () => [[27, 1]], () => 0, () => [
		0,
		-1,
		0
	]);
}
// src/lib/pets/body.ts
var q = {
	hips: 0,
	chest: 1,
	head: 2,
	earL: 3,
	earR: 4,
	armL: 5,
	foreL: 6,
	pawL: 7,
	armR: 8,
	foreR: 9,
	handR: 10,
	thighL: 11,
	shinL: 12,
	footL: 13,
	thighR: 14,
	shinR: 15,
	footR: 16,
	tail: 17,
	neck: 23,
	more: 24
}, J = {
	arm: .23,
	fore: .23,
	thigh: .2,
	shin: .2,
	tail: .165,
	spine: .2,
	neck: .5,
	more: .17
}, ot = Math.max, st = (e) => {
	let [t, n, r] = e.ears?.at ?? [
		.4,
		.4,
		0
	];
	if (e.bird) {
		let t = Array.from({ length: 100 }, () => [
			0,
			0,
			0
		]);
		t[q.chest] = [
			0,
			J.spine,
			0
		], t[G.jaw] = e.bird.beak.hinge;
		for (let n = 0; n < 6; n++) t[q.tail + n] = [
			0,
			n * (e.tail?.long ?? .05),
			0
		];
		return t;
	}
	if (e.critter) {
		let t = Array.from({ length: 100 }, () => [
			0,
			0,
			0
		]);
		return t[q.chest] = [
			0,
			J.spine,
			0
		], tt(e.critter).forEach(({ left: n, right: r }, i) => {
			let { joints: a, long: o } = e.critter.limbs[i];
			for (let e of [n, r]) for (let n = 0; n < a; n++) t[e + n] = [
				0,
				-n * o / a,
				0
			];
		}), t;
	}
	return [
		[
			0,
			0,
			0
		],
		[
			0,
			J.spine,
			0
		],
		[
			0,
			0,
			0
		],
		[
			-t,
			n,
			r
		],
		[
			t,
			n,
			r
		],
		...[0, 1].flatMap(() => [
			[
				0,
				0,
				0
			],
			[
				0,
				-J.arm,
				0
			],
			[
				0,
				-J.arm - J.fore,
				0
			]
		]),
		...[0, 1].flatMap(() => [
			[
				0,
				0,
				0
			],
			[
				0,
				-J.thigh,
				0
			],
			[
				0,
				-J.thigh - J.shin,
				0
			]
		]),
		...Array.from({ length: 6 }, (t, n) => [
			0,
			n * (e.tail?.long ?? .05),
			0
		]),
		[
			0,
			0,
			0
		],
		...(e.more?.some((e) => e.bone === "wing") ? [
			0,
			0,
			0
		] : [
			0,
			1,
			2
		]).map((e) => [
			0,
			-e * J.more,
			0
		])
	];
}, ct = [
	[-.135, .08],
	[.135, -.08],
	[.133, .28]
];
function lt(e, t) {
	let [n, r, i] = e.at, [a, o, s] = e.size, [c, l, u, d, f, p] = [
		Math.cos(e.roll),
		Math.sin(e.roll),
		Math.cos(e.yaw),
		Math.sin(e.yaw),
		Math.cos(e.nod),
		Math.sin(e.nod)
	], m = e.form ? o : .42 * o, h = e.form ? Math.min(1, a / .2) : Math.min(a, o), g = (e, t, a) => {
		let [o, s] = [Math.abs(e) - n, t - r], m = a - i, [h, g] = [o * c - s * l, o * l + s * c], [_, v] = [h * u - m * d, m * u + h * d];
		return [
			_,
			g * f - v * p,
			v * f + g * p
		];
	}, _ = (t, n) => {
		if (e.form) {
			let r = n / o, i = e.form === 2 ? (1 - .58 * T(.45, 1.08, r)) * E(.68, 1, T(-.1, .4, r)) : 1;
			return A(t / i, n, 0, [
				0,
				o * .46,
				0
			], [
				a,
				o * .54,
				1
			]) * E(i, 1, .4);
		}
		let [r, i] = [t / a, n / o], [s, c] = [9, 9];
		for (let e = 0; e < 3; e++) {
			let [t, n] = [ct[e], ct[(e + 1) % 3]], [a, o, l, u] = [
				n[0] - t[0],
				n[1] - t[1],
				r - t[0],
				i - t[1]
			], d = w((l * a + u * o) / (a * a + o * o));
			s = Math.min(s, D(l - d * a, u - d * o)), c = Math.min(c, (a * u - o * l) / D(a, o));
		}
		return ((c > 0 ? -s : s) - .104) * Math.min(a, o);
	}, v = (e, t) => s * (1 - .56 * T(0, m, e)) * Math.sqrt(w(-t / (.15 * h), .05, 1)), y = .062 * E(1, h, .7), b = (e, t, n) => {
		let [r, i, a] = g(e, t, n), o = _(r, i);
		return [
			r,
			i,
			o,
			-a + .1 * (i - .08),
			v(i, o)
		];
	}, x = Math.max(a, o) * (e.form ? 1.25 : .62) + .06;
	return {
		k: .035,
		low: [
			-n - x,
			r - x,
			i - x
		],
		high: [
			n + x,
			r + x,
			i + x
		],
		at(t, n, r) {
			let [, , i, a, o] = b(t, n, r), s = k(k(i, a - o, .05), -a - .055 * E(1, h, .6), .07 * E(1, h, .6));
			return e.full ? s : k(s, -k(i + y, a - o + .058 * E(1, h, .5), .05), .022);
		},
		skin(n, r, i) {
			let [s, u, d, f, p] = b(n, r, i), h = T(-.71 * y, -y, d) * (e.full ? T(.01, -.02, f) : T(-.002, -.016, f - p)), g = e.fluff ? h * T(.2, .09, D((s + .09 * a) / a, (u - .08) / o * .8)) : 0, _ = [
				0,
				0,
				0,
				0
			];
			return U(_, e.back ?? 0, 1), e.tip !== void 0 && U(_, e.tip, T(m * .62, m * .74, u + .02 * Math.sin(s * 60))), U(_, e.inner ?? 3, h), U(_, 2, g), {
				marks: [
					_[0],
					_[1],
					_[2]
				],
				extra: _[3],
				fur: t ? E(e.fur ?? t, .004, h) + .1 * g : 0,
				way: g > .3 ? [
					Math.sign(n) * .9,
					.5,
					.5
				] : h > .5 ? [
					0,
					1,
					0
				] : [
					Math.sign(n) * l,
					c,
					-.3
				]
			};
		},
		bones(e, t, n) {
			let [, r] = g(e, t, n), i = .94 * T(-.02, .18, r);
			return [[q.head, 1 - i], [e < 0 ? q.earL : q.earR, i]];
		}
	};
}
var ut = [
	[-.68, .5],
	[-.25, .76],
	[.25, .76],
	[.68, .5]
];
function dt(e, t, n, r, i) {
	let a = .09, o = A(e, t, n, [
		0,
		0,
		0
	], [
		r,
		a,
		i
	]);
	for (let [s, c] of ut) o = O(o, A(e, t, n, [
		s * r,
		-.006,
		c * i
	], [
		.345 * r,
		.84 * a,
		.4 * i
	]), .03);
	o = O(o, A(e, t, n, [
		0,
		-.82 * a,
		-.06 * i
	], [
		.5 * r,
		.32 * a,
		.36 * i
	]), .012);
	for (let [s, c] of ut) o = O(o, A(e, t, n, [
		s * r * .94,
		-.7 * a,
		c * i * .82
	], [
		.2 * r,
		.3 * a,
		.19 * i
	]), .008);
	return o;
}
function en(e, t, n, r, i) {
	let [a, o] = [Math.abs(e) / r, n / i], s = Math.min(D(a / .34, (o - .02) / .3), D((a - .24) / .26, (o + .18) / .24));
	for (let [t, n] of ut) s = Math.min(s, D((e / r - t * .94) / .21, (o - n * .82) / .2));
	return T(1.25, 1, s) * T(-.05, -.062, t);
}
var tn = (e, t, n) => k(j(e, t, n, [
	0,
	.03,
	0
], [
	0,
	-.08,
	.012
], .098, .122), -t - .078, .03);
function nn(e, t, n, r, i) {
	let a = A(e, t, n, [
		0,
		0,
		0
	], [
		r,
		.088,
		i
	]);
	for (let o of [
		-.62,
		0,
		.62
	]) a = O(a, A(e, t, n, [
		o * r,
		-.014,
		(o ? .66 : .86) * i
	], [
		.36 * r,
		.066,
		.34 * i
	]), .02);
	return a;
}
var rn = [[
	"e",
	0,
	.03,
	-.02,
	.72,
	.55,
	.595
], [
	"E",
	.27,
	-.2,
	.06,
	.475,
	.345,
	.46,
	.24
]], an = (e, t, n) => {
	let r = 1.5;
	for (let i = 0; i < 40 && r > -.5; i++) {
		let i = e(t, n, r);
		if (i < .002) break;
		r -= Math.max(.004, i * .8);
	}
	return r;
}, on = ([e, t, n], r) => {
	let i = (n, i, a, o, s, c, l = .03) => [
		n ? "E" : "e",
		n * t,
		e + i * t,
		r + a * t,
		o * t,
		s * t,
		c * t,
		l * t,
		5,
		0
	];
	return n === 2 ? [i(0, 0, 0, .105, .15, .075), i(0, -.05, .005, .115, .1, .075, .05)] : n === 1 ? [i(0, .004, .004, .074, .046, .05), i(0, -.03, 0, .036, .03, .04, .03)] : [
		i(.03, .012, 0, .036, .026, .034, .035),
		i(0, -.016, -.004, .026, .026, .028, .035),
		i(0, .014, 0, .05, .022, .03, .02)
	];
}, sn = (e) => {
	let t = [...e.skull ?? rn, ...e.head].filter(([e]) => !/[qw]/i.test(e)).flatMap(re);
	return (e, n, r) => t.reduce((t, i, a) => a ? O(t, i.at(e, n, r), i.k) : i.at(e, n, r), 0);
}, cn = (e = 1) => [[
	"s",
	0,
	.355 * ot(0, e - 1),
	0,
	0,
	.4,
	.01,
	.355 * e,
	.258 * E(1, e, .6)
], [
	"e",
	0,
	-.02,
	.02,
	.375 * e,
	.335,
	.36 * e,
	.1
]], ln = () => [
	0,
	-1,
	.1
];
function* un(e, t = 1) {
	let n = (e, n, r, i) => t ? F(e, n, r, i / t) : R(e, n, r), { fur: r, paint: i = {}, face: a, fat: o = 1, feet: s = "paw", limbs: c = [1, 1], tail: l } = e, [u, d] = [a.eye, a.nose], f = sn(e), p = !r[0], m = [], h = function* ({ parts: e, low: t, high: r, step: i }) {
		m.push(yield* n(e, t, r, i));
	}, g = a.mouth[0], _ = W([...e.skull ?? rn, ...e.critter && !t ? it(e.head) : e.head], i.head ?? [], .0235, () => [[q.head, 1]], (e, t, n) => {
		if (p) return 0;
		let i = Math.abs(e), a = D((i - u[0]) / u[2], (t - u[1]) / u[3]), o = n > 0 ? Math.min(.45 + .55 * T(.9, 1.5, a), T(.03, .16, D(e, (t - (d?.[0] ?? g)) * 1.2)), .3 + .7 * T(.08, .3, D(e, t - g + .07))) : 1;
		return r[0] * o + .03 * T(.52, .72, i) * T(.12, -.05, t) + .022 * T(.16, .02, D(e, n - .08)) * T(.45, .56, t);
	}, (e, t, n) => [
		e,
		(t + .22) * 1.1,
		n - .75 + .2 * Math.abs(e)
	]);
	if (e.ears) {
		let t = lt(e.ears, r[0]);
		_.parts.push(t), [_.low, _.high] = [H([_.low, t.low], 0)[0], H([_.high, t.high], 0)[1]];
	}
	if (yield* h(_), d && (yield* h(W(on(d, an(f, 0, d[0]) - (d[2] ? .012 : -.004)), [], .0125, () => [[q.head, 1]], () => 0, ln))), e.torso?.length !== 0 && (yield* h(W(e.torso ?? cn(o), i.torso ?? [], .03, (e, t) => te(q.hips, t / J.spine, 2, .85), (e, t, n, i) => r[1] && r[1] + .03 * i[1] * T(.1, .45, t) * T(0, .1, n), (e) => [
		e * .2,
		-1,
		.1
	]))), l) {
		let [e, [t, n, i]] = [l.long * 5.7, l.thick], a = ot(t, n, i) + .02;
		yield* h({
			low: [
				-a,
				-a,
				-a
			],
			high: [
				a,
				e + a,
				a
			],
			step: Math.min(.026, ot(.013, a / 4)),
			parts: [{
				at: (r, a, o) => {
					let s = w(a, 0, e), c = s / e;
					return D(r, a - s, o) - (c < .5 ? E(t, n, T(0, .5, c)) : E(n, i, T(.5, 1, c)));
				},
				k: .05,
				skin(e, t, n) {
					let i = [
						0,
						0,
						0,
						0
					];
					U(i, l.tint ?? 0, 1);
					for (let r of l.paint ?? []) U(i, r[0], ie(r, e, t, n));
					return {
						marks: [
							i[0],
							i[1],
							i[2]
						],
						extra: i[3],
						fur: r[2],
						way: [
							0,
							1,
							0
						]
					};
				},
				bones: (e, t) => te(q.tail, w(t / l.long, 0, 5.99), 6, .5)
			}]
		});
	}
	let v = function* (t, a) {
		let o = t === "arm", [c, l] = o ? [J.arm, J.fore] : [J.thigh, J.shin], u = c + l, [d, f, p] = o ? [
			.01,
			.13,
			.15
		] : [
			.055,
			.122,
			.165
		], m = s === "hoof" ? (e, t, n) => tn(e, t + u, n - d * .6) : s === "foot" ? (e, t, n) => nn(e, t + u, n - d, f, p) : (e, t, n) => dt(e, t + u, n - d, f, p), h = o ? (e, t, n) => Math.min(j(e, t, n, [
			0,
			0,
			0
		], [
			0,
			-c,
			0
		], .135 * a, .112 * a), j(e, t, n, [
			0,
			-c,
			0
		], [
			0,
			-u,
			0
		], .112 * a, .1 * a)) : (e, t, n) => O(A(e, t, n, [
			0,
			-.045,
			0
		], [
			.185 * a,
			.265,
			.255 * a
		]), j(e, t, n, [
			0,
			-c,
			0
		], [
			0,
			-u,
			0
		], .12 * a, .09 * a), .09);
		return yield* n([{
			at: (e, t, n) => O(h(e, t, n), m(e, t, n), .05),
			k: .05,
			skin(n, a, c) {
				let l = [
					0,
					0,
					0,
					0
				];
				for (let e of i[t] ?? []) U(l, e[0], ie(e, n, a, c));
				s === "hoof" && U(l, e.hoof ?? 4, T(.035, .015, a + u));
				let m = s === "paw" ? en(n, a + u, c - d, f, p) : s === "hoof" ? T(.04, .02, a + u) : 0;
				return {
					marks: [
						l[0],
						l[1],
						l[2]
					],
					extra: l[3],
					fur: r[1] && E(E(r[1], .018, l[1]), s === "hoof" ? 0 : .004, m),
					way: [
						0,
						-1,
						o ? .25 + l[1] : -.25 + 1.2 * l[1]
					]
				};
			},
			bones: o ? (e, t) => te(q.armL, t > -u + .03 ? -t / c : 2.2, 3, .3) : (e, t) => te(q.thighL, t > -u + .03 ? w((-t - .02) / c, 0, 3) : 2.2, 3, .35)
		}], o ? [
			-.24,
			-.64,
			-.24
		] : [
			-.32,
			-.58,
			-.38
		], o ? [
			.24,
			.2,
			.3
		] : [
			.32,
			.3,
			.38
		], o ? .02 : .022);
	};
	if (e.bird || e.critter) for (let { twin: r, ...i } of e.critter ? at(e, !t) : ce(e, !t)) if (!r) yield* h(i);
	else {
		let e = yield* n(i.parts, i.low, i.high, i.step);
		m.push(I(e, 0), dn(e, r));
	}
	else for (let [e, t] of ["arm", "leg"].entries()) if (c[e]) {
		let n = yield* v(t, c[e]);
		m.push(I(n, 0), dn(n, 3)), yield;
	}
	for (let { bone: t, blobs: r, paint: i = [], step: a = .022, fur: o = 0 } of e.more ?? []) {
		let e = W(r, i, a, t === "trunk" ? (e, t) => te(q.more, w(-t / J.more, 0, 2.99), 3, .5) : () => [[t === "wing" ? q.more : q[t], 1]], () => o, ln);
		if (t !== "wing") yield* h(e);
		else {
			let t = yield* n(e.parts, e.low, e.high, e.step);
			m.push(I(t, 0), dn(t, 1));
		}
	}
	return z(m);
}
var dn = (e, t) => I({ ...I(e, 0) }, t), er = (e, t, n, r = {}) => ({
	coat: e,
	stripe: t,
	light: n,
	bare: "#ff9fa6",
	extra: "#cfe8ff",
	nose: "#4b3436",
	line: "#33201f",
	iris: "#7a4b2c",
	...r
}), tr = (e = {}) => ({
	eye: [
		.25,
		0,
		.16,
		.185
	],
	mouth: [
		-.17,
		1.1,
		-1
	],
	brow: [
		.26,
		.25,
		0
	],
	blush: [
		.42,
		-.17,
		.75
	],
	grin: 0,
	...e
}), nr = [[
	"e",
	0,
	0,
	0,
	.58,
	.53,
	.53
], [
	"E",
	.2,
	-.15,
	.05,
	.4,
	.34,
	.39,
	.2
]], rr = (e = .46, t = {}, n = 5, r = .062) => ({
	role: "feeler",
	up: 1,
	at: [
		.17,
		.44,
		.08
	],
	way: [
		2.86,
		.5,
		0
	],
	curl: [-.3, .12],
	joints: 3,
	long: e,
	step: .0165,
	blobs: [[
		"s",
		0,
		.06,
		0,
		0,
		-e,
		0,
		.032,
		.024,
		.02,
		n,
		0
	], [
		"e",
		0,
		-e - .02,
		0,
		r,
		r,
		r,
		.03,
		n,
		0
	]],
	...t
}), ir = (e, t = 5, n = .3, r = {}) => ({
	role: "arm",
	hand: 1,
	at: e,
	way: [
		.55,
		.75,
		0
	],
	curl: [.12, .3],
	joints: 2,
	long: n,
	step: .018,
	fur: 0,
	blobs: [[
		"s",
		0,
		0,
		0,
		0,
		-n,
		0,
		.066,
		.06,
		.02,
		t,
		0
	], [
		"e",
		0,
		-n,
		0,
		.074,
		.074,
		.074,
		.03,
		t,
		0
	]],
	...r
}), ar = (e, t, n = .24, r = 5, i = {}) => ({
	role: "leg",
	at: e,
	foot: t,
	way: [
		.35,
		.3,
		0
	],
	joints: 2,
	long: n,
	step: .018,
	blobs: [[
		"s",
		0,
		.02,
		0,
		0,
		-n,
		0,
		.07,
		.064,
		.02,
		r,
		0
	], [
		"e",
		0,
		-n + .012,
		.045,
		.088,
		.058,
		.115,
		.03,
		r,
		0
	]],
	...i
}), or = (e, t, n, r, i, a = {}, o = 4) => ({
	role: "wing",
	veins: 1,
	at: e,
	way: t,
	air: n,
	joints: 1,
	long: r,
	step: .02,
	swing: .5,
	fur: 0,
	blobs: [[
		"e",
		0,
		-r * .6,
		0,
		i,
		r * .42,
		.026,
		.02,
		o,
		0
	], [
		"e",
		0,
		-r * .3,
		0,
		i * .5,
		r * .34,
		.026,
		.12,
		o,
		0
	]],
	...a
}), sr = [
	"fly",
	"hover",
	"glide",
	"flower",
	"wink"
], cr = (e, ...t) => t.map(([t, n]) => [
	e,
	"y",
	t,
	n,
	.014,
	.003
]), lr = (e, t) => t.map(([t, n, r, i]) => [
	e,
	t ? "B" : "b",
	t,
	n,
	r,
	i,
	i,
	i,
	.1
]), ur = (e, t) => ({
	tall: 2.12,
	fur: [
		0,
		0,
		0
	],
	skull: nr,
	head: [],
	limbs: [0, 0],
	face: tr(),
	torso: [[
		"e",
		0,
		0,
		0,
		.38,
		.38,
		.36
	]],
	...e,
	critter: {
		gait: "fly",
		high: .45,
		low: .38,
		lean: [
			0,
			.35,
			.95
		],
		head: [
			0,
			.7,
			.05
		],
		ball: [.56, .38],
		beat: 8,
		plays: sr,
		...t
	}
}), dr = ur({
	coat: er("#ffc62e", "#43302f", "#fff1c4", {
		extra: "#bfe3ff",
		nose: "#43302f"
	}),
	fur: [
		.018,
		.022,
		0
	],
	torso: [
		[
			"e",
			0,
			.02,
			0,
			.39,
			.37,
			.37
		],
		[
			"e",
			0,
			-.12,
			-.12,
			.34,
			.33,
			.36,
			.2
		],
		[
			"s",
			0,
			-.26,
			-.4,
			0,
			-.33,
			-.57,
			.05,
			.012,
			.05,
			1,
			0
		]
	],
	paint: { torso: [...cr(1, [-.1, .05], [-.36, -.22], [.2, .31])] },
	more: [{
		bone: "chest",
		step: .02,
		fur: .05,
		blobs: [[
			"o",
			0,
			.1,
			.02,
			.26,
			.09,
			.09,
			.03,
			2
		]]
	}]
}, {
	limbs: [
		rr(),
		ir([
			.3,
			.16,
			.16
		]),
		ar([
			.16,
			-.26,
			.08
		], [.18, .12]),
		or([
			.13,
			.2,
			-.3
		], [
			1.95,
			-.45,
			0
		], [
			2,
			-.35,
			.1
		], 1, .27),
		or([
			.14,
			.1,
			-.31
		], [
			1.3,
			-.5,
			0
		], [
			1.45,
			-.4,
			.1
		], .72, .21, { late: .5 })
	],
	gait: "hover",
	beat: 9,
	waddle: .1
}), ei = ur({
	coat: er("#ff9466", "#8b4bd6", "#ffe2c2", {
		bare: "#ff6fa8",
		extra: "#ffc04d",
		nose: "#6b3a63",
		iris: "#7a3f8f",
		line: "#3a1c36"
	}),
	fur: [
		.018,
		.022,
		0
	],
	wide: 2.3,
	torso: [[
		"e",
		0,
		.02,
		0,
		.33,
		.36,
		.32
	], [
		"e",
		0,
		-.16,
		-.03,
		.27,
		.3,
		.27,
		.16
	]],
	paint: { torso: [[
		2,
		"b",
		0,
		-.02,
		.3,
		.2,
		.3,
		.24,
		.1
	]] }
}, {
	limbs: [
		rr(.5, {
			curl: [-.52, .1],
			way: [
				2.95,
				.45,
				0
			]
		}),
		ir([
			.25,
			.16,
			.14
		], 0, .27),
		ar([
			.13,
			-.3,
			.05
		], [.15, .1], .2, 0),
		{
			role: "wing",
			veins: 2,
			at: [
				.08,
				.2,
				-.27
			],
			way: [
				2.2,
				-.42,
				0
			],
			air: [
				2,
				-.25,
				.1
			],
			joints: 1,
			long: 1.02,
			step: .024,
			swing: .62,
			blobs: [
				[
					"e",
					.09,
					-.6324,
					0,
					.36,
					.4,
					.03,
					.02,
					1,
					0
				],
				[
					"e",
					0,
					-.306,
					0,
					.19,
					.34,
					.03,
					.12,
					1,
					0
				],
				[
					"e",
					.2,
					-.8568,
					0,
					.21,
					.2,
					.03,
					.12,
					1,
					0
				]
			],
			paint: [
				[
					3,
					"b",
					.09,
					-.6,
					0,
					.29,
					.35,
					.2,
					.06
				],
				[
					3,
					"b",
					0,
					-.28,
					0,
					.13,
					.32,
					.2,
					.06
				],
				[
					0,
					"b",
					.06,
					-.52,
					0,
					.21,
					.29,
					.2,
					.08
				],
				[
					4,
					"b",
					.04,
					-.4,
					0,
					.13,
					.22,
					.2,
					.1
				],
				...[
					[
						.36,
						-.62,
						.042
					],
					[
						.31,
						-.84,
						.05
					],
					[
						.16,
						-.98,
						.042
					],
					[
						-.02,
						-.96,
						.036
					]
				].map(([e, t, n]) => [
					2,
					"b",
					e,
					t,
					0,
					n,
					n,
					.2,
					.12
				])
			]
		},
		{
			role: "wing",
			veins: 2,
			at: [
				.08,
				.06,
				-.28
			],
			way: [
				1.3,
				-.45,
				0
			],
			air: [
				1.35,
				-.3,
				.1
			],
			joints: 1,
			long: .72,
			step: .024,
			swing: .55,
			late: .5,
			blobs: [[
				"e",
				-.03,
				-.72 * .62,
				0,
				.29,
				.29,
				.03,
				.02,
				1,
				0
			], [
				"e",
				0,
				-.216,
				0,
				.16,
				.25,
				.03,
				.12,
				1,
				0
			]],
			paint: [
				[
					3,
					"b",
					-.03,
					-.42,
					0,
					.225,
					.24,
					.2,
					.06
				],
				[
					4,
					"b",
					-.02,
					-.36,
					0,
					.14,
					.18,
					.2,
					.08
				],
				[
					2,
					"b",
					-.12,
					-.67,
					0,
					.038,
					.038,
					.2,
					.12
				],
				[
					2,
					"b",
					.05,
					-.68,
					0,
					.038,
					.038,
					.2,
					.12
				]
			]
		}
	],
	beat: 2.6,
	high: .45
}), ti = (e, t, n, r, i = [], a = {}) => ({
	role: "shell",
	at: [
		.03,
		.3,
		-.1
	],
	way: [
		.04,
		0,
		0
	],
	air: [
		1.15,
		-.75,
		.35
	],
	joints: 1,
	long: n,
	step: .022,
	fur: 0,
	blobs: [[
		"e",
		t * .24,
		-n * .47,
		-r * .3,
		t * .8,
		n * .62,
		r * .86,
		.02,
		e,
		0
	]],
	paint: i,
	...a
}), ni = ur({
	coat: er("#f0402f", "#3b2a33", "#ffd9c8", {
		bare: "#f0402f",
		extra: "#d6ecff",
		nose: "#3b2a33"
	}),
	tall: 2.06,
	fur: [
		0,
		0,
		0
	],
	torso: [[
		"e",
		0,
		0,
		0,
		.42,
		.4,
		.38,
		.05,
		1
	]],
	paint: { head: lr(1, [
		[
			.36,
			.38,
			.12,
			.1
		],
		[
			.5,
			.1,
			-.16,
			.11
		],
		[
			.2,
			.3,
			-.4,
			.12
		]
	]) }
}, {
	limbs: [
		rr(.4),
		ir([
			.34,
			.12,
			.2
		], 5, .27),
		ar([
			.18,
			-.28,
			.08
		], [.2, .13]),
		ar([
			.26,
			-.22,
			-.02
		], [.36, -.02], .26, 5, { way: [
			.7,
			-.1,
			0
		] }),
		ti(3, .52, .68, .5, lr(1, [
			[
				.24,
				-.08,
				-.44,
				.1
			],
			[
				.2,
				-.42,
				-.58,
				.1
			],
			[
				.44,
				-.24,
				-.3,
				.1
			],
			[
				.42,
				-.56,
				-.28,
				.09
			]
		])),
		or([
			.1,
			.2,
			-.24
		], [
			1,
			-.8,
			0
		], [
			1.75,
			-.5,
			.1
		], 1, .26, { hidden: 1 })
	],
	high: .46,
	waddle: .12
}), ri = ur({
	coat: er("#1f9ea0", "#1d4f63", "#bff3ea", {
		bare: "#12a79d",
		extra: "#c9eef5",
		nose: "#1f3b4d",
		line: "#0f2a35",
		iris: "#1b8f8f"
	}),
	tall: 2.12,
	head: [
		[
			"S",
			.2,
			.38,
			.12,
			.34,
			.66,
			.16,
			.085,
			.068,
			.05,
			1
		],
		[
			"S",
			.34,
			.66,
			.16,
			.3,
			.86,
			.18,
			.068,
			.056,
			.04,
			1
		],
		[
			"S",
			.3,
			.86,
			.18,
			.15,
			.92,
			.2,
			.056,
			.05,
			.04,
			1
		],
		[
			"S",
			.15,
			.92,
			.2,
			.11,
			.82,
			.22,
			.05,
			.05,
			.03,
			1
		]
	],
	torso: [[
		"e",
		0,
		0,
		0,
		.43,
		.42,
		.38,
		.05,
		1
	]],
	paint: { head: [[
		1,
		"b",
		0,
		.3,
		-.4,
		.7,
		.55,
		.42,
		.06
	]] },
	face: tr({ blush: [
		.42,
		-.17,
		.6
	] })
}, {
	limbs: [
		ir([
			.35,
			.12,
			.2
		], 5, .29),
		ar([
			.18,
			-.3,
			.08
		], [.2, .14], .26),
		ar([
			.28,
			-.22,
			-.02
		], [.4, -.02], .28, 5, { way: [
			.7,
			-.1,
			0
		] }),
		ti(3, .54, .74, .5, [], { at: [
			.025,
			.32,
			-.1
		] }),
		or([
			.1,
			.2,
			-.24
		], [
			1,
			-.8,
			0
		], [
			1.75,
			-.5,
			.1
		], 1.05, .27, { hidden: 1 })
	],
	high: .5,
	waddle: .12,
	beat: 7
}), ii = ur({
	coat: er("#35b4e8", "#1b7fc2", "#c9f1ff", {
		extra: "#cdeaff",
		nose: "#1d5f94",
		iris: "#2f6fd0",
		line: "#123a57"
	}),
	tall: 2,
	wide: 2.4,
	torso: [[
		"e",
		0,
		.03,
		0,
		.27,
		.29,
		.26
	]],
	paint: { torso: [[
		2,
		"b",
		0,
		0,
		.26,
		.16,
		.24,
		.16,
		.1
	]] }
}, {
	limbs: [
		rr(.4, {}, 5, .055),
		ir([
			.2,
			.08,
			.12
		], 5, .23),
		ar([
			.11,
			-.2,
			.06
		], [.13, .12], .2),
		{
			role: "tail",
			one: 1,
			at: [
				0,
				-.1,
				-.12
			],
			way: [
				1.15,
				-Math.PI / 2,
				0
			],
			air: [
				.42,
				-Math.PI / 2,
				0
			],
			curl: [.14, 0],
			joints: 5,
			long: 1.15,
			step: .02,
			blobs: [
				0,
				1,
				2,
				3,
				4,
				5
			].map((e) => [
				"e",
				0,
				-.06 - e * .2,
				0,
				.135 - e * .011,
				.125,
				.135 - e * .011,
				.035
			]).concat([[
				"e",
				0,
				-1.2,
				0,
				.085,
				.1,
				.085,
				.04,
				1
			]]),
			paint: cr(1, [-.19, -.13], [-.39, -.33], [-.59, -.53], [-.79, -.73], [-.99, -.93])
		},
		or([
			.13,
			.2,
			-.17
		], [
			1.85,
			-.28,
			0
		], [
			1.8,
			-.22,
			.15
		], 1.12, .17, { swing: .36 }),
		or([
			.13,
			.08,
			-.18
		], [
			1.35,
			-.34,
			0
		], [
			1.38,
			-.3,
			.15
		], .98, .19, {
			swing: .36,
			late: 1.6
		})
	],
	gait: "hover",
	high: .36,
	low: .32,
	head: [
		0,
		.62,
		.06
	],
	lean: [
		0,
		.1,
		.9
	],
	ball: [.56, .26],
	beat: 9
}), ai = ur({
	coat: er("#3d4270", "#262a4c", "#ffd766", {
		bare: "#cfd3fb",
		extra: "#ffe45c",
		nose: "#2b2f52",
		iris: "#8a5a2c",
		line: "#2b1d20"
	}),
	fur: [
		.014,
		0,
		0
	],
	torso: [[
		"e",
		0,
		-.05,
		-.03,
		.37,
		.37,
		.37,
		.05,
		4
	], [
		"e",
		0,
		.24,
		0,
		.3,
		.18,
		.28,
		.08,
		0
	]],
	paint: { head: [[
		2,
		"B",
		.2,
		-.05,
		.5,
		.3,
		.32,
		.44,
		.06
	], [
		2,
		"b",
		0,
		-.2,
		.5,
		.36,
		.24,
		.42,
		.06
	]] }
}, {
	limbs: [
		rr(),
		ir([
			.26,
			.2,
			.14
		], 5, .27),
		ar([
			.14,
			-.3,
			.07
		], [.16, .12], .22),
		or([
			.13,
			.24,
			-.26
		], [
			1.75,
			-.5,
			0
		], [
			1.9,
			-.35,
			.1
		], .98, .25, {}, 3),
		or([
			.13,
			.14,
			-.27
		], [
			1.15,
			-.55,
			0
		], [
			1.35,
			-.4,
			.1
		], .74, .2, { late: .5 }, 3)
	],
	glow: {
		at: [
			0,
			-.08,
			0
		],
		size: .8
	},
	beat: 7
}), oi = ur({
	coat: er("#8edb3f", "#5fae2a", "#f6e35a", {
		extra: "#ffd84d",
		nose: "#4a6b2a",
		line: "#24350f",
		iris: "#4f7a2a"
	}),
	tall: 1.95,
	wide: 2,
	fur: [
		.014,
		.016,
		0
	],
	turn: .5,
	torso: [[
		"e",
		0,
		0,
		0,
		.36,
		.36,
		.34
	], [
		"e",
		0,
		.24,
		.02,
		.3,
		.24,
		.28,
		.12
	]],
	paint: { torso: [[
		2,
		"b",
		0,
		-.02,
		.32,
		.25,
		.44,
		.26,
		.08
	]] }
}, {
	limbs: [
		rr(.36),
		ir([
			.27,
			.16,
			.16
		], 2, .21),
		ar([
			.15,
			-.24,
			.1
		], [.17, .14], .2, 2),
		{
			role: "tail",
			one: 1,
			at: [
				0,
				-.08,
				-.12
			],
			way: [
				1.5,
				-Math.PI / 2,
				0
			],
			curl: [.03, .16],
			joints: 5,
			long: 1.55,
			step: .026,
			fur: .016,
			blobs: [
				.33,
				.33,
				.32,
				.29,
				.25
			].flatMap((e, t) => [[
				"e",
				0,
				-.31 * (t + .72),
				0,
				e,
				e * .86,
				e,
				.035
			], ...t < 4 ? [-1, 1].map((e) => [
				"e",
				-.27 + .012 * t,
				-.31 * (t + .72),
				e * .14,
				.09,
				.075,
				.085,
				.02,
				2
			]) : []])
		}
	],
	gait: "walk",
	high: .42,
	low: .36,
	lean: [
		0,
		0,
		0
	],
	waddle: .05,
	plays: ["flower", "wink"]
}), si = (e, t, n = {}) => ({
	role: "leg",
	at: e,
	foot: t,
	way: [
		1,
		Math.atan2(e[2], e[0]) * .8,
		0
	],
	knee: [
		1,
		2.2,
		0
	],
	joints: 2,
	long: .98,
	step: .02,
	fur: .012,
	blobs: [
		[
			"s",
			0,
			0,
			0,
			0,
			-.49,
			0,
			.075,
			.066,
			.02
		],
		[
			"s",
			0,
			-.49,
			0,
			0,
			-.94,
			0,
			.066,
			.052,
			.02
		],
		[
			"e",
			0,
			-.95,
			.02,
			.07,
			.062,
			.08,
			.03,
			1
		]
	],
	...n
}), ci = {
	bee: dr,
	butterfly: ei,
	ladybug: ni,
	caterpillar: oi,
	spider: ur({
		coat: er("#9a5fe0", "#6f3cb4", "#d9c2ff", {
			bare: "#ff8fc0",
			extra: "#ff7ab0",
			nose: "#5b2f96",
			iris: "#7440c4",
			line: "#2c1546"
		}),
		tall: 1.72,
		wide: 2.1,
		fur: [
			.024,
			0,
			0
		],
		skull: [[
			"e",
			0,
			0,
			0,
			.66,
			.58,
			.6
		]],
		torso: [],
		paint: { head: [[
			2,
			"b",
			0,
			-.42,
			.4,
			.42,
			.26,
			.4,
			.16
		]] },
		face: tr({
			eye: [
				.25,
				.02,
				.165,
				.19
			],
			mouth: [
				-.18,
				1.15,
				-1
			],
			fangs: 1,
			blush: [
				.43,
				-.16,
				.8
			]
		})
	}, {
		limbs: [
			rr(.4, { at: [
				.18,
				.5,
				.08
			] }),
			si([
				.42,
				-.12,
				.34
			], [.62, .62], {
				hand: 1,
				way: [
					1.1,
					.9,
					0
				]
			}),
			si([
				.52,
				-.14,
				.12
			], [.98, .24]),
			si([
				.52,
				-.14,
				-.12
			], [.98, -.2]),
			si([
				.42,
				-.12,
				-.32
			], [.7, -.6])
		],
		gait: "walk",
		high: .72,
		low: .6,
		head: void 0,
		ball: [.6, .2],
		waddle: .05,
		plays: ["flower", "wink"]
	}),
	dragonfly: ii,
	firefly: ai,
	beetle: ri
}, li = (e) => e?.critter?.gait ?? e?.bird?.gait, ui = (e, t, n, r = {}) => ({
	coat: e,
	stripe: t,
	light: n,
	bare: "#ff9fa6",
	extra: "#bfe8ff",
	nose: "#2f3550",
	line: "#1f2338",
	iris: "#4a6fc4",
	...r
}), di = (e = {}) => ({
	eye: [
		.27,
		.02,
		.155,
		.18
	],
	mouth: [
		-.17,
		1.15,
		-1
	],
	brow: [
		.27,
		.27,
		0
	],
	blush: [
		.45,
		-.16,
		.8
	],
	grin: 0,
	...e
}), [ea, ta] = [-Math.PI / 2, Math.PI], na = { hand: 1 }, ra = (e, t = 0, n = .4, r = .15, i = {}) => ({
	role: "fin",
	up: 1,
	...na,
	at: e,
	way: [
		1,
		.25,
		.35
	],
	joints: 2,
	long: n,
	step: .018,
	swing: 1,
	blobs: [[
		"e",
		0,
		-n * .56,
		0,
		r,
		n * .5,
		.055,
		.02,
		t
	], [
		"e",
		0,
		-n * .18,
		0,
		r * .72,
		n * .34,
		.075,
		.1,
		t
	]],
	...i
}), ia = (e, t, n, r = [], i = .35) => ({
	role: "fin",
	up: 1,
	one: 1,
	at: e,
	way: [
		ta - t,
		ea,
		0
	],
	joints: 1,
	long: .4,
	step: .018,
	swing: i,
	blobs: n,
	paint: r
}), aa = (e, t, n, r = 0, i = {}) => ({
	role: "tail",
	up: 1,
	one: 1,
	at: e,
	way: [
		1.5,
		ea,
		0
	],
	curl: [.42, 0],
	joints: 3,
	long: n,
	step: .021,
	sway: [1, 0],
	blobs: [
		[
			"s",
			0,
			n * .25,
			0,
			0,
			-n * .95,
			0,
			t,
			.07,
			.02
		],
		[
			"e",
			0,
			-n - .07,
			-.17,
			.05,
			.125,
			.2,
			.05,
			r
		],
		[
			"e",
			0,
			-n - .07,
			.17,
			.05,
			.125,
			.2,
			.05,
			r
		],
		[
			"e",
			0,
			-n + .02,
			0,
			.055,
			.14,
			.12,
			.08,
			r
		]
	],
	...i
}), oa = (e, t, n, r, i = 0, a = {}) => ({
	role: "tail",
	up: 1,
	one: 1,
	at: e,
	way: [
		1.55,
		ea,
		0
	],
	joints: 3,
	long: n,
	step: .02,
	sway: [0, 1],
	blobs: [[
		"s",
		0,
		n * .2,
		0,
		0,
		-n * .6,
		0,
		t,
		.075,
		.02
	], ...[
		.1,
		.5,
		.95
	].flatMap((e) => [[1, 1], [-1, .82]].map(([t, a]) => [
		"e",
		t * r * e * a,
		-n * (.72 + .4 * e * a),
		0,
		.13 + .02 * e,
		.15 - .02 * e,
		.045,
		.07,
		i
	]))],
	...a
}), sa = (e, t, n, r) => [
	1.12,
	.4,
	-.32,
	-1.08
].map((i, a) => ({
	...r,
	at: [
		e * Math.cos(i),
		t,
		e * Math.sin(i)
	],
	way: [
		.9,
		i,
		0
	],
	late: a,
	...a ? {} : na,
	...n(i, {})
})), ca = (e, t) => t.map(([t, n, r, i]) => [
	e,
	t ? "B" : "b",
	t,
	n,
	r,
	i,
	i,
	i,
	.1
]), la = (e, t, n, r, i, a = 2) => [
	a,
	"b",
	0,
	e,
	t,
	n,
	r,
	i,
	.05
], ua = [
	"swim",
	"bubbles",
	"wink"
], da = (e, t) => ({
	tall: 1.6,
	fur: [
		0,
		0,
		0
	],
	head: [],
	limbs: [0, 0],
	face: di(),
	torso: [],
	...e,
	critter: {
		gait: "swim",
		high: .6,
		low: .56,
		lean: [
			0,
			.02,
			.08
		],
		ball: [.6, .2],
		beat: 1.5,
		plays: ua,
		...t
	}
}), eo = (e) => ({
	role: "spout",
	up: 1,
	one: 1,
	at: e,
	way: [
		ta,
		0,
		0
	],
	joints: 1,
	long: .45,
	step: .014,
	blobs: [
		[
			"s",
			0,
			.06,
			0,
			0,
			-.26,
			0,
			.05,
			.042,
			.03,
			4
		],
		[
			"s",
			0,
			-.24,
			0,
			0,
			-.38,
			0,
			.042,
			.03,
			.03,
			4
		],
		[
			"e",
			0,
			-.43,
			0,
			.055,
			.07,
			.055,
			.03,
			4
		],
		[
			"S",
			0,
			-.24,
			0,
			.11,
			-.36,
			0,
			.042,
			.038,
			.03,
			4
		],
		[
			"S",
			.11,
			-.36,
			0,
			.21,
			-.35,
			0,
			.038,
			.034,
			.03,
			4
		],
		[
			"S",
			.21,
			-.35,
			0,
			.25,
			-.26,
			0,
			.034,
			.04,
			.03,
			4
		],
		[
			"E",
			.255,
			-.23,
			0,
			.052,
			.062,
			.05,
			.03,
			4
		]
	]
}), to = da({
	coat: ui("#4b8df0", "#2f68c8", "#f1f7ff", {
		extra: "#9fe0ff",
		iris: "#3a63c8",
		line: "#16264f"
	}),
	tall: 1.72,
	wide: 1.85,
	turn: .42,
	skull: [[
		"e",
		0,
		.02,
		-.06,
		.66,
		.57,
		.66
	], [
		"E",
		.2,
		-.13,
		.08,
		.45,
		.4,
		.5,
		.2
	]],
	paint: { head: [la(-.5, .14, .62, .33, .68), ...((e, t, ...n) => n.map((n) => [
		t,
		n ? "F" : "f",
		n,
		e,
		n * .8,
		e - .2,
		.02,
		.012,
		.016
	]))(-.33, 1, 0, .13, .26)] },
	face: di({
		eye: [
			.32,
			0,
			.145,
			.17
		],
		mouth: [
			-.17,
			1.7,
			-1
		],
		blush: [
			.5,
			-.17,
			.75
		]
	})
}, {
	limbs: [
		ra([
			.56,
			-.2,
			.12
		], 0, .42, .16),
		aa([
			0,
			-.02,
			-.5
		], .33, .52),
		eo([
			0,
			.55,
			-.06
		])
	],
	high: .58,
	low: .56,
	beat: .9,
	plays: [
		"swim",
		"spout",
		"bubbles",
		"wink"
	]
}), no = Array.from({ length: 9 }, (e, t) => {
	let n = .092 * (1 - t / 9.6);
	return [
		"e",
		0,
		.5 + t * .064,
		.3 + t * .024,
		n,
		.052,
		n,
		.012,
		4
	];
}), ro = da({
	coat: ui("#3fbfae", "#2a9488", "#f3fffa", {
		extra: "#ffcf45",
		iris: "#1f8f86",
		line: "#123c3c"
	}),
	tall: 1.78,
	wide: 1.85,
	turn: .42,
	skull: [[
		"e",
		0,
		.02,
		-.06,
		.64,
		.56,
		.65
	], [
		"E",
		.2,
		-.13,
		.08,
		.44,
		.39,
		.49,
		.2
	]],
	head: no,
	paint: { head: [la(-.5, .14, .6, .32, .66), ...ca(1, [
		[
			.3,
			.42,
			-.2,
			.08
		],
		[
			.5,
			.26,
			-.12,
			.06
		],
		[
			.14,
			.5,
			-.36,
			.07
		],
		[
			.42,
			.28,
			-.42,
			.08
		],
		[
			.58,
			.06,
			-.32,
			.055
		]
	])] },
	face: di({
		eye: [
			.3,
			.02,
			.15,
			.175
		],
		blush: [
			.48,
			-.16,
			.85
		]
	})
}, {
	limbs: [ra([
		.55,
		-.2,
		.12
	], 0, .4, .15), aa([
		0,
		-.02,
		-.5
	], .32, .5)],
	high: .58,
	low: .56,
	beat: 1
}), io = da({
	coat: ui("#4a90ea", "#2e6cc4", "#eef6ff", {
		extra: "#9fdcff",
		iris: "#2f62c4",
		line: "#152a52"
	}),
	tall: 1.62,
	wide: 1.9,
	turn: .62,
	skull: [
		[
			"e",
			0,
			.04,
			-.06,
			.52,
			.5,
			.6
		],
		[
			"E",
			.16,
			-.1,
			.08,
			.35,
			.34,
			.44,
			.2
		],
		[
			"e",
			0,
			-.2,
			.52,
			.2,
			.115,
			.34,
			.12
		]
	],
	paint: { head: [la(-.46, .2, .44, .27, .9)] },
	face: di({
		eye: [
			.27,
			.05,
			.13,
			.155
		],
		mouth: [
			-.195,
			1.1,
			-1
		],
		blush: [
			.4,
			-.1,
			.7
		]
	})
}, {
	limbs: [
		ra([
			.42,
			-.2,
			.1
		], 0, .42, .13),
		aa([
			0,
			0,
			-.46
		], .31, .72, 0, { curl: [.2, 0] }),
		ia([
			0,
			.42,
			-.14
		], .5, [[
			"e",
			.04,
			-.12,
			0,
			.17,
			.17,
			.05,
			.02
		], [
			"e",
			-.03,
			-.27,
			0,
			.09,
			.13,
			.036,
			.1
		]])
	],
	high: .55,
	low: .5,
	beat: 1.5,
	lean: [
		0,
		.04,
		.12
	]
}), ao = da({
	coat: ui("#c0c8dc", "#8590ae", "#ffffff", {
		bare: "#ffb3bd",
		extra: "#ffd9a0",
		nose: "#3a3f55",
		iris: "#4a4f74",
		line: "#2b2f45"
	}),
	tall: 1.66,
	wide: 1.75,
	turn: .4,
	fur: [
		.014,
		.016,
		0
	],
	skull: [
		[
			"e",
			0,
			0,
			0,
			.52,
			.48,
			.48
		],
		[
			"E",
			.18,
			-.13,
			.05,
			.35,
			.31,
			.36,
			.2
		],
		[
			"E",
			.075,
			-.13,
			.42,
			.105,
			.08,
			.09,
			.05,
			2
		]
	],
	torso: [[
		"e",
		0,
		.02,
		0,
		.4,
		.42,
		.39
	], [
		"e",
		0,
		-.14,
		-.16,
		.42,
		.29,
		.46,
		.2
	]],
	paint: {
		head: [la(-.2, .46, .34, .2, .3), ...ca(1, [
			[
				.2,
				.4,
				-.16,
				.05
			],
			[
				.33,
				.28,
				-.26,
				.06
			],
			[
				.1,
				.44,
				-.3,
				.05
			]
		])],
		torso: [la(0, .3, .29, .46, .3), ...ca(1, [
			[
				.33,
				.1,
				-.22,
				.06
			],
			[
				.2,
				.2,
				-.36,
				.05
			],
			[
				.36,
				-.1,
				-.34,
				.07
			]
		])]
	},
	face: di({
		eye: [
			.225,
			.04,
			.14,
			.165
		],
		nose: [
			-.055,
			1,
			1
		],
		mouth: [
			-.15,
			.9,
			.05
		],
		brow: [
			.2,
			.27,
			.35
		],
		blush: [
			.38,
			-.12,
			.8
		],
		whiskers: .75
	})
}, {
	limbs: [ra([
		.33,
		.06,
		.12
	], 0, .4, .115, {
		up: void 0,
		way: [
			.62,
			.35,
			.3
		],
		fur: .008
	}), {
		role: "tail",
		one: 1,
		at: [
			0,
			-.18,
			-.4
		],
		way: [
			1.52,
			ea,
			0
		],
		curl: [.12, 0],
		joints: 3,
		long: .42,
		step: .02,
		sway: [1, .2],
		fur: .01,
		blobs: [
			[
				"s",
				0,
				.16,
				0,
				0,
				-.34,
				0,
				.27,
				.09,
				.02
			],
			[
				"e",
				0,
				-.48,
				-.12,
				.045,
				.17,
				.095,
				.05
			],
			[
				"e",
				0,
				-.48,
				.12,
				.045,
				.17,
				.095,
				.05
			]
		]
	}],
	high: .46,
	low: .42,
	head: [
		0,
		.66,
		.06
	],
	ball: [.5, .4],
	lean: [
		0,
		.35,
		.8
	],
	beat: 1.4
}), oo = (e, t) => [[
	1,
	"s",
	e,
	-.8,
	e,
	.8,
	t + .03,
	t + .03,
	.012,
	-2
], [
	2,
	"s",
	e,
	-.8,
	e,
	.8,
	t,
	t,
	.012,
	-2
]], so = da({
	coat: ui("#ff8b2b", "#3a2a33", "#fffaf2", {
		extra: "#ffc04a",
		iris: "#8a4a1e",
		line: "#3a1f16"
	}),
	tall: 1.5,
	wide: 1.6,
	turn: .55,
	skull: [[
		"e",
		0,
		0,
		-.04,
		.5,
		.52,
		.62
	], [
		"E",
		.17,
		-.12,
		.1,
		.35,
		.36,
		.44,
		.2
	]],
	paint: { head: [...oo(.1, .07), ...oo(-.42, .055)] },
	face: di({
		eye: [
			.265,
			.03,
			.15,
			.175
		],
		mouth: [
			-.17,
			1.15,
			-1
		],
		blush: [
			.42,
			-.15,
			.7
		]
	})
}, {
	limbs: [
		ra([
			.45,
			-.12,
			.02
		], 0, .36, .17, { paint: [[
			1,
			"y",
			-.5,
			-.325,
			.012
		]] }),
		oa([
			0,
			0,
			-.56
		], .2, .46, .27, 0, { paint: [[
			1,
			"y",
			-.8,
			-.5,
			.014
		]] }),
		ia([
			0,
			.42,
			-.06
		], .35, [[
			"e",
			.02,
			-.12,
			0,
			.27,
			.15,
			.045,
			.02
		], [
			"e",
			-.17,
			-.15,
			0,
			.15,
			.15,
			.042,
			.08
		]], [[
			1,
			"y",
			-.6,
			-.235,
			.012
		]]),
		ia([
			0,
			-.4,
			-.18
		], ta - .4, [[
			"e",
			0,
			-.13,
			0,
			.13,
			.14,
			.04,
			.02
		]], [[
			1,
			"y",
			-.6,
			-.225,
			.012
		]])
	],
	high: .62,
	low: .52,
	beat: 2
}), co = da({
	coat: ui("#8b90b5", "#666b92", "#ffffff", {
		bare: "#ff9fb0",
		extra: "#ffd9a0",
		iris: "#565c96",
		line: "#23253f"
	}),
	tall: 1.62,
	wide: 1.8,
	turn: .5,
	skull: [
		[
			"e",
			0,
			.02,
			-.08,
			.58,
			.54,
			.66
		],
		[
			"E",
			.18,
			-.12,
			.08,
			.4,
			.38,
			.48,
			.2
		],
		[
			"e",
			0,
			.02,
			.36,
			.34,
			.24,
			.32,
			.2
		]
	],
	paint: { head: [la(-.4, .26, .52, .33, .8), ...[
		0,
		1,
		2
	].map((e) => [
		1,
		"s",
		-.06 - e * .075,
		.1,
		-.08 - e * .075,
		-.1,
		.013,
		.01,
		.012,
		.3
	])] },
	face: di({
		eye: [
			.32,
			.1,
			.125,
			.15
		],
		nostrils: [
			.08,
			.03,
			.014,
			.01
		],
		mouth: [
			-.17,
			2.3,
			0
		],
		fangs: 2,
		grin: .4,
		blush: [
			.47,
			-.08,
			.7
		],
		brow: [
			.3,
			.31,
			0
		]
	})
}, {
	limbs: [
		ra([
			.48,
			-.2,
			.06
		], 0, .44, .15),
		oa([
			0,
			.02,
			-.58
		], .24, .56, .32),
		ia([
			0,
			.45,
			-.12
		], .42, [[
			"e",
			.05,
			-.12,
			0,
			.21,
			.2,
			.055,
			.02
		], [
			"e",
			-.02,
			-.3,
			0,
			.11,
			.17,
			.04,
			.12
		]], [], .2)
	],
	high: .57,
	low: .54,
	beat: 1.4
}), lo = da({
	coat: ui("#ffc23a", "#ef9420", "#fffaf0", {
		extra: "#ffa726",
		nose: "#ef9420",
		iris: "#8a5a1e",
		line: "#3d2413"
	}),
	tall: 1.4,
	wide: 1.6,
	turn: .3,
	skull: [[
		"e",
		0,
		0,
		0,
		.58,
		.55,
		.57
	], [
		"E",
		.2,
		-.1,
		.08,
		.38,
		.38,
		.43,
		.2
	]],
	head: [[
		"q",
		0,
		0,
		0,
		.55,
		.52,
		.54,
		78,
		.13,
		.062,
		.05,
		1,
		0,
		.05,
		.42,
		-.45
	]],
	paint: { head: [la(-.44, .16, .54, .34, .6), ...ca(1, [[
		0,
		.48,
		.16,
		.08
	], [
		.24,
		.44,
		.12,
		.06
	]])] },
	face: di({
		eye: [
			.28,
			.03,
			.165,
			.185
		],
		mouth: [
			-.17,
			1,
			-1
		],
		blush: [
			.46,
			-.14,
			.85
		]
	})
}, {
	limbs: [
		ra([
			.52,
			-.06,
			.06
		], 4, .3, .16, { way: [
			1.35,
			.1,
			.2
		] }),
		oa([
			0,
			0,
			-.52
		], .13, .36, .18, 4),
		ia([
			0,
			.5,
			-.16
		], .5, [[
			"e",
			0,
			-.1,
			0,
			.13,
			.13,
			.042,
			.02,
			4
		]]),
		{
			...ra([
				.17,
				-.5,
				.05
			], 4, .16, .075, { way: [
				.25,
				.4,
				0
			] }),
			hand: void 0,
			joints: 1
		}
	],
	high: .62,
	low: .52,
	beat: 2.2,
	puff: .3,
	plays: [
		"swim",
		"puff",
		"bubbles",
		"wink"
	]
}), uo = da({
	coat: ui("#343a72", "#23274f", "#565da0", {
		bare: "#8a5fd0",
		extra: "#ffe27a",
		iris: "#7a6ad8",
		line: "#12142c",
		nose: "#23274f"
	}),
	tall: 1.72,
	wide: 1.75,
	turn: .42,
	skull: [
		[
			"e",
			0,
			0,
			-.04,
			.6,
			.54,
			.6
		],
		[
			"E",
			.2,
			-.14,
			.08,
			.42,
			.38,
			.46,
			.2
		],
		[
			"e",
			0,
			-.32,
			.26,
			.42,
			.2,
			.36,
			.12
		]
	],
	head: [[
		"w",
		0,
		0,
		-.04,
		.58,
		.52,
		.58,
		40,
		.05,
		.05,
		0,
		0,
		.1,
		-.1
	]],
	paint: { head: [la(-.5, .14, .5, .26, .55), ...ca(2, [
		[
			.46,
			.24,
			-.22,
			.05
		],
		[
			.3,
			.42,
			-.16,
			.04
		],
		[
			.5,
			.06,
			-.36,
			.055
		]
	])] },
	face: di({
		eye: [
			.27,
			.09,
			.165,
			.185
		],
		ring: 1,
		mouth: [
			-.2,
			2.4,
			0
		],
		fangs: 2,
		grin: .45,
		blush: [
			.5,
			-.1,
			.9
		]
	})
}, {
	limbs: [
		{
			role: "feeler",
			up: 1,
			one: 1,
			at: [
				0,
				.48,
				.14
			],
			way: [
				2.75,
				-ea,
				0
			],
			curl: [-.52, 0],
			joints: 4,
			long: .62,
			step: .0165,
			blobs: [[
				"s",
				0,
				.06,
				0,
				0,
				-.58,
				0,
				.04,
				.026,
				.02
			], [
				"e",
				0,
				-.68,
				0,
				.115,
				.12,
				.115,
				.02,
				4
			]]
		},
		ra([
			.52,
			-.12,
			.02
		], 3, .36, .16, { way: [
			1.2,
			.05,
			.3
		] }),
		oa([
			0,
			0,
			-.54
		], .2, .44, .25, 3),
		ia([
			0,
			.44,
			-.26
		], .55, [[
			"e",
			0,
			-.12,
			0,
			.17,
			.16,
			.045,
			.02,
			3
		]])
	],
	high: .58,
	low: .55,
	beat: 1.3,
	glow: {
		limb: 0,
		at: [
			0,
			-.21,
			0
		],
		size: .52
	}
}), es = da({
	coat: ui("#ffc02e", "#ee9420", "#fff0b8", {
		bare: "#ff9d5c",
		extra: "#ff9a2e",
		nose: "#ee9420",
		iris: "#8a5a1e",
		line: "#40260f"
	}),
	tall: 2.12,
	wide: 1.7,
	turn: .5,
	skull: [
		[
			"e",
			0,
			0,
			0,
			.47,
			.44,
			.45
		],
		[
			"E",
			.15,
			-.1,
			.05,
			.32,
			.29,
			.34,
			.2
		],
		[
			"s",
			0,
			-.13,
			.34,
			0,
			-.15,
			.6,
			.155,
			.13,
			.1
		]
	],
	head: [
		[
			0,
			.44,
			.13
		],
		[
			0,
			.46,
			-.06
		],
		[
			0,
			.38,
			-.24
		],
		[
			0,
			.24,
			-.38
		]
	].map(([e, t, n], r) => [
		"e",
		e,
		t,
		n,
		.075,
		.13 - r * .008,
		.095,
		.05,
		1
	]),
	torso: [[
		"e",
		0,
		.02,
		0,
		.29,
		.38,
		.29
	], [
		"e",
		0,
		-.06,
		.09,
		.26,
		.29,
		.25,
		.12
	]],
	paint: { torso: [la(-.02, .32, .2, .4, .26), ...[
		.2,
		.09,
		-.02,
		-.13,
		-.24
	].map((e) => [
		1,
		"f",
		-.14,
		e,
		.14,
		e,
		.017,
		.017,
		.016
	])] },
	face: di({
		eye: [
			.235,
			.05,
			.135,
			.16
		],
		mouth: [
			-.155,
			.75,
			-1
		],
		nostrils: [
			.05,
			-.075,
			.013,
			.01
		],
		blush: [
			.35,
			-.1,
			.8
		]
	})
}, {
	limbs: [
		ra([
			.24,
			.08,
			.1
		], 4, .28, .105, {
			up: void 0,
			way: [
				.95,
				.35,
				.3
			]
		}),
		{
			...ra([
				.4,
				.02,
				-.1
			], 4, .24, .13, { way: [
				1.75,
				-.5,
				.2
			] }),
			hand: void 0,
			joints: 1
		},
		{
			role: "tail",
			one: 1,
			at: [
				0,
				-.24,
				0
			],
			way: [
				.12,
				-ea,
				0
			],
			curl: [.62, 0],
			joints: 6,
			long: 1.02,
			step: .019,
			swing: .4,
			sway: [1, .15],
			blobs: [[
				"s",
				0,
				.12,
				0,
				0,
				-.561,
				0,
				.21,
				.125,
				.02
			], [
				"s",
				0,
				-.561,
				0,
				0,
				-1.02,
				0,
				.125,
				.06,
				.02
			]],
			paint: Array.from({ length: 8 }, (e, t) => [
				1,
				"y",
				-.21 - t * .105,
				-.185 - t * .105,
				.01
			])
		},
		{
			...ia([
				0,
				.02,
				-.24
			], 1.35, [[
				"e",
				0,
				-.13,
				0,
				.17,
				.13,
				.04,
				.02,
				4
			]], [], 1.2),
			up: void 0
		}
	],
	high: .86,
	low: .72,
	head: [
		0,
		.66,
		.06
	],
	ball: [.45, .3],
	lean: [
		0,
		.15,
		.4
	],
	beat: 1.6
}), ts = da({
	coat: ui("#f4607c", "#d63f63", "#ffc9d3", {
		bare: "#ffb0bf",
		extra: "#ff8fa6",
		nose: "#b22c50",
		iris: "#a03052",
		line: "#4a1428"
	}),
	tall: 1.72,
	wide: 2.1,
	skull: [
		[
			"e",
			0,
			.12,
			-.02,
			.6,
			.58,
			.57
		],
		[
			"E",
			.18,
			-.14,
			.05,
			.38,
			.33,
			.38,
			.22
		],
		[
			"e",
			0,
			-.32,
			0,
			.42,
			.16,
			.4,
			.12
		]
	],
	paint: { head: ca(4, [
		[
			.3,
			.52,
			.22,
			.08
		],
		[
			.16,
			.62,
			.18,
			.05
		],
		[
			.44,
			.42,
			.06,
			.05
		],
		[
			.24,
			.52,
			-.3,
			.09
		],
		[
			.46,
			.26,
			-.28,
			.06
		]
	]) },
	face: di({
		eye: [
			.27,
			0,
			.165,
			.19
		],
		mouth: [
			-.19,
			1.2,
			-1
		],
		blush: [
			.46,
			-.17,
			.9
		]
	})
}, {
	limbs: sa(.3, -.31, (e) => ({
		...e > 1 ? {
			way: [
				1.05,
				.86,
				0
			],
			curl: [.2, -.12]
		} : { curl: [.4, .06] },
		air: [
			.55,
			e * .4 - .75,
			0
		]
	}), {
		role: "tentacle",
		up: 1,
		joints: 5,
		long: .86,
		step: .019,
		swing: .22,
		blobs: [
			[
				"s",
				0,
				.06,
				0,
				0,
				-.4,
				0,
				.165,
				.11,
				.02
			],
			[
				"s",
				0,
				-.4,
				0,
				0,
				-.86,
				0,
				.11,
				.052,
				.02
			],
			...[
				.26,
				.38,
				.5,
				.61,
				.71,
				.8
			].map((e, t) => [
				"e",
				-.112 + t * .012,
				-e,
				0,
				.034,
				.042 - t * .003,
				.048 - t * .004,
				.012,
				2
			])
		],
		paint: [[
			2,
			"b",
			-.16,
			-.5,
			0,
			.105,
			.55,
			.2,
			.12
		]]
	}),
	high: .72,
	low: .62,
	beat: .8,
	lean: [
		0,
		.04,
		.16
	],
	plays: [
		"swim",
		"bubbles",
		"flower",
		"wink"
	]
}), ns = da({
	coat: ui("#ff9db5", "#f0708f", "#ffe3ea", {
		bare: "#ffc0cd",
		extra: "#ff86a5",
		nose: "#c94a6c",
		iris: "#a8456a",
		line: "#4f1d33"
	}),
	tall: 2.1,
	wide: 1.6,
	skull: [
		[
			"e",
			0,
			0,
			0,
			.47,
			.44,
			.45
		],
		[
			"E",
			.15,
			-.12,
			.05,
			.31,
			.28,
			.33,
			.2
		],
		[
			"s",
			0,
			.24,
			-.02,
			0,
			.72,
			-.06,
			.43,
			.27,
			.12
		],
		[
			"s",
			0,
			.72,
			-.06,
			0,
			1.08,
			-.09,
			.27,
			.075,
			.08
		]
	],
	paint: { head: ca(2, [
		[
			.16,
			.74,
			.18,
			.055
		],
		[
			.27,
			.54,
			.24,
			.045
		],
		[
			.06,
			.92,
			.06,
			.035
		],
		[
			.3,
			.6,
			-.26,
			.06
		],
		[
			.14,
			.84,
			-.2,
			.05
		]
	]) },
	face: di({
		eye: [
			.225,
			0,
			.15,
			.175
		],
		mouth: [
			-.18,
			1.05,
			-1
		],
		blush: [
			.38,
			-.15,
			.9
		]
	})
}, {
	limbs: [
		...sa(.22, -.27, (e) => ({
			curl: [.2, .05],
			way: [
				.5,
				e,
				0
			],
			air: [
				.25,
				e * .4 - .75,
				0
			]
		}), {
			role: "tentacle",
			up: 1,
			joints: 4,
			long: .56,
			step: .017,
			swing: .24,
			blobs: [[
				"s",
				0,
				.08,
				0,
				0,
				-.52,
				0,
				.115,
				.05,
				.02
			], [
				"e",
				0,
				-.54,
				0,
				.062,
				.062,
				.062,
				.03
			]],
			paint: [[
				2,
				"b",
				-.12,
				-.36,
				0,
				.09,
				.34,
				.16,
				.12
			]]
		}),
		{
			role: "tentacle",
			up: 1,
			at: [
				.34,
				-.2,
				.06
			],
			way: [
				1,
				.1,
				0
			],
			air: [
				.5,
				-.8,
				0
			],
			curl: [.22, .05],
			joints: 5,
			long: .8,
			step: .016,
			swing: .2,
			late: 2,
			blobs: [[
				"s",
				0,
				.06,
				0,
				0,
				-.68,
				0,
				.06,
				.036,
				.02
			], [
				"e",
				0,
				-.76,
				0,
				.075,
				.13,
				.05,
				.04,
				4
			]]
		},
		{
			role: "fin",
			up: 1,
			at: [
				.12,
				.86,
				-.07
			],
			way: [
				1.75,
				-.1,
				0
			],
			joints: 1,
			long: .36,
			step: .018,
			swing: 1.3,
			blobs: [[
				"e",
				-.02,
				-.17,
				0,
				.21,
				.2,
				.045,
				.02
			], [
				"e",
				-.1,
				-.1,
				0,
				.17,
				.2,
				.05,
				.1
			]]
		}
	],
	high: .72,
	low: .68,
	beat: 1,
	lean: [
		0,
		.06,
		.24
	],
	ball: [.48, .2]
}), rs = da({
	coat: ui("#c9a6fa", "#a97de8", "#f3e9ff", {
		bare: "#ffb8dc",
		extra: "#e2c4ff",
		nose: "#8a5fd0",
		iris: "#7a4fc4",
		line: "#35205a"
	}),
	tall: 1.95,
	wide: 1.6,
	skull: [
		[
			"e",
			0,
			.1,
			0,
			.62,
			.56,
			.6
		],
		[
			"e",
			0,
			-.16,
			0,
			.62,
			.22,
			.6,
			.1
		],
		...Array.from({ length: 12 }, (e, t) => {
			let n = (t + .5) * (Math.PI / 6);
			return [
				"e",
				Math.cos(n) * .52,
				-.3,
				Math.sin(n) * .5,
				.15,
				.11,
				.15,
				.05
			];
		})
	],
	paint: { head: [[
		1,
		"y",
		-.6,
		-.335,
		.03,
		.012
	], ...ca(2, [
		[
			.24,
			.52,
			.22,
			.1
		],
		[
			.42,
			.42,
			.08,
			.06
		],
		[
			.06,
			.62,
			.06,
			.06
		],
		[
			.3,
			.48,
			-.24,
			.1
		],
		[
			.5,
			.2,
			-.26,
			.07
		],
		[
			0,
			.42,
			-.42,
			.09
		]
	])] },
	face: di({
		eye: [
			.255,
			0,
			.145,
			.17
		],
		mouth: [
			-.16,
			1.1,
			-1
		],
		blush: [
			.44,
			-.13,
			1
		]
	})
}, {
	limbs: [
		...sa(.42, -.26, (e) => ({
			way: [
				.16,
				e,
				0
			],
			air: [
				.3,
				e * .3 - .9,
				0
			],
			curl: [-.04, 0]
		}), {
			role: "tentacle",
			up: 1,
			joints: 6,
			long: .86,
			step: .0165,
			swing: .16,
			blobs: Array.from({ length: 8 }, (e, t) => [
				"e",
				0,
				.02 - t * .118,
				0,
				.068 - t * .004,
				.085,
				.062 - t * .004,
				.05
			])
		}),
		{
			role: "tentacle",
			up: 1,
			at: [
				.13,
				-.24,
				.14
			],
			way: [
				.1,
				1.2,
				0
			],
			air: [
				.35,
				-1,
				0
			],
			joints: 4,
			long: .6,
			step: .018,
			swing: .1,
			late: 1,
			blobs: Array.from({ length: 6 }, (e, t) => [
				"e",
				(t % 2 ? 1 : -1) * .035,
				-t * .105,
				0,
				.09 - t * .007,
				.075,
				.06,
				.04,
				2
			])
		},
		{
			role: "tentacle",
			up: 1,
			at: [
				.12,
				-.24,
				-.14
			],
			way: [
				.1,
				-1.2,
				0
			],
			air: [
				.35,
				-1.2,
				0
			],
			joints: 4,
			long: .6,
			step: .018,
			swing: .1,
			late: 3,
			blobs: Array.from({ length: 6 }, (e, t) => [
				"e",
				(t % 2 ? -1 : 1) * .035,
				-t * .105,
				0,
				.09 - t * .007,
				.075,
				.06,
				.04,
				2
			])
		}
	],
	high: 1.1,
	low: 1,
	beat: .7,
	lean: [
		0,
		.05,
		.22
	],
	ball: [.58, .2],
	glow: {
		at: [
			0,
			0,
			0
		],
		size: 1.05
	}
}), is = (e, t, n = .6) => ({
	role: "leg",
	at: e,
	foot: t,
	way: [
		1.1,
		Math.atan2(e[2], e[0]),
		0
	],
	knee: [
		1,
		1.8,
		0
	],
	joints: 2,
	long: n,
	step: .017,
	blobs: [
		[
			"s",
			0,
			0,
			0,
			0,
			-n / 2,
			0,
			.082,
			.072,
			.02
		],
		[
			"s",
			0,
			-n / 2,
			0,
			0,
			-n,
			0,
			.072,
			.03,
			.02
		],
		[
			"e",
			0,
			-n / 2,
			0,
			.08,
			.08,
			.08,
			.03
		]
	],
	paint: [[
		1,
		"y",
		-2,
		-n + .09,
		.03
	]]
}), as = da({
	coat: ui("#f0463c", "#c92a2e", "#ffe0cf", {
		extra: "#ff7a5c",
		nose: "#c92a2e",
		iris: "#3a2a2a",
		line: "#4a1214"
	}),
	tall: 1.62,
	wide: 2.35,
	skull: [[
		"e",
		0,
		0,
		0,
		.64,
		.42,
		.48
	], [
		"E",
		.24,
		-.06,
		.04,
		.42,
		.33,
		.42,
		.15
	]],
	head: [[
		"S",
		.19,
		.3,
		.16,
		.21,
		.58,
		.2,
		.075,
		.066,
		.06
	], [
		"E",
		.21,
		.66,
		.2,
		.18,
		.18,
		.175,
		.03
	]],
	paint: { head: [la(-.34, .2, .46, .2, .5), ...ca(4, [
		[
			.3,
			.3,
			.22,
			.06
		],
		[
			.46,
			.2,
			.16,
			.05
		],
		[
			.12,
			.38,
			-.12,
			.07
		],
		[
			.36,
			.28,
			-.18,
			.08
		]
	])] },
	face: di({
		eye: [
			.21,
			.665,
			.12,
			.135
		],
		ring: 1,
		mouth: [
			-.04,
			1.9,
			0
		],
		brow: [
			.21,
			.86,
			0
		],
		blush: [
			.42,
			0,
			1
		]
	})
}, {
	limbs: [
		{
			role: "arm",
			up: 1,
			...na,
			at: [
				.54,
				.04,
				.2
			],
			way: [
				1.75,
				.45,
				0
			],
			curl: [.75, .1],
			joints: 2,
			long: .52,
			step: .019,
			blobs: [
				[
					"s",
					0,
					0,
					0,
					0,
					-.26,
					0,
					.085,
					.08,
					.02
				],
				[
					"s",
					0,
					-.26,
					0,
					0,
					-.52,
					0,
					.08,
					.1,
					.02
				],
				[
					"e",
					.01,
					-.65,
					0,
					.215,
					.2,
					.15,
					.06
				],
				[
					"s",
					-.11,
					-.72,
					0,
					-.07,
					-1.02,
					0,
					.125,
					.04,
					.06
				]
			]
		},
		{
			role: "claw",
			on: 0,
			at: [
				.11,
				-.47,
				0
			],
			way: [
				.05,
				0,
				0
			],
			joints: 1,
			long: .24,
			step: .016,
			blobs: [[
				"s",
				0,
				.02,
				0,
				.02,
				-.14,
				0,
				.1,
				.07,
				.02
			], [
				"s",
				.02,
				-.14,
				0,
				-.04,
				-.26,
				0,
				.07,
				.034,
				.03
			]]
		},
		is([
			.5,
			-.16,
			.2
		], [.78, .34]),
		is([
			.54,
			-.16,
			0
		], [.9, .02]),
		is([
			.48,
			-.16,
			-.2
		], [.78, -.32])
	],
	gait: "walk",
	high: .56,
	low: .44,
	lean: [
		0,
		0,
		0
	],
	ball: [.5, .2],
	waddle: .09,
	plays: [
		"snap",
		"bubbles",
		"flower",
		"wink"
	]
}), os = da({
	coat: ui("#ff9130", "#ea6a1c", "#ffe08a", {
		extra: "#ffc04a",
		nose: "#ea6a1c",
		iris: "#8a4a1e",
		line: "#43200f"
	}),
	tall: 1.72,
	wide: 1.8,
	skull: [
		[
			"e",
			0,
			0,
			.03,
			.46,
			.43,
			.34
		],
		[
			"s",
			0,
			.16,
			0,
			0,
			.8,
			-.01,
			.28,
			.115,
			.16
		],
		[
			"S",
			.12,
			.05,
			-.01,
			.46,
			.13,
			-.01,
			.28,
			.235,
			.1
		],
		[
			"S",
			.08,
			-.12,
			-.01,
			.26,
			-.34,
			-.01,
			.27,
			.23,
			.1
		]
	],
	head: [
		[
			"e",
			0,
			.76,
			.12,
			.034,
			.034,
			.02,
			.012,
			2
		],
		[
			"e",
			0,
			.62,
			.165,
			.042,
			.042,
			.022,
			.012,
			2
		],
		[
			"E",
			.1,
			.48,
			.21,
			.036,
			.036,
			.024,
			.012,
			2
		]
	],
	face: di({
		eye: [
			.185,
			.07,
			.125,
			.15
		],
		mouth: [
			-.1,
			1.15,
			-1
		],
		blush: [
			.33,
			-.07,
			.9
		]
	})
}, {
	limbs: [{
		role: "arm",
		up: 1,
		...na,
		at: [
			.34,
			.1,
			-.02
		],
		way: [
			1.78,
			0,
			0
		],
		curl: [.06, .05],
		joints: 3,
		long: .62,
		step: .022,
		blobs: [
			[
				"s",
				0,
				.02,
				0,
				0,
				-.52,
				0,
				.245,
				.11,
				.02
			],
			[
				"e",
				0,
				-.5,
				.12,
				.034,
				.034,
				.02,
				.012,
				2
			],
			[
				"e",
				.02,
				-.36,
				.165,
				.042,
				.042,
				.022,
				.012,
				2
			]
		]
	}, {
		role: "leg",
		at: [
			.2,
			-.24,
			-.02
		],
		foot: [.42, .02],
		way: [
			.5,
			0,
			0
		],
		knee: [
			.4,
			0,
			1
		],
		joints: 2,
		long: .52,
		step: .022,
		blobs: [
			[
				"s",
				0,
				.02,
				0,
				0,
				-.62 + .16,
				0,
				.235,
				.12,
				.02
			],
			[
				"e",
				0,
				-.4,
				.125,
				.034,
				.034,
				.02,
				.012,
				2
			],
			[
				"e",
				.03,
				-.27,
				.165,
				.042,
				.042,
				.022,
				.012,
				2
			]
		]
	}],
	gait: "walk",
	high: .74,
	low: .66,
	lean: [
		0,
		0,
		0
	],
	ball: [.42, .2],
	waddle: .16,
	plays: ["flower", "wink"]
}), ss = (e, t, n) => ({
	role: "arm",
	...na,
	at: e,
	way: [
		.75,
		.6,
		0
	],
	curl: [.12, .3],
	joints: 2,
	long: n,
	step: .018,
	blobs: [[
		"s",
		0,
		0,
		0,
		0,
		-n,
		0,
		.07,
		.066,
		.02,
		t
	], [
		"e",
		0,
		-n,
		0,
		.078,
		.078,
		.078,
		.03,
		t
	]]
}), cs = (e, t, n, r = .24) => ({
	role: "leg",
	at: e,
	foot: t,
	way: [
		.35,
		.3,
		0
	],
	joints: 2,
	long: r,
	step: .018,
	blobs: [[
		"s",
		0,
		.02,
		0,
		0,
		-r,
		0,
		.076,
		.07,
		.02,
		n
	], [
		"e",
		0,
		-r + .012,
		.045,
		.095,
		.06,
		.12,
		.03,
		n
	]]
}), ls = [
	-4,
	-3,
	-2,
	-1,
	0,
	1,
	2,
	3,
	4
], us = {
	octopus: ts,
	whale: to,
	fish: so,
	jellyfish: rs,
	crab: as,
	narwhal: ro,
	shark: co,
	seahorse: es,
	pufferfish: lo,
	dolphin: io,
	squid: ns,
	shell: da({
		coat: ui("#ff9fb6", "#f0708f", "#ffe9ec", {
			bare: "#ffb3c4",
			extra: "#ffc6d2",
			nose: "#f0708f",
			iris: "#a8456a",
			line: "#4f1d33"
		}),
		tall: 1.66,
		wide: 1.7,
		skull: [
			[
				"e",
				0,
				-.06,
				.04,
				.46,
				.44,
				.27
			],
			[
				"E",
				.19,
				-.5,
				0,
				.17,
				.09,
				.1,
				.05
			],
			...ls.map((e) => {
				let [t, n] = [e * .262, 1.1 - .012 * e * e];
				return [
					"s",
					Math.sin(t) * .1,
					-.44,
					0,
					Math.sin(t) * n * .78,
					-.46 + Math.cos(t) * n,
					0,
					.09,
					.15,
					.035
				];
			})
		],
		paint: { head: [[
			2,
			"b",
			0,
			-.52,
			0,
			.5,
			.6,
			.9,
			.42
		], ...ls.slice(0, 8).map((e) => {
			let t = (e + .5) * .262;
			return [
				1,
				"f",
				Math.sin(t) * .52,
				-.44 + Math.cos(t) * .72,
				Math.sin(t) * .88,
				-.46 + Math.cos(t) * 1.18,
				.012,
				.03,
				.03
			];
		})] },
		face: di({
			eye: [
				.205,
				-.04,
				.13,
				.155
			],
			mouth: [
				-.2,
				1.1,
				-1
			],
			blush: [
				.35,
				-.18,
				1
			]
		})
	}, {
		limbs: [ss([
			.42,
			-.2,
			.12
		], 3, .24), cs([
			.16,
			-.48,
			.04
		], [.18, .1], 3)],
		gait: "walk",
		high: .72,
		low: .62,
		lean: [
			0,
			0,
			0
		],
		ball: [.5, .2],
		waddle: .13,
		plays: ["flower", "wink"]
	}),
	seal: ao,
	coral: da({
		coat: ui("#f4566e", "#d23a58", "#f6dca4", {
			bare: "#ffb4bd",
			extra: "#ff8d9c",
			nose: "#d23a58",
			iris: "#9a3048",
			line: "#4a1424"
		}),
		tall: 1.9,
		wide: 1.85,
		skull: [
			[
				"s",
				0,
				-.2,
				0,
				0,
				.3,
				0,
				.35,
				.3,
				.1
			],
			[
				"e",
				0,
				-.04,
				.02,
				.41,
				.36,
				.35,
				.12
			],
			[
				"s",
				.02,
				.24,
				0,
				.06,
				.78,
				0,
				.19,
				.12,
				.14
			],
			[
				"s",
				-.04,
				.34,
				0,
				-.26,
				.66,
				.02,
				.13,
				.1,
				.08
			],
			[
				"s",
				.05,
				.6,
				0,
				.24,
				.82,
				.02,
				.105,
				.085,
				.06
			]
		],
		paint: { head: [
			[
				3,
				"b",
				.07,
				.94,
				0,
				.17,
				.14,
				.2,
				.2
			],
			[
				3,
				"b",
				-.32,
				.76,
				.02,
				.13,
				.12,
				.2,
				.2
			],
			[
				3,
				"b",
				.3,
				.9,
				.02,
				.11,
				.11,
				.2,
				.2
			],
			...ca(4, [[
				.24,
				.24,
				.2,
				.04
			], [
				.28,
				-.24,
				.22,
				.045
			]])
		] },
		torso: [
			[
				"e",
				0,
				-.02,
				0,
				.66,
				.14,
				.52,
				.1,
				2
			],
			[
				"e",
				-.3,
				.02,
				.2,
				.26,
				.11,
				.24,
				.1,
				2
			],
			[
				"E",
				.4,
				.075,
				.3,
				.06,
				.04,
				.055,
				.015,
				5
			],
			[
				"e",
				.1,
				.1,
				.43,
				.045,
				.035,
				.04,
				.015,
				3
			]
		],
		face: di({
			eye: [
				.185,
				.02,
				.125,
				.15
			],
			mouth: [
				-.15,
				1.1,
				-1
			],
			blush: [
				.31,
				-.12,
				.9
			]
		})
	}, {
		limbs: [{
			role: "arm",
			up: 1,
			...na,
			at: [
				.24,
				.08,
				0
			],
			way: [
				2.1,
				.1,
				0
			],
			curl: [.42, 0],
			joints: 2,
			long: .5,
			step: .02,
			blobs: [[
				"s",
				0,
				.02,
				0,
				0,
				-.6,
				0,
				.14,
				.095,
				.02
			], [
				"s",
				-.02,
				-.275,
				0,
				-.26,
				-.45,
				0,
				.095,
				.08,
				.06
			]],
			paint: [[
				3,
				"b",
				0,
				-.67,
				0,
				.15,
				.13,
				.2,
				.2
			], [
				3,
				"b",
				-.31,
				-.485,
				0,
				.11,
				.12,
				.2,
				.2
			]]
		}],
		gait: "walk",
		high: .16,
		low: .16,
		head: [
			0,
			.52,
			0
		],
		lean: [
			0,
			0,
			0
		],
		ball: [.36, .5],
		waddle: .14,
		rooted: 1,
		plays: ["flower", "wink"]
	}),
	angler: uo,
	starfish: os
}, Y = (e, t, n, r = {}) => ({
	coat: e,
	stripe: t,
	light: n,
	bare: "#ff9c98",
	extra: "#f0b64c",
	nose: "#e0525f",
	line: "#2a1512",
	iris: "#b35c26",
	...r
}), X = (e = {}) => ({
	eye: [
		.32,
		-.085,
		.162,
		.182
	],
	mouth: [
		-.302,
		1,
		.062
	],
	nose: [
		-.222,
		1,
		0
	],
	brow: [
		.295,
		.185,
		.9
	],
	blush: [
		.49,
		-.3,
		.5
	],
	...e
}), ds = [[
	"E",
	.075,
	-.3,
	.505,
	.135,
	.1,
	.115,
	.16
], [
	"e",
	0,
	-.385,
	.45,
	.13,
	.09,
	.12,
	.12
]], ec = [[
	"S",
	.58,
	-.12,
	.1,
	.77,
	-.165,
	.05,
	.13,
	.012,
	.09
], [
	"S",
	.52,
	-.26,
	.1,
	.69,
	-.335,
	.05,
	.12,
	.012,
	.08
]], tc = [
	"s",
	0,
	.5,
	.04,
	.02,
	.62,
	.1,
	.07,
	.012,
	.12
], nc = (e, t, n, r = -.29, i = 0, a = .07) => [
	"e",
	0,
	r,
	.44,
	e,
	t,
	n,
	a,
	i
], rc = [[
	"e",
	0,
	.05,
	-.02,
	.55,
	.5,
	.5
], [
	"E",
	.17,
	-.17,
	.07,
	.37,
	.29,
	.38,
	.2
]], ic = [
	2,
	"b",
	0,
	.06,
	.32,
	.25,
	.31,
	.26,
	.08
], ac = [
	2,
	"R",
	3.2,
	-1,
	3.2,
	1,
	.79,
	.79,
	.11
], oc = [
	2,
	"y",
	-2,
	-.4,
	.018
], sc = [
	2,
	"y",
	-2,
	-.342,
	.018
], cc = [
	2,
	"m",
	.46,
	-.43,
	.215,
	.115,
	.24
], lc = (e, t, n = {}) => ({
	form: 0,
	at: [
		.465,
		.32,
		0
	],
	size: [
		e,
		t,
		.15
	],
	roll: 0,
	yaw: .42,
	nod: 0,
	fluff: 1,
	...n
}), uc = (e, t, n, r, i, a = {}) => ({
	form: 1,
	at: [
		n,
		r,
		0
	],
	size: [
		e,
		t,
		.13
	],
	roll: i,
	yaw: .3,
	nod: 0,
	...a
}), dc = (e, t, n, r, i, a = {}) => ({
	form: 2,
	at: [
		n,
		r,
		0
	],
	size: [
		e,
		t,
		.13
	],
	roll: i,
	yaw: .25,
	nod: 0,
	...a
}), el = (e, t = 0) => ({
	long: .034,
	thick: [
		e * .8,
		e,
		e * .9
	],
	tint: t,
	pose: [
		0,
		.2,
		0,
		.3
	]
});
function tl(e, t, [n, r, i], [a, o, s], c, l) {
	let u = [];
	for (let d = 0; d < t; d++) {
		let f = 1 - (d + .5) * 2 / t, p = Math.sqrt(1 - f * f), m = [
			Math.cos(d * 2.39996 + .4) * p,
			f,
			Math.sin(d * 2.39996 + .4) * p
		];
		if (!l(m)) continue;
		let h = c * (.75 + .5 * (d * 7 % 5 / 4));
		u.push([
			e,
			"b",
			...[
				n + m[0] * a,
				r + m[1] * o,
				i + m[2] * s,
				h,
				h * (.85 + d * 3 % 4 * .12),
				h
			].map((e) => Math.round(e * 1e3) / 1e3),
			.14
		]);
	}
	return u;
}
var nl = (e, t, n, r, i, a = 4) => Array.from({ length: e }, (o, s) => {
	let c = t + (n - t) * s / (e - 1), l = .75 + .25 * Math.sin(s / (e - 1) * Math.PI), [u, d] = [Math.cos(c), Math.sin(c)];
	return [
		"s",
		...[
			0,
			.03 + .54 * d,
			-.02 + .58 * u,
			0,
			.03 + (.56 + r * l) * d,
			-.02 + (.6 + r * l) * u,
			i * l,
			i * .25
		].map((e) => Math.round(e * 1e3) / 1e3),
		.012,
		a,
		0
	];
}), rl = (e, t, n, r, i = 4) => Array.from({ length: e }, (a, o) => {
	let s = Math.round((.36 - .5 * o / (e - 1)) * 1e3) / 1e3;
	return [
		"s",
		0,
		s,
		r + .06 - .05 * o,
		0,
		s + .02,
		r - t - .03 * o,
		n,
		n * .25,
		.012,
		i,
		0
	];
}), il = (e, t, n = []) => ({
	bone: "chest",
	step: .02,
	blobs: [[
		"o",
		0,
		e,
		.01,
		t,
		.062,
		.085,
		.03,
		4,
		0
	], ...n]
}), al = { feet: "hoof" }, ol = {
	coat: Y("#fb992f", "#c55a17", "#fff0d8"),
	tall: 2,
	fur: [
		.026,
		.03,
		.042
	],
	head: [
		...ds,
		...ec,
		tc
	],
	ears: lc(1, 1),
	tail: {
		long: .165,
		thick: [
			.092,
			.11,
			.122
		],
		paint: [...[
			.13,
			.33,
			.53,
			.72
		].map((e) => [
			1,
			"y",
			e - .045,
			e + .045,
			.012,
			.006
		]), [
			2,
			"y",
			.818,
			9,
			.018,
			.009
		]]
	},
	paint: {
		head: [
			[
				1,
				"c",
				0,
				.72,
				0,
				1.32,
				.012,
				.062
			],
			[
				1,
				"C",
				.17,
				.88,
				.24,
				1.35,
				.01,
				.05
			],
			[
				1,
				"c",
				0,
				1.3,
				0,
				4.4,
				.05,
				.036
			],
			...[
				[2.05, .4],
				[2.62, .5],
				[3.2, .5],
				[3.72, .4]
			].map(([e, t]) => [
				1,
				"C",
				.16,
				e,
				.16 + t,
				e + .02,
				.085,
				.02,
				.05
			]),
			...[
				[-.01, .42],
				[-.18, .46],
				[-.36, .34]
			].map(([e, t]) => [
				1,
				"S",
				-.26,
				e + .02,
				t - .26,
				e,
				.045,
				.006,
				.025,
				.42
			]),
			cc
		],
		torso: [
			[
				1,
				"R",
				0,
				-1,
				0,
				1,
				.1,
				.1,
				.05
			],
			...[
				[.47, 1.5],
				[.27, 1.75],
				[.07, 1.8],
				[-.13, 1.5]
			].map(([e, t]) => [
				1,
				"R",
				.34,
				e,
				t,
				e - .07,
				.034,
				.008
			]),
			ac
		],
		arm: [
			[
				1,
				"y",
				-.078,
				-.022,
				.014
			],
			[
				1,
				"y",
				-.204,
				-.156,
				.013
			],
			[
				1,
				"y",
				-.32,
				-.28,
				.012
			],
			oc
		],
		leg: [...[
			.12,
			-.02,
			-.16
		].map((e) => [
			1,
			"s",
			-.26,
			e - .03,
			.12,
			e + .03,
			.034,
			.006
		]), sc]
	},
	face: X({
		blush: [
			.47,
			-.3,
			.3
		],
		whiskers: 1
	})
}, sl = {
	...ol,
	coat: Y("#a5a3b3", "#4a4857", "#fbf8f6", {
		bare: "#ffa3b1",
		iris: "#6f8fb8"
	}),
	rest: "LOAF",
	turn: .4,
	tall: 1.5,
	face: X({
		mouth: [
			-.302,
			1,
			.062
		],
		blush: [
			.5,
			-.27,
			.6
		],
		whiskers: 1,
		sleepy: 1
	}),
	paint: {
		...ol.paint,
		head: [...ol.paint.head.slice(0, -1), [
			2,
			"m",
			.52,
			-.4,
			.27,
			.13,
			.2
		]]
	}
}, cl = {
	...ol,
	coat: Y("#fb8a22", "#33201d", "#fff4e4", {
		bare: "#ff9c98",
		nose: "#8a3b3a"
	}),
	tall: 1.94,
	head: [...ds, ...ec],
	ears: uc(.2, .36, .46, .36, .62),
	tail: {
		long: .165,
		thick: [
			.085,
			.09,
			.095
		],
		paint: [...[
			.18,
			.4,
			.62
		].map((e) => [
			1,
			"y",
			e - .045,
			e + .045,
			.012,
			.006
		]), [
			1,
			"y",
			.82,
			9,
			.018,
			.009
		]]
	},
	paint: {
		...ol.paint,
		head: [
			[
				1,
				"c",
				0,
				.66,
				0,
				1.5,
				.016,
				.05
			],
			...[
				[.78, .13],
				[1, .2],
				[1.24, .24]
			].map(([e, t]) => [
				1,
				"C",
				.02,
				e - .02,
				t,
				e + .07,
				.04,
				.012
			]),
			[
				1,
				"c",
				0,
				1.5,
				0,
				4.2,
				.045,
				.036
			],
			...[
				[2.1, .42],
				[2.6, .5],
				[3.1, .5],
				[3.6, .4]
			].map(([e, t]) => [
				1,
				"C",
				.1,
				e,
				.12 + t,
				e + .04,
				.08,
				.012,
				.05
			]),
			...[
				[.06, .4],
				[-.13, .46],
				[-.32, .36]
			].map(([e, t]) => [
				1,
				"S",
				-.26,
				e + .03,
				t - .26,
				e - .02,
				.052,
				.006,
				.025,
				.42
			]),
			[
				2,
				"m",
				.44,
				-.43,
				.2,
				0,
				0
			],
			[
				2,
				"B",
				.3,
				.17,
				.5,
				.12,
				.05,
				.3,
				.3
			]
		]
	},
	face: X({
		nose: [
			-.222,
			1.15,
			0
		],
		blush: [
			.5,
			-.3,
			.45
		],
		whiskers: .8
	})
}, ll = {
	coat: Y("#ffc23f", "#b9601c", "#fff2d2", { nose: "#5b2f26" }),
	tall: 2,
	fur: [
		.02,
		.026,
		.03
	],
	head: [...ds, [
		"q",
		0,
		-.03,
		-.09,
		.7,
		.6,
		.5,
		120,
		.25,
		.125,
		.05,
		1,
		.045,
		.22,
		.36
	]],
	ears: uc(.18, .4, .42, .42, .5, { at: [
		.42,
		.42,
		.16
	] }),
	tail: {
		long: .165,
		thick: [
			.055,
			.055,
			.13
		],
		paint: [[
			1,
			"y",
			.72,
			9,
			.02,
			.012
		]]
	},
	paint: {
		head: [[
			2,
			"m",
			.3,
			-.36,
			.13,
			0,
			0
		]],
		torso: [ac],
		arm: [oc],
		leg: [sc]
	},
	face: X({
		nose: [
			-.222,
			1.2,
			1
		],
		blush: [
			.45,
			-.28,
			.5
		],
		whiskers: .7
	})
}, ul = {
	coat: Y("#e59a4b", "#a85a22", "#fff3df", {
		nose: "#33211f",
		bare: "#ffb09e"
	}),
	tall: 1.86,
	fur: [
		.02,
		.026,
		.03
	],
	head: [nc(.23, .17, .2), [
		"e",
		0,
		-.4,
		.42,
		.13,
		.08,
		.14,
		.08
	]],
	ears: {
		form: 2,
		at: [
			.62,
			.36,
			-.02
		],
		size: [
			.27,
			.86,
			.13
		],
		roll: 2.86,
		yaw: -.85,
		nod: 0,
		full: 1,
		back: 1,
		inner: 1
	},
	tail: {
		long: .09,
		thick: [
			.09,
			.09,
			.07
		],
		pose: [
			.9,
			.5,
			.2,
			.9
		],
		paint: [[
			2,
			"y",
			.36,
			9,
			.02,
			.01
		]]
	},
	paint: {
		head: [[
			2,
			"m",
			.42,
			-.43,
			.24,
			.13,
			1.4
		], [
			2,
			"c",
			0,
			.5,
			0,
			2.3,
			.13,
			.1,
			.04
		]],
		torso: [[
			1,
			"b",
			.3,
			.02,
			-.18,
			.2,
			.22,
			.2,
			.1
		], ac],
		arm: [[
			2,
			"y",
			-2,
			-.33,
			.018
		]],
		leg: [[
			1,
			"b",
			.14,
			.02,
			-.1,
			.16,
			.15,
			.17,
			.1
		], sc]
	},
	face: X({
		nose: [
			-.205,
			1.35,
			1
		],
		mouth: [
			-.305,
			1,
			.062
		],
		grin: .5,
		blush: [
			.5,
			-.3,
			.5
		]
	})
}, dl = {
	...ol,
	coat: Y("#7f8296", "#4c4f61", "#fdfbfa", {
		nose: "#2b2430",
		extra: "#2f86dd",
		iris: "#5f9fe0",
		bare: "#ffa6ac"
	}),
	tall: 2.02,
	head: [nc(.2, .15, .19), ...ec],
	ears: lc(.92, 1.06, { roll: -.08 }),
	tail: {
		long: .15,
		thick: [
			.1,
			.17,
			.09
		],
		paint: [[
			2,
			"y",
			.66,
			9,
			.02,
			.012
		]]
	},
	more: [il(.42, .27, [[
		"s",
		0,
		.4,
		.26,
		0,
		.2,
		.37,
		.1,
		.02,
		.05,
		4,
		0
	], [
		"S",
		.06,
		.38,
		.27,
		.11,
		.31,
		.33,
		.07,
		.03,
		.04,
		4,
		0
	]])],
	paint: {
		head: [
			[
				1,
				"c",
				0,
				.6,
				0,
				3,
				.1,
				.2,
				.1
			],
			[
				2,
				"m",
				.5,
				-.4,
				.27,
				.07,
				.36
			],
			[
				2,
				"B",
				.29,
				.16,
				.5,
				.17,
				.075,
				.3,
				.3
			]
		],
		torso: [ac],
		arm: [[
			2,
			"y",
			-2,
			-.3,
			.02
		]],
		leg: [[
			2,
			"y",
			-2,
			-.25,
			.02
		]]
	},
	face: X({
		nose: [
			-.21,
			1.25,
			1
		],
		grin: .25,
		whiskers: 0
	})
}, eu = {
	...ol,
	coat: Y("#fb7f26", "#4a241d", "#fffaf2", { nose: "#33201f" }),
	tall: 2.06,
	head: [
		nc(.15, .12, .22),
		[
			"S",
			.56,
			-.14,
			.12,
			.84,
			-.2,
			.06,
			.16,
			.012,
			.1
		],
		[
			"S",
			.5,
			-.28,
			.12,
			.7,
			-.38,
			.06,
			.12,
			.012,
			.08
		]
	],
	ears: lc(1.02, 1.2, { tip: 1 }),
	tail: {
		long: .165,
		thick: [
			.08,
			.2,
			.075
		],
		paint: [[
			2,
			"y",
			.66,
			9,
			.02,
			.014
		]]
	},
	paint: {
		head: [[
			2,
			"m",
			.66,
			-.42,
			.21,
			0,
			0
		]],
		torso: [ac],
		arm: [[
			1,
			"y",
			-2,
			-.3,
			.018
		]],
		leg: [[
			1,
			"y",
			-2,
			-.3,
			.018
		]]
	},
	face: X({
		nose: [
			-.235,
			1.15,
			1
		],
		mouth: [
			-.325,
			.9,
			.05
		]
	})
}, tu = {
	...ul,
	coat: Y("#f0a75c", "#c06f2c", "#fff5e6", {
		nose: "#33211f",
		extra: "#ef4f5f"
	}),
	tall: 1.95,
	rest: "STAND",
	turn: .6,
	head: [nc(.19, .14, .22), ...ec],
	ears: lc(.86, .92, { fluff: void 0 }),
	tail: {
		long: .1,
		thick: [
			.09,
			.13,
			.08
		],
		pose: [
			.2,
			.9,
			.4,
			2.6
		],
		paint: [[
			2,
			"y",
			.4,
			9,
			.02,
			.01
		]]
	},
	more: [il(.4, .27)],
	paint: {
		head: [[
			2,
			"m",
			.56,
			-.41,
			.24,
			0,
			0
		], [
			2,
			"B",
			.27,
			.17,
			.5,
			.09,
			.05,
			.3,
			.3
		]],
		torso: [ac],
		arm: [oc],
		leg: [sc]
	},
	face: X({
		nose: [
			-.21,
			1.25,
			1
		],
		grin: .55
	})
}, nu = {
	...ol,
	rest: "PLOP",
	coat: Y("#8c8a9c", "#363242", "#fbf7f5", {
		nose: "#241f2b",
		bare: "#d98a98",
		iris: "#c0733a"
	}),
	tall: 1.92,
	head: [nc(.18, .13, .2), ...ec],
	ears: uc(.17, .36, .45, .36, .5),
	tail: {
		long: .16,
		thick: [
			.1,
			.15,
			.11
		],
		paint: [...[
			.16,
			.38,
			.6
		].map((e) => [
			1,
			"y",
			e - .052,
			e + .052,
			.012,
			.008
		]), [
			1,
			"y",
			.8,
			9,
			.018,
			.01
		]]
	},
	paint: {
		head: [
			[
				2,
				"m",
				.62,
				-.36,
				.2,
				.07,
				.4
			],
			[
				2,
				"B",
				.34,
				.12,
				.45,
				.31,
				.11,
				.5,
				.12
			],
			[
				1,
				"B",
				.36,
				-.1,
				.45,
				.29,
				.185,
				.6,
				.1
			],
			[
				1,
				"S",
				.3,
				-.16,
				-.05,
				-.24,
				.12,
				.05,
				.03,
				.42
			]
		],
		torso: [ic],
		arm: [[
			1,
			"y",
			-2,
			-.36,
			.018
		]],
		leg: [[
			1,
			"y",
			-2,
			-.31,
			.018
		]]
	},
	face: X({
		nose: [
			-.215,
			1.25,
			1
		],
		blush: [
			.47,
			-.34,
			.3
		],
		brow: [
			.29,
			.2,
			0
		]
	})
}, ru = {
	...nu,
	rest: "PLOP",
	coat: Y("#d9622b", "#4b231d", "#fff6ea", {
		nose: "#2b1a1c",
		bare: "#ffe0cf"
	}),
	tall: 1.98,
	fat: 1.1,
	ears: lc(.95, .95, { fluff: 1 }),
	tail: {
		long: .17,
		thick: [
			.12,
			.17,
			.12
		],
		paint: [...[
			.14,
			.34,
			.54,
			.74
		].map((e) => [
			2,
			"y",
			e - .04,
			e + .04,
			.012,
			.008
		]), [
			1,
			"y",
			.9,
			9,
			.018,
			.01
		]]
	},
	paint: {
		head: [
			[
				2,
				"m",
				.3,
				-.38,
				.15,
				0,
				0
			],
			[
				2,
				"B",
				.29,
				.14,
				.5,
				.1,
				.06,
				.3,
				.2
			],
			[
				2,
				"B",
				.62,
				-.2,
				.25,
				.17,
				.16,
				.3,
				.14
			],
			[
				1,
				"F",
				.33,
				-.27,
				.4,
				-.5,
				.045,
				.07,
				.03
			]
		],
		torso: [[
			1,
			"R",
			3.2,
			-1,
			3.2,
			1,
			.9,
			.9,
			.11
		]],
		arm: [[
			1,
			"y",
			-2,
			.02,
			.03
		]],
		leg: [[
			1,
			"y",
			-2,
			-.12,
			.03
		]]
	}
}, iu = {
	rest: "PLOP",
	coat: Y("#a9602c", "#6f3a1a", "#f6d3a3", { nose: "#33201d" }),
	tall: 1.92,
	fur: [
		.024,
		.03,
		.03
	],
	fat: 1.2,
	limbs: [1.1, 1.05],
	head: [nc(.24, .17, .2, -.3, 2)],
	ears: uc(.2, .36, .47, .36, .66),
	tail: el(.1),
	paint: {
		torso: [ic],
		arm: [],
		leg: []
	},
	face: X({
		nose: [
			-.215,
			1.35,
			1
		],
		mouth: [
			-.312,
			.95,
			.062
		],
		grin: .5,
		blush: [
			.5,
			-.28,
			.6
		]
	})
}, au = {
	...iu,
	coat: Y("#fbf7f4", "#33303a", "#fffdf9", {
		nose: "#2a262e",
		iris: "#a05a30",
		bare: "#e58c9a"
	}),
	head: [nc(.19, .13, .17)],
	ears: uc(.2, .36, .47, .36, .66, {
		back: 1,
		inner: 1,
		full: 1
	}),
	tail: el(.1, 1),
	paint: {
		head: [[
			1,
			"B",
			.335,
			-.105,
			.5,
			.235,
			.25,
			.5,
			.07
		]],
		torso: [[
			1,
			"y",
			.3,
			2,
			.03
		]],
		arm: [[
			1,
			"y",
			-2,
			2,
			.02
		]],
		leg: [[
			1,
			"y",
			-2,
			2,
			.02
		]]
	},
	face: X({
		nose: [
			-.215,
			1.15,
			1
		],
		blush: [
			.52,
			-.33,
			.6
		],
		brow: [
			.29,
			.22,
			0
		]
	})
}, ou = {
	...iu,
	coat: Y("#9d9bb0", "#6d6a80", "#fbf5f2", {
		nose: "#2f2b38",
		bare: "#ff9aa8"
	}),
	tall: 1.84,
	fat: 1.16,
	head: [],
	ears: uc(.29, .5, .5, .2, .92, { fur: .06 }),
	tail: void 0,
	face: X({
		nose: [
			-.17,
			1.12,
			2
		],
		mouth: [
			-.345,
			.85,
			0
		],
		blush: [
			.5,
			-.28,
			.5
		],
		eye: [
			.335,
			-.085,
			.145,
			.165
		]
	})
}, su = {
	...iu,
	coat: Y("#a09db1", "#75728a", "#fdf6f2", {
		nose: "#4a3a44",
		bare: "#ff9aa6"
	}),
	tall: 1.98,
	fat: 1.1,
	limbs: [.92, .95],
	head: [nc(.13, .1, .18, -.29)],
	ears: uc(.33, .6, .43, .3, .82),
	tail: {
		long: .17,
		thick: [
			.045,
			.038,
			.024
		],
		tint: 3,
		pose: [
			1.2,
			-.12,
			.8,
			1.9
		]
	},
	face: X({
		nose: [
			-.235,
			1,
			1
		],
		mouth: [
			-.31,
			.85,
			.05
		],
		blush: [
			.49,
			-.3,
			.6
		],
		whiskers: .7
	})
}, cu = {
	...iu,
	coat: Y("#fba13c", "#d9772a", "#fff6e8", { nose: "#6b3a34" }),
	tall: 1.84,
	fat: 1.42,
	limbs: [.85, .85],
	head: [...ds, [
		"E",
		.44,
		-.28,
		.12,
		.33,
		.27,
		.36,
		.14
	]],
	ears: uc(.18, .32, .46, .38, .6),
	tail: el(.06, 2),
	paint: {
		head: [[
			2,
			"m",
			.6,
			-.42,
			.25,
			.11,
			.36
		]],
		torso: [[
			2,
			"R",
			3.2,
			-1,
			3.2,
			1,
			1.5,
			1.5,
			.12
		]],
		arm: [[
			2,
			"y",
			-2,
			-.2,
			.03
		]],
		leg: [[
			2,
			"y",
			-2,
			-.24,
			.03
		]]
	},
	face: X({
		nose: [
			-.23,
			1,
			1
		],
		blush: [
			.52,
			-.3,
			.6
		],
		whiskers: .6
	})
}, lu = {
	...iu,
	coat: Y("#94552f", "#5f3420", "#f5d9b4", { nose: "#2e1d1c" }),
	tall: 1.84,
	fat: 1.22,
	head: [[
		"E",
		.1,
		-.3,
		.46,
		.17,
		.12,
		.15,
		.1
	]],
	ears: uc(.1, .2, .6, .18, .95, {
		full: 1,
		inner: 1
	}),
	tail: {
		long: .15,
		thick: [
			.13,
			.11,
			.05
		],
		pose: [
			1,
			-.06,
			.7,
			.05
		]
	},
	paint: {
		head: [[
			2,
			"m",
			.56,
			-.38,
			.27,
			0,
			0
		]],
		torso: [ac],
		arm: [],
		leg: []
	},
	face: X({
		nose: [
			-.205,
			1.45,
			1
		],
		mouth: [
			-.312,
			1,
			.062
		],
		blush: [
			.5,
			-.29,
			.5
		],
		whiskers: .8
	})
}, uu = {
	...iu,
	coat: Y("#b97743", "#7d4a2a", "#d9a06c", { nose: "#4a2c20" }),
	tall: 1.78,
	fat: 1.36,
	head: [[
		"e",
		0,
		-.2,
		.36,
		.37,
		.3,
		.38,
		.14
	]],
	ears: uc(.11, .2, .46, .44, .35, { inner: 1 }),
	tail: el(.06),
	paint: {
		head: [[
			1,
			"b",
			0,
			-.13,
			.76,
			.24,
			.16,
			.16,
			.3
		]],
		torso: [],
		arm: [[
			1,
			"y",
			-2,
			-.42,
			.02
		]],
		leg: [[
			1,
			"y",
			-2,
			-.36,
			.02
		]]
	},
	face: X({
		nose: void 0,
		nostrils: [
			.085,
			-.1,
			.028,
			.02
		],
		mouth: [
			-.29,
			1.05,
			.08
		],
		eye: [
			.42,
			.06,
			.1,
			.115
		],
		brow: [
			.41,
			.24,
			.6
		],
		blush: [
			.54,
			-.18,
			.4
		]
	})
}, du = {
	...iu,
	coat: Y("#b08a66", "#5d4230", "#f8e3c6", { nose: "#33221e" }),
	tall: 1.84,
	fat: 1.24,
	fur: [
		.034,
		.045,
		.04
	],
	head: [nc(.17, .12, .16)],
	ears: uc(.1, .2, .6, .2, .9, {
		full: 1,
		inner: 0
	}),
	tail: el(.08),
	paint: {
		head: [[
			2,
			"b",
			0,
			-.13,
			.5,
			.56,
			.4,
			.5,
			.07
		], [
			1,
			"B",
			.36,
			-.12,
			.45,
			.24,
			.2,
			.5,
			.09
		]],
		torso: [ic],
		arm: [],
		leg: []
	},
	face: X({
		nose: [
			-.215,
			1.3,
			1
		],
		mouth: [
			-.31,
			1.35,
			.05
		],
		blush: [
			.46,
			-.34,
			.5
		],
		brow: [
			.29,
			.17,
			0
		]
	})
}, ed = {
	...iu,
	coat: Y("#a5602f", "#6f3b1c", "#fcd2a4", {
		nose: "#7a4628",
		bare: "#f9b98e"
	}),
	tall: 1.92,
	fat: 1.12,
	head: [nc(.27, .16, .13, -.3), [
		"s",
		0,
		.5,
		.06,
		.05,
		.68,
		.14,
		.09,
		.03,
		.08
	]],
	ears: uc(.2, .36, .58, -.04, 1.5),
	tail: {
		long: .18,
		thick: [
			.055,
			.052,
			.05
		],
		pose: [
			1.25,
			-.1,
			.25,
			4.6
		]
	},
	paint: {
		head: [[
			2,
			"b",
			0,
			-.25,
			.5,
			.52,
			.27,
			.5,
			.06
		], [
			2,
			"B",
			.24,
			.02,
			.5,
			.26,
			.27,
			.5,
			.06
		]],
		torso: [ic],
		arm: [[
			2,
			"y",
			-2,
			-.4,
			.02
		]],
		leg: [[
			2,
			"y",
			-2,
			-.345,
			.02
		]]
	},
	face: X({
		nose: void 0,
		nostrils: [
			.028,
			-.215,
			.013,
			.01
		],
		mouth: [
			-.31,
			1.35,
			0
		],
		blush: [
			.47,
			-.27,
			.6
		]
	})
}, td = {
	...ol,
	rest: "PLOP",
	coat: Y("#b5672f", "#7c4119", "#fde0b8", { nose: "#4a2a22" }),
	tall: 1.98,
	head: [...ds, [
		"E",
		.4,
		-.26,
		.14,
		.3,
		.24,
		.34,
		.12
	]],
	ears: dc(.17, .4, .42, .36, .32, { fur: .045 }),
	tail: {
		long: .23,
		thick: [
			.12,
			.24,
			.23
		],
		pose: [
			1.3,
			.2,
			-.15,
			1.75
		],
		paint: [[
			1,
			"S",
			0,
			0,
			0,
			2,
			.04,
			.05,
			.05
		]]
	},
	paint: {
		head: [[
			2,
			"m",
			.42,
			-.43,
			.2,
			0,
			0
		], [
			1,
			"c",
			0,
			.9,
			0,
			3.4,
			.06,
			.05,
			.04
		]],
		torso: [ac],
		arm: [],
		leg: []
	},
	face: X({
		nose: [
			-.225,
			1,
			1
		],
		whiskers: .6
	})
}, nd = {
	rest: "PLOP",
	coat: Y("#f3cda4", "#6f4128", "#fde8cd", { nose: "#33211f" }),
	tall: 1.95,
	fur: [
		.012,
		.014,
		.01
	],
	fat: 1.25,
	limbs: [.85, .85],
	head: [nc(.13, .11, .2, -.28), [
		"q",
		0,
		.04,
		-.1,
		.68,
		.55,
		.54,
		150,
		.27,
		.112,
		.012,
		1,
		0,
		.3,
		.44,
		-.72
	]],
	ears: uc(.14, .26, .47, .22, .75, { at: [
		.47,
		.22,
		.34
	] }),
	torso: [
		[
			"s",
			0,
			0,
			0,
			0,
			.4,
			.01,
			.42,
			.3
		],
		[
			"e",
			0,
			-.02,
			.02,
			.45,
			.335,
			.43,
			.1
		],
		[
			"q",
			0,
			.06,
			-.06,
			.42,
			.44,
			.4,
			70,
			.24,
			.11,
			.012,
			1,
			0,
			.55,
			.1,
			-.8
		]
	],
	paint: { torso: [[
		2,
		"b",
		0,
		.06,
		.36,
		.27,
		.31,
		.28,
		.1
	]] },
	face: X({
		nose: [
			-.225,
			1.2,
			1
		],
		mouth: [
			-.31,
			.9,
			.055
		],
		blush: [
			.48,
			-.29,
			.6
		],
		brow: [
			.29,
			.16,
			.8
		]
	})
}, rd = {
	coat: Y("#fdf6f4", "#cdb9c0", "#ffffff", {
		nose: "#f0788c",
		bare: "#ff9fb4",
		iris: "#4a7fb5"
	}),
	tall: 2.5,
	fur: [
		.024,
		.03,
		.045
	],
	fat: .98,
	head: ds,
	ears: uc(.17, .9, .25, .42, .24),
	tail: el(.14, 2),
	paint: {},
	face: X({
		nose: [
			-.225,
			.95,
			0
		],
		blush: [
			.49,
			-.29,
			.6
		],
		brow: [
			.29,
			.18,
			.5
		],
		whiskers: .7
	})
}, id = {
	...ol,
	rest: "PLOP",
	coat: Y("#f0a55c", "#b96c2e", "#ffe9cb", { nose: "#3a241f" }),
	tall: 2.32,
	head: [nc(.18, .14, .23)],
	ears: dc(.17, .66, .34, .4, .4),
	limbs: [.88, 1.15],
	tail: {
		long: .19,
		thick: [
			.13,
			.1,
			.05
		],
		pose: [
			1,
			-.06,
			.4,
			.3
		]
	},
	paint: {
		head: [[
			2,
			"m",
			.34,
			-.42,
			.17,
			0,
			0
		]],
		torso: [
			[
				2,
				"b",
				0,
				.03,
				.32,
				.26,
				.28,
				.27,
				.08
			],
			[
				1,
				"f",
				-.17,
				.12,
				0,
				.075,
				.012,
				.014,
				.014
			],
			[
				1,
				"f",
				.17,
				.12,
				0,
				.075,
				.012,
				.014,
				.014
			]
		],
		arm: [],
		leg: []
	},
	face: X({ nose: [
		-.22,
		1.2,
		1
	] })
}, ad = {
	...ol,
	rest: "PLOP",
	coat: Y("#8457d6", "#4f2f9c", "#cdb4ff", {
		nose: "#3a2068",
		bare: "#ff8fc0",
		iris: "#b46ad8",
		line: "#25124a"
	}),
	tall: 2.22,
	fur: [
		.022,
		.028,
		.03
	],
	head: [nc(.12, .09, .14)],
	ears: dc(.27, .76, .42, .26, .5),
	limbs: [.75, .8],
	fat: .9,
	tail: void 0,
	more: [{
		bone: "wing",
		step: .018,
		blobs: [
			[
				"s",
				0,
				0,
				0,
				.5,
				.2,
				0,
				.05,
				.036,
				.02,
				0,
				0
			],
			[
				"s",
				.5,
				.2,
				0,
				1.08,
				.06,
				0,
				.036,
				.014,
				.02,
				0,
				0
			],
			[
				"s",
				.5,
				.2,
				0,
				.86,
				-.3,
				0,
				.03,
				.012,
				.02,
				0,
				0
			],
			[
				"s",
				.5,
				.2,
				0,
				.46,
				-.42,
				0,
				.03,
				.012,
				.02,
				0,
				0
			],
			[
				"e",
				.26,
				-.03,
				0,
				.27,
				.24,
				.022,
				.03,
				1,
				0
			],
			[
				"e",
				.58,
				-.08,
				0,
				.2,
				.27,
				.022,
				.03,
				0,
				0
			],
			[
				"e",
				.79,
				0,
				0,
				.21,
				.2,
				.022,
				.03,
				1,
				0
			]
		]
	}],
	paint: {
		head: [],
		torso: [ic],
		arm: [],
		leg: []
	},
	face: X({
		nose: [
			-.225,
			.95,
			1
		],
		mouth: [
			-.31,
			1,
			.05
		],
		fangs: 1,
		blush: [
			.49,
			-.29,
			.5
		]
	})
}, od = {
	rest: "PLOP",
	coat: Y("#ff9fb1", "#e06f88", "#ffc5cf", {
		nose: "#ff7f99",
		bare: "#ff8199",
		extra: "#a34e5e",
		line: "#5a1e2e"
	}),
	tall: 1.86,
	fur: [
		.008,
		.01,
		0
	],
	fat: 1.26,
	...al,
	head: [[
		"e",
		0,
		-.23,
		.52,
		.21,
		.155,
		.15,
		.035,
		3
	]],
	ears: dc(.2, .4, .42, .36, .72, {
		nod: .75,
		size: [
			.2,
			.4,
			.1
		]
	}),
	tail: {
		long: .075,
		thick: [
			.04,
			.036,
			.028
		],
		pose: [
			.2,
			.9,
			7.5,
			-.6
		]
	},
	paint: { torso: [[
		2,
		"b",
		0,
		.02,
		.36,
		.25,
		.27,
		.26,
		.2
	]] },
	face: X({
		nose: void 0,
		nostrils: [
			.07,
			-.225,
			.034,
			.046
		],
		mouth: [
			-.415,
			.8,
			0
		],
		blush: [
			.5,
			-.28,
			.6
		],
		eye: [
			.335,
			-.05,
			.145,
			.165
		]
	})
}, sd = {
	rest: "PLOP",
	coat: Y("#fdf8f3", "#352c33", "#fffdf8", {
		extra: "#f0b553",
		bare: "#ff9fae",
		nose: "#e0708a"
	}),
	tall: 2.02,
	fur: [
		.016,
		.02,
		.02
	],
	fat: 1.2,
	...al,
	head: [[
		"e",
		0,
		-.33,
		.4,
		.34,
		.2,
		.26,
		.05,
		3
	], [
		"S",
		.25,
		.46,
		.06,
		.37,
		.7,
		.1,
		.085,
		.028,
		.02,
		4,
		0
	]],
	ears: dc(.15, .44, .56, .2, 1.72, { back: 1 }),
	tail: {
		long: .13,
		thick: [
			.045,
			.042,
			.09
		],
		pose: [
			1.1,
			0,
			.3,
			1.8
		],
		paint: [[
			1,
			"y",
			.56,
			9,
			.02,
			.012
		]]
	},
	paint: {
		head: [[
			1,
			"b",
			.42,
			.02,
			.3,
			.3,
			.36,
			.5,
			.06
		], [
			1,
			"b",
			-.5,
			.2,
			-.35,
			.3,
			.27,
			.35,
			.07
		]],
		torso: [[
			1,
			"b",
			-.25,
			.1,
			-.2,
			.2,
			.2,
			.22,
			.08
		], [
			1,
			"b",
			.32,
			-.06,
			.02,
			.15,
			.17,
			.2,
			.08
		]],
		arm: [[
			1,
			"b",
			.05,
			-.1,
			0,
			.12,
			.09,
			.14,
			.1
		]],
		leg: [[
			1,
			"b",
			.12,
			0,
			.08,
			.14,
			.13,
			.14,
			.1
		]]
	},
	face: X({
		nose: void 0,
		nostrils: [
			.12,
			-.26,
			.038,
			.03
		],
		mouth: [
			-.385,
			1.2,
			0
		],
		eye: [
			.31,
			-.02,
			.145,
			.165
		],
		brow: [
			.29,
			.22,
			.6
		],
		blush: [
			.52,
			-.24,
			.5
		]
	})
};
sd.coat.line = "#2a1a1e";
var cd = {
	...sd,
	coat: Y("#f8efe4", "#b98a63", "#fffdf8", {
		extra: "#8d6f5b",
		bare: "#ffb0a8",
		nose: "#c9706e"
	}),
	tall: 2.06,
	fur: [
		.026,
		.034,
		.03
	],
	fat: 1,
	head: [
		nc(.21, .16, .22),
		[
			"S",
			.2,
			.46,
			.02,
			.27,
			.72,
			-.12,
			.085,
			.05,
			.02,
			4,
			0
		],
		[
			"S",
			.27,
			.72,
			-.12,
			.32,
			.78,
			-.3,
			.05,
			.02,
			.02,
			4,
			0
		],
		[
			"s",
			0,
			-.46,
			.42,
			0,
			-.7,
			.44,
			.08,
			.015,
			.05,
			2,
			.05
		]
	],
	ears: dc(.13, .44, .56, .2, 1.95),
	tail: el(.08),
	paint: {
		head: [[
			1,
			"b",
			0,
			.42,
			.2,
			.2,
			.2,
			.3,
			.2
		]],
		torso: [],
		arm: [],
		leg: []
	},
	face: X({
		nose: [
			-.21,
			1.15,
			0
		],
		mouth: [
			-.3,
			1,
			.06
		],
		brow: [
			.29,
			.19,
			.6
		]
	})
}, ld = {
	coat: Y("#ffc23e", "#b9692a", "#fff0cc", {
		extra: "#7d4526",
		nose: "#5b3320"
	}),
	tall: 2.62,
	fur: [
		.012,
		.014,
		.02
	],
	fat: .95,
	neck: .42,
	rest: "STAND",
	turn: .6,
	...al,
	skull: rc,
	head: [
		[
			"e",
			0,
			-.2,
			.36,
			.25,
			.19,
			.27,
			.08,
			1
		],
		[
			"S",
			.15,
			.48,
			0,
			.18,
			.76,
			0,
			.045,
			.045,
			.02,
			1,
			0
		],
		[
			"E",
			.18,
			.78,
			0,
			.075,
			.075,
			.075,
			.03,
			4,
			0
		]
	],
	ears: dc(.14, .4, .45, .28, 1.2),
	tail: {
		long: .1,
		thick: [
			.045,
			.04,
			.075
		],
		pose: [
			.3,
			-.3,
			.2,
			-.7
		],
		paint: [[
			4,
			"y",
			.42,
			9,
			.02,
			.01
		]]
	},
	more: [{
		bone: "neck",
		step: .022,
		fur: .012,
		blobs: [[
			"s",
			0,
			.06,
			0,
			0,
			-.52,
			0,
			.17,
			.215
		]],
		paint: tl(1, 22, [
			0,
			-.24,
			0
		], [
			.19,
			.36,
			.19
		], .062, () => !0)
	}],
	paint: {
		head: tl(1, 34, [
			0,
			.05,
			-.02
		], [
			.55,
			.5,
			.5
		], .085, (e) => e[2] < .35 && e[1] > -.5),
		torso: tl(1, 30, [
			0,
			.1,
			0
		], [
			.33,
			.45,
			.33
		], .085, (e) => e[2] < .55),
		arm: tl(1, 10, [
			0,
			-.13,
			0
		], [
			.13,
			.24,
			.13
		], .052, () => !0),
		leg: tl(1, 10, [
			0,
			-.08,
			0
		], [
			.18,
			.24,
			.25
		], .07, () => !0)
	},
	face: X({
		nose: void 0,
		nostrils: [
			.075,
			-.13,
			.024,
			.018
		],
		mouth: [
			-.25,
			.95,
			0
		],
		eye: [
			.27,
			.06,
			.13,
			.152
		],
		brow: [
			.26,
			.28,
			.7
		],
		blush: [
			.4,
			-.13,
			.45
		]
	})
}, ud = {
	coat: Y("#cf8142", "#7a4526", "#ffeed3", {
		extra: "#6b3f28",
		nose: "#3a221c"
	}),
	tall: 2.4,
	fur: [
		.018,
		.022,
		.03
	],
	fat: .95,
	neck: .2,
	rest: "STAND",
	turn: .6,
	...al,
	skull: rc,
	head: [nc(.18, .14, .2, -.2)],
	ears: dc(.17, .5, .44, .26, 1.08),
	tail: {
		...el(.09, 2),
		pose: [
			0,
			.9,
			0,
			.3
		]
	},
	more: [{
		bone: "neck",
		step: .024,
		fur: .02,
		blobs: [[
			"s",
			0,
			.06,
			0,
			0,
			-.5,
			0,
			.18,
			.23
		]],
		paint: [[
			2,
			"b",
			0,
			-.25,
			.22,
			.12,
			.5,
			.12,
			.2
		]]
	}, {
		bone: "head",
		step: .016,
		blobs: [
			[
				"S",
				.17,
				.46,
				0,
				.27,
				.76,
				-.02,
				.042,
				.032,
				.02,
				4
			],
			[
				"S",
				.27,
				.76,
				-.02,
				.2,
				1,
				0,
				.032,
				.02,
				.02,
				4
			],
			[
				"S",
				.235,
				.65,
				-.01,
				.4,
				.8,
				.04,
				.028,
				.018,
				.02,
				4
			],
			[
				"S",
				.255,
				.82,
				-.02,
				.38,
				.97,
				0,
				.026,
				.017,
				.02,
				4
			]
		]
	}],
	paint: {
		head: [[
			2,
			"m",
			.28,
			-.32,
			.15,
			0,
			0
		], [
			2,
			"B",
			.25,
			.24,
			.4,
			.09,
			.04,
			.3,
			.3
		]],
		torso: [[
			2,
			"b",
			0,
			.2,
			.3,
			.2,
			.5,
			.2,
			.1
		], ...tl(2, 40, [
			0,
			.12,
			0
		], [
			.33,
			.42,
			.33
		], .036, (e) => e[2] < -.2)],
		arm: [],
		leg: [[
			2,
			"b",
			.17,
			.05,
			-.05,
			.05,
			.035,
			.035,
			.2
		], [
			2,
			"b",
			.15,
			.1,
			.08,
			.05,
			.035,
			.035,
			.2
		]]
	},
	face: X({
		nose: [
			-.135,
			1.35,
			1
		],
		mouth: [
			-.235,
			.85,
			.06
		],
		eye: [
			.27,
			.03,
			.135,
			.157
		],
		brow: [
			.25,
			.25,
			.5
		],
		blush: [
			.39,
			-.14,
			.5
		]
	})
}, dd = {
	...ud,
	coat: Y("#b06a39", "#5c3120", "#fff0da", {
		extra: "#4a2a1e",
		nose: "#4a2a22"
	}),
	tall: 2.18,
	neck: .24,
	head: [
		[
			"e",
			0,
			-.17,
			.36,
			.22,
			.2,
			.26,
			.1
		],
		[
			"s",
			0,
			.5,
			.18,
			.12,
			.24,
			.46,
			.13,
			.03,
			.05,
			1,
			.05
		],
		[
			"s",
			0,
			.52,
			.1,
			-.1,
			.34,
			.42,
			.12,
			.03,
			.05,
			1,
			.05
		],
		...nl(5, 1.45, 2.9, .04, .13, 1).map((e) => [
			...e.slice(0, 9),
			.05,
			1,
			.06
		])
	],
	ears: dc(.13, .38, .27, .42, .2),
	tail: {
		long: .15,
		thick: [
			.07,
			.13,
			.06
		],
		tint: 1,
		pose: [
			.35,
			.5,
			.2,
			-1.6
		]
	},
	more: [{
		bone: "neck",
		step: .024,
		fur: .02,
		blobs: [[
			"s",
			0,
			.06,
			0,
			0,
			-.52,
			0,
			.19,
			.24
		], [
			"s",
			0,
			.08,
			-.16,
			0,
			-.5,
			-.2,
			.09,
			.07,
			.04,
			1,
			.05
		]]
	}],
	paint: {
		head: [[
			2,
			"f",
			0,
			.2,
			0,
			-.1,
			.05,
			.1,
			.03
		]],
		torso: [[
			1,
			"R",
			0,
			.1,
			0,
			1,
			.12,
			.2,
			.05
		]],
		arm: [[
			2,
			"y",
			-.42,
			-.36,
			.015
		]],
		leg: [[
			2,
			"y",
			-.37,
			-.31,
			.015
		]]
	},
	face: X({
		nose: void 0,
		nostrils: [
			.075,
			-.13,
			.024,
			.02
		],
		mouth: [
			-.245,
			.9,
			0
		],
		eye: [
			.28,
			.05,
			.13,
			.152
		],
		brow: [
			.26,
			.27,
			.5
		],
		blush: [
			.4,
			-.12,
			.5
		]
	})
}, ef = {
	...ud,
	coat: Y("#fdeed8", "#e2c59f", "#fffaf0", {
		extra: "#ea3f7c",
		nose: "#4a2f2a"
	}),
	tall: 2.26,
	neck: .26,
	fur: [
		.026,
		.03,
		.03
	],
	head: [nc(.18, .14, .2, -.2), [
		"w",
		0,
		.36,
		.12,
		.3,
		.2,
		.3,
		26,
		.13,
		.05,
		0,
		.03,
		2,
		-.4
	]],
	ears: dc(.13, .46, .28, .42, .24),
	tail: el(.13),
	feet: "hoof",
	hoof: 1,
	torso: [
		[
			"s",
			0,
			0,
			0,
			0,
			.4,
			.01,
			.34,
			.25
		],
		[
			"e",
			0,
			-.02,
			.02,
			.36,
			.33,
			.35,
			.1
		],
		[
			"w",
			0,
			.02,
			-.04,
			.29,
			.34,
			.28,
			44,
			.15,
			.05,
			0,
			.03,
			.8
		]
	],
	more: [{
		bone: "neck",
		step: .024,
		fur: .03,
		blobs: [[
			"s",
			0,
			.06,
			0,
			0,
			-.5,
			0,
			.21,
			.24
		]]
	}, {
		bone: "neck",
		step: .018,
		blobs: [
			[
				"o",
				0,
				-.2,
				0,
				.215,
				.05,
				.085,
				.03,
				4,
				0
			],
			[
				"S",
				.03,
				-.22,
				.25,
				.1,
				-.42,
				.31,
				.055,
				.045,
				.03,
				4,
				0
			],
			[
				"e",
				0,
				-.2,
				.27,
				.06,
				.055,
				.05,
				.03,
				5,
				0
			]
		]
	}],
	paint: {
		head: [],
		torso: [],
		arm: [],
		leg: []
	},
	face: X({
		nose: [
			-.135,
			1.3,
			1
		],
		mouth: [
			-.235,
			.85,
			.06
		],
		eye: [
			.27,
			0,
			.13,
			.15
		],
		brow: [
			.26,
			.2,
			.4
		],
		blush: [
			.39,
			-.15,
			.5
		]
	})
}, tf = {
	coat: Y("#fdf3e3", "#4d4550", "#fffaf0", {
		extra: "#2f2932",
		nose: "#2b242d",
		bare: "#e8859a",
		iris: "#c98a5a"
	}),
	tall: 1.96,
	fur: [
		.012,
		.016,
		.02
	],
	...al,
	head: [
		nc(.18, .13, .14),
		[
			"w",
			0,
			.1,
			-.1,
			.64,
			.52,
			.52,
			74,
			.2,
			.022,
			0,
			.02,
			.3,
			-.75
		],
		[
			"w",
			0,
			.42,
			.22,
			.36,
			.13,
			.26,
			20,
			.16,
			.022,
			0,
			.022,
			2,
			-.3
		]
	],
	ears: dc(.13, .36, .66, .02, 1.95, { back: 1 }),
	tail: el(.13),
	torso: [
		[
			"s",
			0,
			0,
			0,
			0,
			.4,
			.01,
			.34,
			.25
		],
		[
			"e",
			0,
			-.02,
			.02,
			.36,
			.33,
			.35,
			.1
		],
		[
			"w",
			0,
			.04,
			0,
			.33,
			.36,
			.33,
			60,
			.175,
			.022,
			0,
			.022,
			2,
			-.5
		]
	],
	limbs: [.85, .85],
	paint: {
		head: [[
			1,
			"b",
			0,
			-.13,
			.55,
			.53,
			.45,
			.5,
			.05
		]],
		arm: [[
			1,
			"y",
			-2,
			2,
			.02
		]],
		leg: [[
			1,
			"y",
			-2,
			2,
			.02
		]]
	},
	face: X({
		nose: [
			-.22,
			1.1,
			1
		],
		blush: [
			.42,
			-.29,
			.6
		],
		brow: [
			.29,
			.15,
			0
		],
		eye: [
			.27,
			-.085,
			.14,
			.158
		]
	})
}, nf = [
	0,
	0,
	0
], rf = {
	rest: "PLOP",
	coat: Y("#7fb6ee", "#4f86c4", "#e4f2ff", {
		bare: "#ff9ec0",
		extra: "#eaf4ff",
		line: "#1c2f4d",
		iris: "#5b86b8"
	}),
	tall: 1.86,
	wide: 2.12,
	fur: nf,
	fat: 1.25,
	limbs: [1.12, 1.1],
	feet: "foot",
	head: [],
	ears: uc(.4, .74, .52, .2, 1.78, {
		size: [
			.4,
			.72,
			.1
		],
		yaw: .2
	}),
	tail: {
		long: .07,
		thick: [
			.045,
			.035,
			.045
		],
		pose: [
			1.2,
			.2,
			.2,
			.9
		]
	},
	more: [{
		bone: "trunk",
		step: .018,
		blobs: [
			[
				"s",
				0,
				.06,
				0,
				0,
				-.17,
				0,
				.145,
				.115
			],
			[
				"s",
				0,
				-.17,
				0,
				0,
				-.34,
				0,
				.115,
				.095,
				.02
			],
			[
				"s",
				0,
				-.34,
				0,
				0,
				-.5,
				0,
				.095,
				.085,
				.02
			],
			...[
				-.1,
				-.18,
				-.26,
				-.34,
				-.42
			].map((e, t) => [
				"o",
				0,
				e,
				0,
				.115 - t * .008,
				.014,
				.014,
				.02
			])
		],
		paint: [[
			1,
			"b",
			0,
			-.6,
			.03,
			.05,
			.04,
			.05,
			.2
		]]
	}],
	paint: {
		torso: [ic],
		arm: [[
			4,
			"B",
			.083,
			-.462,
			.15,
			.024,
			.024,
			.022,
			.2
		], [
			4,
			"b",
			0,
			-.462,
			.182,
			.026,
			.026,
			.022,
			.2
		]],
		leg: [[
			4,
			"B",
			.078,
			-.402,
			.21,
			.024,
			.024,
			.022,
			.2
		], [
			4,
			"b",
			0,
			-.402,
			.246,
			.026,
			.026,
			.022,
			.2
		]]
	},
	face: X({
		nose: void 0,
		mouth: [
			-.42,
			1.25,
			0
		],
		eye: [
			.36,
			-.05,
			.145,
			.165
		],
		brow: [
			.33,
			.2,
			.7
		],
		blush: [
			.5,
			-.28,
			.6
		]
	})
}, af = {
	...rf,
	coat: Y("#a583dd", "#7c5ab8", "#e4c4f2", {
		bare: "#ee9fdc",
		extra: "#f3e6ff",
		line: "#38205c",
		iris: "#8a5fb0"
	}),
	tall: 1.84,
	wide: void 0,
	fat: 1.36,
	more: void 0,
	head: [[
		"e",
		0,
		-.25,
		.27,
		.62,
		.33,
		.45,
		.06,
		3
	]],
	ears: uc(.11, .24, .4, .44, .35),
	tail: el(.06),
	face: X({
		nose: void 0,
		nostrils: [
			.2,
			-.1,
			.05,
			.034
		],
		mouth: [
			-.32,
			2,
			0
		],
		eye: [
			.3,
			.2,
			.115,
			.132
		],
		brow: [
			.3,
			.38,
			.6
		],
		blush: [
			.5,
			.02,
			0
		]
	})
}, of = {
	rest: "PLOP",
	coat: Y("#6cc63c", "#3f8f22", "#f0ea86", {
		line: "#1f3d14",
		iris: "#7a8f2a",
		bare: "#ff9f8a"
	}),
	tall: 1.95,
	fur: nf,
	fat: 1.3,
	feet: "foot",
	head: [[
		"E",
		.34,
		.4,
		.2,
		.235,
		.235,
		.22,
		.09
	], [
		"e",
		0,
		-.22,
		.12,
		.74,
		.32,
		.52,
		.12
	]],
	paint: {
		head: [[
			2,
			"b",
			0,
			-.5,
			.35,
			.72,
			.24,
			.6,
			.06
		], [
			0,
			"B",
			.34,
			.45,
			.2,
			.3,
			.3,
			.3,
			.05
		]],
		torso: [[
			2,
			"b",
			0,
			.04,
			.36,
			.3,
			.36,
			.3,
			.06
		]]
	},
	face: X({
		nose: void 0,
		nostrils: [
			.05,
			-.07,
			.013,
			.01
		],
		mouth: [
			-.245,
			2.4,
			0
		],
		eye: [
			.34,
			.4,
			.165,
			.175
		],
		brow: [
			.33,
			.66,
			0
		],
		blush: [
			.55,
			-.12,
			.45
		],
		ring: 1
	})
}, sf = [
	[
		"e",
		0,
		-.2,
		.52,
		.37,
		.19,
		.56,
		.14
	],
	[
		"E",
		.13,
		-.06,
		.95,
		.075,
		.06,
		.075,
		.05
	],
	[
		"e",
		0,
		-.33,
		.46,
		.35,
		.12,
		.5,
		.06,
		2
	]
], cf = [[
	"S",
	.12,
	-.24,
	.99,
	.12,
	-.325,
	1.015,
	.026,
	.008,
	.005,
	4,
	0
], [
	"S",
	.26,
	-.24,
	.83,
	.265,
	-.32,
	.85,
	.026,
	.008,
	.005,
	4,
	0
]], lf = {
	rest: "PLOP",
	turn: .4,
	coat: Y("#5fb93a", "#357f22", "#f0e58c", {
		extra: "#fff6d8",
		line: "#1d3a14",
		iris: "#a88a2a",
		nose: "#e9c23c"
	}),
	tall: 1.92,
	fur: nf,
	fat: 1.1,
	feet: "foot",
	head: [
		...sf,
		...cf,
		[
			"E",
			.29,
			.3,
			.26,
			.19,
			.19,
			.18,
			.08
		],
		...nl(5, 1.6, 3.2, .06, .07, 5)
	],
	torso: [
		[
			"s",
			0,
			0,
			0,
			0,
			.4,
			.01,
			.38,
			.28
		],
		[
			"e",
			0,
			-.02,
			.02,
			.4,
			.335,
			.39,
			.1
		],
		...rl(4, .08, .06, -.33, 5)
	],
	tail: {
		long: .19,
		thick: [
			.18,
			.13,
			.03
		],
		pose: [
			.85,
			-.08,
			.7,
			.12
		],
		paint: [
			[
				1,
				"y",
				.2,
				.26,
				.012
			],
			[
				1,
				"y",
				.42,
				.48,
				.012
			],
			[
				1,
				"y",
				.64,
				.7,
				.012
			]
		]
	},
	paint: { torso: [[
		2,
		"b",
		0,
		.04,
		.36,
		.27,
		.36,
		.3,
		.06
	]] },
	face: X({
		nose: void 0,
		nostrils: [
			.13,
			-.04,
			.022,
			.018
		],
		mouth: [
			-.235,
			2,
			0
		],
		eye: [
			.29,
			.29,
			.135,
			.15
		],
		brow: [
			.29,
			.5,
			0
		],
		blush: [
			.52,
			-.1,
			.4
		],
		ring: 1
	})
}, uf = {
	...lf,
	coat: Y("#66c13e", "#3c8d28", "#f3ea8c", {
		extra: "#fffdf2",
		line: "#1d3a14",
		iris: "#8a6a2a",
		nose: "#ff9130"
	}),
	tall: 2.1,
	head: [
		[
			"e",
			0,
			-.2,
			.36,
			.4,
			.26,
			.38,
			.14
		],
		...[[.11, .72], [.24, .62]].map(([e, t]) => [
			"S",
			e,
			-.27,
			t - .015,
			e,
			-.35,
			t,
			.026,
			.008,
			.005,
			4,
			0
		]),
		...nl(6, 1.35, 3.3, .15, .13, 5)
	],
	torso: [
		[
			"s",
			0,
			0,
			0,
			0,
			.4,
			.01,
			.37,
			.27
		],
		[
			"e",
			0,
			-.02,
			.02,
			.39,
			.335,
			.38,
			.1
		],
		...rl(3, .13, .1, -.32, 5)
	],
	tail: {
		long: .18,
		thick: [
			.19,
			.13,
			.035
		],
		pose: [
			.85,
			-.06,
			.6,
			.3
		]
	},
	face: X({
		nose: void 0,
		nostrils: [
			.1,
			-.08,
			.022,
			.018
		],
		mouth: [
			-.27,
			1.9,
			0
		],
		eye: [
			.34,
			.1,
			.14,
			.16
		],
		brow: [
			.32,
			.33,
			.6
		],
		blush: [
			.52,
			-.14,
			.6
		]
	})
}, df = {
	cat: ol,
	"sleepy-cat": sl,
	dog: ul,
	bunny: rd,
	bear: iu,
	panda: au,
	fox: eu,
	frog: of,
	pig: od,
	elephant: rf,
	mouse: su,
	lion: ll,
	hedgehog: nd,
	sloth: du,
	turtle: {
		coat: Y("#77c844", "#2f7d43", "#f3e78f", {
			extra: "#d9c25a",
			line: "#1f3d14",
			iris: "#6f8a2a"
		}),
		tall: 1.72,
		fur: nf,
		feet: "foot",
		rest: "STAND",
		turn: .8,
		limbs: [1.05, 1.05],
		skull: [[
			"e",
			0,
			.05,
			-.02,
			.54,
			.5,
			.52
		]],
		head: [[
			"e",
			0,
			-.17,
			.28,
			.42,
			.25,
			.36,
			.14
		]],
		torso: [
			[
				"s",
				0,
				0,
				0,
				0,
				.4,
				.01,
				.34,
				.26
			],
			[
				"e",
				0,
				-.02,
				.02,
				.36,
				.335,
				.34,
				.1
			],
			[
				"e",
				0,
				.06,
				-.12,
				.5,
				.54,
				.115,
				.02,
				4
			],
			[
				"e",
				0,
				.06,
				-.17,
				.44,
				.48,
				.4,
				.015,
				1
			]
		],
		tail: {
			long: .05,
			thick: [
				.08,
				.06,
				.03
			],
			pose: [
				0,
				-.2,
				0,
				0
			]
		},
		paint: {
			head: [[
				2,
				"b",
				0,
				-.5,
				.35,
				.5,
				.2,
				.5,
				.08
			]],
			torso: [
				[
					2,
					"b",
					0,
					.1,
					.36,
					.26,
					.42,
					.3,
					.06
				],
				[
					0,
					"b",
					0,
					.08,
					-.6,
					.15,
					.16,
					.3,
					.02
				],
				[
					0,
					"B",
					.27,
					.27,
					-.45,
					.1,
					.12,
					.3,
					.02
				],
				[
					0,
					"B",
					.27,
					-.1,
					-.45,
					.1,
					.12,
					.3,
					.02
				],
				[
					0,
					"b",
					0,
					.4,
					-.45,
					.11,
					.09,
					.3,
					.02
				],
				[
					0,
					"b",
					0,
					-.24,
					-.45,
					.11,
					.09,
					.3,
					.02
				]
			]
		},
		face: X({
			nose: void 0,
			nostrils: [
				.045,
				-.16,
				.013,
				.01
			],
			mouth: [
				-.27,
				1.6,
				0
			],
			eye: [
				.3,
				.05,
				.13,
				.155
			],
			brow: [
				.28,
				.28,
				.5
			],
			blush: [
				.42,
				-.14,
				.5
			]
		})
	},
	snail: {
		coat: Y("#b58ae8", "#a81f45", "#d9bcff", {
			extra: "#f2476a",
			line: "#2f1c4d",
			iris: "#7a5ab0",
			nose: "#3a2a50"
		}),
		tall: 1.75,
		fur: nf,
		rest: "SLUG",
		turn: .85,
		limbs: [0, 0],
		skull: [[
			"e",
			0,
			0,
			0,
			.44,
			.42,
			.42
		], [
			"e",
			0,
			-.13,
			.05,
			.4,
			.3,
			.38,
			.15
		]],
		head: [],
		ears: void 0,
		torso: [
			[
				"s",
				0,
				-.06,
				.42,
				0,
				-.13,
				-.95,
				.17,
				.035
			],
			[
				"e",
				0,
				-.12,
				0,
				.27,
				.09,
				.62,
				.12
			],
			[
				"s",
				0,
				0,
				.36,
				0,
				.62,
				.42,
				.22,
				.27,
				.12
			]
		],
		more: [{
			bone: "chest",
			step: .018,
			blobs: [[
				"e",
				0,
				.42,
				-.3,
				.27,
				.54,
				.54,
				.02,
				4
			], [
				"E",
				.13,
				.42,
				-.3,
				.2,
				.42,
				.42,
				.06,
				4
			]],
			paint: [[
				1,
				"t",
				-.3,
				.42,
				.21,
				.02,
				.5
			]]
		}, {
			bone: "head",
			step: .016,
			blobs: [[
				"S",
				.15,
				.34,
				.06,
				.2,
				.68,
				.08,
				.03,
				.024,
				.02,
				5
			], [
				"E",
				.2,
				.71,
				.08,
				.06,
				.06,
				.06,
				.02,
				5
			]]
		}],
		paint: { torso: [[
			2,
			"y",
			-2,
			-.13,
			.02
		]] },
		face: X({
			nose: void 0,
			mouth: [
				-.17,
				.85,
				0
			],
			eye: [
				.19,
				.02,
				.1,
				.12
			],
			brow: [
				.18,
				.2,
				.5
			],
			blush: [
				.3,
				-.11,
				.6
			]
		})
	},
	koala: ou,
	cow: sd,
	monkey: ed,
	giraffe: ld,
	tiger: cl,
	hippo: af,
	crocodile: lf,
	raccoon: nu,
	deer: ud,
	squirrel: td,
	hamster: cu,
	sheep: tf,
	llama: ef,
	otter: lu,
	capybara: uu,
	dinosaur: uf,
	horse: dd,
	husky: dl,
	kangaroo: id,
	bat: ad,
	"red-panda": ru,
	goat: cd,
	"runner-dog": tu,
	...ee,
	...ci,
	...us
}, ep = {
	swat: [.6, "Paw attack"],
	fury: [1.65, "Fury"],
	pounce: [1.2, "Pounce"],
	hug: [2.8, "Hug"],
	cuddle: [3.3, "Cuddle"],
	kiss: [2.2, "Blow a kiss"],
	wave: [2.5, "Wave"],
	groom: [3.4, "Groom"],
	scratch: [2.1, "Scratch"],
	yawn: [2.7, "Yawn"],
	tilt: [2.3, "Curious"],
	dance: [3.4, "Dance"],
	twirl: [1.5, "Twirl"],
	belly: [3.8, "Belly up"],
	stretch: [2.6, "Stretch"],
	surprise: [1.5, "Surprised"],
	sad: [3.2, "Sad"],
	fly: [5.2, "Fly"],
	hover: [4.2, "Hover"],
	glide: [4.8, "Glide"],
	flap: [2.4, "Flap"],
	perch: [4.4, "Perch"],
	star: [3.4, "Hold a star"],
	flower: [4.2, "Hold a flower"],
	wink: [1.6, "Wink"],
	swim: [5.2, "Swim"],
	bubbles: [3.4, "Blow bubbles"],
	spout: [3.2, "Spout water"],
	puff: [3, "Puff up"],
	snap: [2.2, "Snap claws"]
}, tp = (e, t = 0, n = 1) => Math.max(t, Math.min(n, e)), np = (e, t, n) => {
	let r = tp((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, rp = (e, t, n) => np(0, t, e) * (1 - np(n, 1, e)), ip = class {
	play = "";
	t = 0;
	hand = 1;
	clock = 0;
	cuddle = 0;
	hug = 0;
	love = 0;
	sit = 0;
	sleep = 0;
	stride = 0;
	phase = 0;
	run = 0;
	look = [0, 0];
	crouch = 0;
	aloft = !1;
	air = 0;
	climb = 0;
	flap = 0;
	dust = 9;
	#e = 0;
	start(e, t = 0) {
		this.hand = t || (this.hand > 0 ? -1 : 1), [this.play, this.t] = [e, 0];
	}
	stroke(e) {
		this.#e = Math.min(1.6, this.#e + e * .55);
	}
	get petted() {
		return this.#e > .45;
	}
	step(e, t = !1) {
		let n = (t) => 1 - Math.exp(-e / t);
		this.clock += e, this.play && (this.t += e / ep[this.play][0], this.t >= 1 && ([this.play, this.t] = ["", 0]));
		let { play: r, t: i } = this, a = r === "fly" || r === "hover" || r === "glide" || r === "swim" ? i > .09 && i < .86 : this.aloft, o = this.air;
		this.air += tp(Number(a) - this.air, -e / .75, e / .5), this.climb += ((this.air - o) / e - this.climb) * n(.07), o === 0 != (this.air === 0) && (this.dust = 0), this.dust += e, this.flap += e * (1 + .35 * tp(this.climb, -.6, 1)), this.#e = Math.max(0, this.#e - e * .55);
		let s = this.play ? rp(this.t, .16, .84) : 0;
		this.cuddle += (Math.max(Number(this.petted), this.play === "cuddle" ? s : 0) - this.cuddle) * n(.18), this.hug += (Math.max(Number(t), this.play === "hug" ? s : 0) - this.hug) * n(.12), this.love += (Math.max(this.cuddle, this.hug, +(this.play === "kiss" && this.t > .45), this.play === "belly" ? s * .7 : 0) - this.love) * n(.15);
	}
}, ap = (e, t, n, r) => Float32Array.of(...e, ...t, ...n, ...r);
function Z([e, t, n, r, i, a]) {
	let [o, s, c, l, u, d] = [
		Math.cos(r),
		Math.sin(r),
		Math.cos(i),
		Math.sin(i),
		Math.cos(a),
		Math.sin(a)
	];
	return ap([
		c * u + l * s * d,
		o * d,
		-l * u + c * s * d
	], [
		-c * d + l * s * u,
		o * u,
		l * d + c * s * u
	], [
		l * o,
		-s,
		c * o
	], [
		e,
		t,
		n
	]);
}
var op = (e, t) => {
	let n = /* @__PURE__ */ new Float32Array(12);
	for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) n[r * 3 + i] = e[i] * t[r * 3] + e[3 + i] * t[r * 3 + 1] + e[6 + i] * t[r * 3 + 2] + (r === 3 ? e[9 + i] : 0);
	return n;
}, Q = (e, t, n, r) => [
	e[0] * t + e[3] * n + e[6] * r + e[9],
	e[1] * t + e[4] * n + e[7] * r + e[10],
	e[2] * t + e[5] * n + e[8] * r + e[11]
], sp = (e) => {
	let t = D(...e) || 1;
	return [
		e[0] / t,
		e[1] / t,
		e[2] / t
	];
}, cp = (e, t) => [
	e[1] * t[2] - e[2] * t[1],
	e[2] * t[0] - e[0] * t[2],
	e[0] * t[1] - e[1] * t[0]
], lp = (e, t) => [
	e[0] - t[0],
	e[1] - t[1],
	e[2] - t[2]
], up = (e, t, n, r) => {
	let i = lp(e, t), a = D(...i), o = sp(i), s = sp(cp(o, n)), c = a / r, l = 1 / Math.sqrt(w(c, .8, 1.25)), u = cp(s, o);
	return ap([
		s[0] * l,
		s[1] * l,
		s[2] * l
	], [
		o[0] * c,
		o[1] * c,
		o[2] * c
	], [
		u[0] * l,
		u[1] * l,
		u[2] * l
	], e);
}, dp = (e, t, n, r, i) => {
	let a = lp(t, e), o = D(...a), s = sp(a), c = n + r, l = o >= c ? 0 : Math.sqrt(Math.max(0, n * n - ((o * o + n * n - r * r) / (2 * o)) ** 2)), u = o >= c ? o * n / c : (o * o + n * n - r * r) / (2 * o), d = i[0] * s[0] + i[1] * s[1] + i[2] * s[2], f = sp([
		i[0] - s[0] * d,
		i[1] - s[1] * d,
		i[2] - s[2] * d
	]);
	return [
		e[0] + s[0] * u + f[0] * l,
		e[1] + s[1] * u + f[1] * l,
		e[2] + s[2] * u + f[2] * l
	];
}, em = (e) => Float32Array.of(e[0], -e[1], -e[2], -e[3], e[4], e[5], -e[6], e[7], e[8], -e[9], e[10], e[11]), tm = Float32Array.of(1e-4, 0, 0, 0, 1e-4, 0, 0, 0, 1e-4, 0, -90, 0), nm = Math.PI * 2, rm = .045, im = (e, t, n) => T(0, t, e) * (1 - T(n, 1, e)), am = (e) => e <= 0 || e >= 1 ? 0 : Math.sin(e * Math.PI);
function om(e, t, n) {
	let r = n.critter, { clock: i, cuddle: a, hug: o, t: s, play: c, sleep: l, look: u, run: d, air: f } = e, p = {
		turn: 0,
		dip: 0,
		lean: 0,
		lift: 0,
		tall: 0
	}, m = c ? im(s, .14, .82) : 0, [h, g] = [+(e.hand > 0), e.hand], _ = w(e.stride) * (1 - f), v = w(e.stride) * f, y = {
		open: [1, 1],
		arch: 1,
		gaze: [w(u[0] * 1.9, -1, 1), w(u[1] * 2.4, -1, 1)],
		pupil: 1,
		mouth: 0,
		round: 0,
		smile: 1,
		cross: 0,
		brow: 0,
		dizzy: Number(t.dizzy),
		tears: 0
	}, b = 0, x = T(0, 1, f), S = c === "glide" ? im(w((s - .2) / .62), .16, .86) : 0, C = r.gait === "swim", ee = c === "fly" || c === "swim" ? im(w((s - .14) / .6), .2, .8) : 0, D = c === "pounce" ? T(.34, .52, s) * (1 - T(.74, .94, s)) : 0, O = c === "belly" ? im(s, .2, .82) * (r.rooted ? .28 : 1) : 0, k = Math.max(v, ee, S), A = l * (1 - _) * (1 - x), j = C ? 1 - A : 0, M = r.puff ? r.puff * Math.max(c === "puff" ? T(.08, .2, s) * (1 - T(.8, .96, s)) * (1 + .05 * Math.sin(i * 9)) : 0, c === "surprise" ? .8 * m : c === "fury" ? .35 * m : 0) : 0, N = c === "spout" ? T(.26, .36, s) * (1 - T(.78, .94, s)) : 0, P = r.lean ?? [
		0,
		0,
		0
	], F = Math.max(e.crouch * (1 - _ * .5), f < .5 && [
		"fly",
		"glide",
		"hover"
	].includes(c) ? T(0, .06, s) * (1 - T(.12, .26, s)) * (1 - f * 2) : 0), I = r.low ?? r.high * .82, L = [
		0,
		E(E(r.high, I, Math.max(A, F * .7)), r.high + .06, x),
		0,
		E(P[0], E(P[1], P[2], k), x) + .12 * F,
		0,
		0
	], R = [
		0,
		0,
		0,
		.16 * A - .1 * F,
		0,
		0
	], z = r.limbs.findIndex((e) => e.hand), B = e.flap * (r.beat ?? 6) * nm, te = (1 - .94 * S) * (1 + .25 * w(e.climb, 0, 1)), ne = Math.max(x, c === "flap" || c === "surprise" ? m : 0, D), V = r.limbs.map((t, n) => [0, 1].map((r) => {
		let a = r ? 1 : -1, [o, l] = [t.role === "wing" || t.role === "shell" ? ne : x, t.air ?? t.way], u = {
			out: E(t.way[0], l[0], o),
			fore: E(t.way[1], l[1], o),
			round: E(t.way[2], l[2], o),
			curl: t.curl?.[0] ?? 0,
			sweep: t.curl?.[1] ?? 0,
			size: 1,
			wave: 0,
			phase: 0,
			free: 0
		}, f = t.late ?? 0;
		if (t.role === "wing") {
			let e = (t.swing ?? .5) * te * Math.max(x, D);
			u.out += e * Math.cos(B - f), u.round += .5 * e * Math.sin(B - f), u.sweep += .3 * e * Math.sin(B - f);
			let n = t.hidden ? 0 : (t.swing ?? .5) * .3 * (1 - ne) * (1 - A);
			u.out += n * .5 * Math.sin(i * 1.7 - f), u.fore -= n * (.7 + Math.sin(i * 1.7 - f)), u.out -= .45 * A, u.fore -= .35 * A, t.hidden && (u.size = T(.05, .6, ne));
		} else if (t.role === "shell") u.out += .07 * Math.sin(B) * ne;
		else if (t.role === "feeler") u.wave = .07 * (1 - A), u.phase = i * 2.1 + a * .6 + n, t.one ? (u.out += .06 * Math.sin(i * 1.3) + .3 * k, u.wave = .05) : u.fore += .12 * Math.sin(i * 1.3 + a) - .55 * k - .4 * d * _, u.curl += -.12 * A * Math.sign(t.way[0] - 1.5), u.sweep += .3 * A;
		else if (t.role === "tail" && C) u.wave = (.09 + .17 * Math.max(x, k)) * (t.swing ?? 1) * (1 - .85 * A), u.phase = B;
		else if (t.role === "tail") u.fore += .12 * Math.sin(i * 1.6) * (1 - A), u.wave = .05 + .09 * x, u.phase = i * 2.2;
		else if (t.role === "tentacle") {
			u.wave = (.1 + .1 * x) * (1 - .6 * A), u.phase = i * 2 + n * 1.9 + r * .8;
			let e = Math.sin(B) * (t.swing ?? 0) * (.35 + .65 * x) * (1 - A);
			u.out += e * Math.sign(1.6 - u.out), u.curl -= .35 * e;
		} else if (t.role === "fin") {
			let e = (t.swing ?? 1) * (1 - A);
			u.out += .16 * Math.sin(i * 2.4 + n) * e, u.fore += .12 * Math.cos(i * 2.4 + n) * e, t.hand && (u.fore -= .75 * k, u.out -= .2 * k);
		} else if (t.role === "claw") {
			let e = Math.max(c === "snap" || c === "fury" || c === "dance" ? m : 0, c === "swat" && r === h ? 1 - T(.4, .5, s) : 0, c === "wave" && r === h ? m : 0);
			u.out += .1 + .55 * Math.max(e * Math.abs(Math.sin(c === "swat" ? 1.5 : s * nm * 5 + r)), .7 * am((i + r * 1.7 + .6) % 3.7 / .35) * (1 - A));
		} else t.role === "spout" ? (u.size = (1 - A) * (c === "spout" ? E(1, .12, T(.04, .2, s) * (1 - T(.26, .34, s))) + .75 * N : 1) * (.94 + .06 * Math.sin(i * 5.3)), u.round = .12 * Math.sin(i * 2.3)) : t.role === "arm" && (u.out += .05 * Math.sin(i * 2.2 + r + n) + .12 * x, u.fore += (.35 * Math.sin(e.phase + r * Math.PI + n * 1.7) - .2 * d) * _);
		return u;
	})), H = (e, t) => r.limbs.forEach((n, r) => {
		if (n.role === e) for (let e of [0, 1]) t(V[r][e], e, n);
	}), re = Math.sin(i * (l > .5 ? 1.7 : 2.6)), U = (1 - l) * (1 - Math.max(a, o, m));
	if (R[1] += .008 * re, R[5] += .05 * Math.sin(i * .83) * U, R[4] += u[0] * 1.1 + .07 * Math.sin(i * .61) * U, R[3] += u[1] * .9, L[4] += u[0] * .25 * (1 - _), C) {
		p.lift += j * (.1 + .035 * Math.sin(i * 1.5)) + .16 * x + .1 * M, L[5] += .035 * Math.sin(i * 1.1 + .8) * j;
		let { sway: e = [0, 1] } = r.limbs.find((e) => e.role === "tail") ?? { sway: [0, 0] }, t = Math.sin(B + 2.4) * (.35 + .65 * Math.max(x, k)) * j;
		L[3] += .09 * e[0] * t + .03 * Math.sin(i * 1.5 + 1.4) * j, L[4] += .09 * e[1] * t, y.mouth = Math.max(y.mouth, .45 * k);
	} else x && (p.lift += x * (.36 + .035 * Math.sin(i * 2.1)) + .02 * Math.sin(B) * x * Math.min(1, 4 / (r.beat ?? 6)), L[0] += .05 * Math.sin(i * 1.3) * x, L[5] += .06 * Math.sin(i * 1.3 + .8) * x, y.mouth = Math.max(y.mouth, .5 * k));
	if (c === "fly" || c === "glide" || c === "swim") {
		let e = T(.16, .84, s) * nm * g, t = im(w((s - .12) / .76), .2, .8);
		p.turn += .75 * Math.sin(e) * t, p.lean -= .24 * Math.cos(e) * g * t, p.lift += (c === "glide" ? .2 * Math.sin(s * Math.PI) : .12 * Math.sin(e * 2)) * t, C && (L[3] -= .26 * Math.cos(e * 2) * t), R[4] -= .4 * Math.sin(e) * t;
	}
	let ie = 0, W = r.limbs.map((t) => {
		if (t.role !== "leg") return null;
		let [n, r] = t.foot ?? [t.at[0], t.at[2]], i = ie++;
		return [0, 1].map((a) => {
			let o = e.phase + (i + a) * Math.PI, s = Math.max(0, Math.cos(o)), c = Math.min(.26, .08 + t.long * .28) * (.8 + .4 * d) * _;
			return [
				(a ? 1 : -1) * n,
				rm + s * (.06 + t.long * .12) * _,
				r + Math.sin(o) * c
			];
		});
	});
	if (_ > .001) {
		let t = (r.waddle ?? .06) * _;
		L[5] += Math.sin(e.phase + .5) * t, L[1] += .03 * Math.abs(Math.cos(e.phase)) * _, L[3] += (.04 + .16 * d) * _, R[5] -= Math.sin(e.phase + .5) * t * .5, H("tail", (t) => {
			t.wave = Math.max(t.wave, .2 * _), t.phase = e.phase;
		}), y.mouth = Math.max(y.mouth, .6 * T(.4, .9, _ * (.4 + d)));
	}
	let G = am((i + 1.3) % 4.1 / .17) + am(((i + 1.3) % 12.3 - .24) / .17);
	b = Math.min(1, G) * (1 - l), l > .001 && (y.arch = E(1, -1, T(.2, .6, l)), b = Math.max(b, T(.1, .7, l)), L[1] += .01 * re * l, y.gaze = [0, 0]), e.crouch > .001 && (L[5] += Math.sin(i * 21) * .07 * e.crouch, y.pupil += .2 * e.crouch);
	let K = (e, t, n, r, i = 0, a = 0) => {
		if (z < 0 || t < .001) return;
		let o = V[z][e];
		[o.out, o.fore, o.curl, o.sweep, o.free] = [
			E(o.out, n, t),
			E(o.fore, r, t),
			E(o.curl, i, t),
			E(o.sweep, a, t),
			Math.max(o.free, t)
		], o.wave *= 1 - t;
	}, ae = (e, t, n, r = 0, i = 0) => {
		for (let a of [0, 1]) K(a, e, t, n, r, i);
	}, oe = (e) => H("feeler", (t) => {
		t.curl *= 1 - w(e), t.sweep = t.sweep * (1 - w(e)) + .25 * Math.max(0, -e), t.out -= .4 * Math.max(0, -e) * Math.sign(t.out - 1.5);
	});
	if (a > .001) {
		let e = Math.sin(i * 3.4);
		R[5] += (.2 * e + .06) * a, R[3] -= .08 * a, ae(a, .9 + .1 * e, 1.1, .2, .3), H("wing", (e) => {
			e.out += .16 * Math.sin(i * 13) * a * (1 - x);
		}), p.tall += Math.sin(i * 24) * .004 * a, b = Math.max(b, a), y.mouth = Math.max(y.mouth, .3 * a);
	}
	o > .001 && (ae(o, 1.25 + .06 * Math.sin(i * 5.2), .95, 0, .7), R[5] += .18 * o, R[3] += .06 * o, p.lean += .05 * Math.sin(i * 2.6) * o, p.tall += .018 * Math.sin(i * 5.2) * o, b = Math.max(b, o), y.mouth = Math.max(y.mouth, .3 * o));
	let se = (e, n, i) => {
		let a = n ? 1 : -1, o = T(0, .3, e) * (1 - T(.3, .46, e)), s = T(.3, .46, e) * (1 - T(.62, 1, e)), c = r.limbs[z]?.role === "arm" && r.limbs[z].long > .45, l = c && i < 1 ? .52 : 1;
		r.limbs[z]?.role === "tentacle" ? K(n, o, 1.2, .85, .15) : c ? K(n, o * l, 1.95, .3, .3) : K(n, o, 2.1, -.2, .2), K(n, s * l, 1.55 + .4 * w(t.at?.[1] ?? 0, -1, 1), 1.35, 0, .2), L[4] += a * (.22 * o - .36 * s) * i, L[3] += (.14 * s - .1 * o) * i, R[3] += (.14 * s - .1 * o) * i, z < 0 && (p.dip += (.3 * s - .16 * o) * i);
	};
	if (c === "swat" && (se(s, h, 1), y.mouth = Math.max(y.mouth, .7 * im(s, .3, .7))), c === "fury" && (se(s * 5 % 1, (Math.floor(s * 5) + h) % 2 ? 1 : 0, .7), y.cross = m, y.mouth = Math.max(y.mouth, .9 * m), y.smile = E(1, -.6, m), y.pupil -= .15 * m, H("wing", (e) => {
		e.out += .12 * Math.sin(i * 40) * m;
	}), p.tall += .02 * Math.sin(i * 40) * m), D && (ae(D, 1.8, 1), y.mouth = Math.max(y.mouth, D)), c === "wave" && (K(h, m, 2.35 + .4 * Math.sin(s * nm * 4), .35, .15), R[5] += .14 * g * m, L[5] += .05 * g * m, b = Math.max(b, .95 * im(s, .25, .6)), y.mouth = Math.max(y.mouth, m)), c === "groom") {
		let e = Math.sin(s * nm * 6);
		ae(m, 2.05 + .3 * e, .95, .2, .25), R[3] += (.18 + .06 * e) * m, H("feeler", (t) => {
			t.fore += (.5 + .25 * e) * m;
		}), b = Math.max(b, .96 * m);
	}
	if (c === "scratch" && (K(h, m, 2.5 + .18 * Math.sin(s * nm * 10), .1, .5), R[5] += g * (.3 + .05 * Math.sin(s * nm * 10)) * m, b = Math.max(b, m)), c === "yawn" || c === "stretch") {
		let e = im(s, .3, .75);
		ae(e, 2.5, .1, .1), oe(e * .8), p.tall += .05 * e, R[3] -= .22 * e, b = Math.max(b, e), c === "yawn" ? (y.mouth = Math.max(y.mouth, 1.1 * e), y.round = e, y.arch = -1) : (y.mouth = Math.max(y.mouth, .3 * e), L[5] += g * .14 * e);
	}
	if (c === "surprise") {
		let e = am(s / .3);
		p.lift += .24 * e, y.pupil -= .2 * m, y.brow = 1.3 * m, y.mouth = Math.max(y.mouth, .9 * m), y.round = m, ae(m, 1.9 + .3 * e, .4), oe(m), b = Math.min(b, 1 - m);
	}
	if (c === "sad" && (R[1] -= .04 * m, R[3] += .2 * m, R[5] += .05 * Math.sin(i * 1.6) * m, oe(-m), H("wing", (e) => {
		e.out -= .5 * m;
	}), r.limbs[z]?.role === "tentacle" ? ae(m, 1.15, .95, .1) : ae(m, .25, .3), y.cross = -.85 * m, y.brow = .5 * m, y.smile = E(1, -1, m), y.pupil += .12 * m, y.tears = T(.15, .4, s) * (1 - T(.85, 1, s))), c === "tilt") {
		let e = (T(.1, .2, s) - 2 * T(.46, .58, s) + T(.84, .96, s)) * g;
		R[5] += .4 * e, y.pupil += .14 * m, y.brow += .7 * m, H("feeler", (t, n) => {
			t.fore += (n ? .5 : -.5) * e;
		});
	}
	if (c === "dance") {
		let e = Math.sin(s * nm * 4);
		p.turn += .26 * Math.sin(s * nm * 2) * m, L[5] += .14 * e * m, R[5] -= .2 * e * m, p.lift += .08 * Math.abs(e) * m;
		for (let t of [0, 1]) K(t, m, 1.8 + (t ? .5 : -.5) * e, .4, .1);
		W.forEach((t, n) => t?.forEach((r, i) => {
			t[i] = [
				r[0],
				r[1] + Math.max(0, ((i + n) % 2 ? 1 : -1) * e) * .1 * m,
				r[2]
			];
		})), b = Math.max(b, .95 * m), y.mouth = Math.max(y.mouth, m);
	}
	if (c === "kiss") {
		let [e, t] = [T(0, .2, s) * (1 - T(.46, .58, s)), T(.4, .55, s) * (1 - T(.85, 1, s))];
		K(h, e, 2, 1.05, .1, .5), K(h, t, 1.7, 1, .1), R[5] += g * .12 * t, y.open[+!h] = 1 - t, b = Math.max(b, e), y.round = .8 * Math.max(e, t), y.mouth = Math.max(y.mouth, .3 * Math.max(e, t));
	}
	if (c === "wink") {
		let e = T(.16, .28, s) * (1 - T(.76, .9, s));
		y.open[h] = 1 - e, R[5] += g * .2 * e, R[3] -= .06 * e, p.lift += .08 * am((s - .14) / .24), K(h, .8 * e, 1.9, .8, .1, .3), y.mouth = Math.max(y.mouth, .55 * e), b = 0;
	}
	if (c === "twirl" && (p.turn += nm * T(.12, .86, s) * g, p.lift += .34 * am((s - .1) / .75), ae(m, 1.75, .1), y.mouth = Math.max(y.mouth, m), b = Math.max(b, .9 * m)), O) {
		p.dip -= 1.05 * O, p.lift += .1 * O, R[3] += .55 * O;
		for (let e of V) for (let [t, n] of e.entries()) W[V.indexOf(e)] && (n.free = Math.max(n.free, O), n.fore += .4 * O, n.out += (.3 + .3 * Math.sin(i * 7 + t * 2.4)) * O);
		ae(O, 1.3 + .25 * Math.sin(i * 6), .9), p.lean += .1 * Math.sin(i * 3.2) * O, b = Math.max(b, O), y.mouth = Math.max(y.mouth, O);
	}
	if (c === "bubbles") {
		let e = am(s / .24), t = T(.2, .3, s) * (1 - T(.78, .9, s)), n = .5 + .5 * Math.sin(s * nm * 7);
		p.tall += .05 * e - .02 * n * t, R[3] -= .16 * m, y.round = m, y.mouth = Math.max(y.mouth, .5 * e, (.22 + .2 * n) * t), y.brow = .5 * m, ae(m, 1.2 + .2 * n * t, .8, .1, .2);
	}
	if (c === "spout") {
		let e = T(.02, .2, s) * (1 - T(.26, .32, s));
		p.tall += .05 * N + .008 * Math.sin(i * 40) * N - .09 * e, R[3] += .12 * e - .1 * N, ae(m, 1.5 + .35 * Math.sin(i * 9) * N, .3), b = Math.max(b, e, .9 * N), y.mouth = Math.max(y.mouth, .8 * N);
	}
	if (c === "puff") {
		let e = w(M / (r.puff ?? 1));
		ae(e, 1.6 + .3 * Math.sin(i * 16), .1), y.round = e, y.mouth = Math.max(y.mouth, .3 * e), y.pupil -= .12 * e, y.brow = .8 * e, p.lean += .05 * Math.sin(i * 4) * e;
	}
	if (c === "snap") {
		let e = Math.sin(s * nm * 5);
		for (let t of [0, 1]) K(t, m, 2.3 + (t ? .16 : -.16) * e, .35, .2);
		L[5] += .08 * e * m, p.lift += .03 * Math.abs(e) * m, y.mouth = Math.max(y.mouth, .8 * m);
	}
	let ce = c === "flower" ? T(.06, .24, s) * (1 - T(.88, .98, s)) : 0;
	if (c === "flower") {
		let e = im(s, .2, .86), t = am((s - .4) / .36);
		K(h, e, 1.35 + .2 * t, 1.05, .15, .25), K(+!h, e * .8, 1.1, 1.15, .1, .35), R[4] += g * .3 * e, R[3] += .2 * t, R[5] += g * .12 * e, y.gaze = [E(y.gaze[0], g * .7, e), E(y.gaze[1], .5, e)], y.mouth = Math.max(y.mouth, .7 * e * (1 - t)), b = Math.max(b, t), H("feeler", (t, n, r) => {
			n === h && !r.one && (t.fore += .35 * e);
		});
	}
	t.dizzy && (R[5] += .16 * Math.sin(i * 7), R[4] += .12 * Math.cos(i * 7), y.mouth = Math.max(y.mouth, .45), y.round = .6, y.smile = -.4), b = w(Math.max(b, t.dizzy ? 0 : t.shut)), n.face.grin && y.smile > .9 && !l && (y.mouth = Math.max(y.mouth, n.face.grin)), y.open = [y.open[0] * (1 - b), y.open[1] * (1 - b)];
	let le = Z([
		L[0],
		L[1],
		L[2],
		L[3] - P[0],
		L[4],
		L[5]
	]), ue = r.head ? Q(le, ...r.head) : [
		L[0],
		L[1],
		L[2]
	], de = [
		ue[0] + R[0],
		ue[1] + R[1],
		ue[2] + R[2],
		R[3],
		R[4],
		R[5]
	];
	return r.head || (de[3] = R[3] * .7 + L[3], de[4] = R[4] * .75 + L[4], de[5] = R[5] * .8 + L[5]), {
		face: y,
		whole: p,
		stance: {
			hips: L,
			bend: [
				0,
				0,
				0,
				J.spine
			],
			head: de,
			paws: [
				L,
				L,
				L,
				L
			],
			knee: [0, 0],
			tail: [
				0,
				0,
				0,
				0
			],
			ears: [[0, 0], [0, 0]],
			critter: {
				limbs: V,
				feet: W,
				aloft: x,
				puff: M,
				flower: ce,
				mine: h,
				hand: z
			}
		}
	};
}
var sm = (e, t) => [
	Math.sin(e) * Math.cos(t),
	-Math.cos(e),
	Math.sin(e) * Math.sin(t)
];
function cm(e, t, n, r, i) {
	let [a, o, s] = sm(e, t), c = [
		-a,
		-o,
		-s
	], l = [
		Math.cos(e) * Math.cos(t),
		Math.sin(e),
		Math.cos(e) * Math.sin(t)
	], u = cp(l, c), [d, f] = [Math.cos(n) * r, Math.sin(n) * r];
	return ap([
		l[0] * d - u[0] * f,
		l[1] * d - u[1] * f,
		l[2] * d - u[2] * f
	], [
		c[0] * r,
		c[1] * r,
		c[2] * r
	], [
		l[0] * f + u[0] * d,
		l[1] * f + u[1] * d,
		l[2] * f + u[2] * d
	], i);
}
function lm(e, t) {
	let [n, r] = [t.critter, e.critter], i = Array.from({ length: 100 }, () => tm), a = Z(e.hips), o = Z(e.head);
	[i[q.hips], i[q.chest], i[q.head]] = [
		a,
		op(a, Z([
			0,
			J.spine,
			0,
			0,
			0,
			0
		])),
		o
	];
	let [s, c] = [[em(a), a], [em(o), o]];
	if (r.puff && !n.head) for (let e of c) for (let t = 0; t < 9; t++) e[t] *= 1 + r.puff;
	let l = n.head ? s : [0, 1].map((t) => t ? Z([...e.hips]) : em(Z([...e.hips])));
	if (tt(n).forEach(({ left: e, right: t }, a) => {
		let o = n.limbs[a], u = o.long / o.joints;
		for (let d of o.one ? [1] : [0, 1]) {
			let f = r.limbs[a][d], p = o.on === void 0 ? null : i[tt(n)[o.on][d ? "right" : "left"] + n.limbs[o.on].joints - 1], m = p ? d ? p : em(p) : (o.up ? c : o.role === "leg" ? l : s)[d], h = d ? t : e, g = (e, t) => {
				i[h + e] = d ? t : em(t);
			};
			if (f.size < .02) continue;
			let _ = r.feet[a]?.[d];
			if (_) {
				let e = Q(m, ...o.at), [t, n, i] = sm(f.out, f.fore), a = Math.max(r.aloft, f.free), s = o.long * (o.hand && o.long > .6 ? E(.94, .7, f.free) : .94), c = Q(m, o.at[0] + t * s, o.at[1] + n * s, o.at[2] + i * s), l = [
					E(d ? _[0] : -_[0], c[0], a),
					Math.max(E(_[1], c[1], a), r.aloft > .5 ? -9 : rm),
					E(_[2], c[2], a)
				], p = D(l[0] - e[0], l[1] - e[1], l[2] - e[2]) || 1, h = Math.min(1, o.long * 1.12 / p), v = [
					E(e[0], l[0], h),
					E(e[1], l[1], h),
					E(e[2], l[2], h)
				], y = o.joints > 1 ? dp(e, v, u, u, o.knee ?? [
					.2,
					0,
					1
				]) : v;
				g(0, up(e, y, [
					0,
					0,
					1
				], o.joints > 1 ? u : o.long)), o.joints > 1 && g(1, up(y, v, [
					0,
					0,
					1
				], u));
				continue;
			}
			let [v, y] = o.sway ?? (o.role === "tail" || o.role === "tentacle" ? [1, .6] : [1, 0]), b = o.at;
			for (let e = 0; e < o.joints; e++) {
				let t = f.wave * Math.sin(f.phase - e * .9) * (.5 + e * .5), n = cm(f.out + f.curl * e + t * v, f.fore + f.sweep * e + t * y, f.round, f.size, b);
				g(e, op(m, n));
				let [r, i, a] = sm(f.out + f.curl * e + t * v, f.fore + f.sweep * e + t * y);
				b = [
					b[0] + r * u * f.size,
					b[1] + i * u * f.size,
					b[2] + a * u * f.size
				];
			}
		}
	}), r.flower > .01 && r.hand >= 0) {
		let e = n.limbs[r.hand], [t, a, o] = Q(i[(r.mine ? tt(n)[r.hand].right : tt(n)[r.hand].left) + e.joints - 1], 0, -e.long / e.joints, 0);
		i[27] = Z([
			t,
			a,
			o + .05,
			.18,
			r.mine ? .1 : -.1,
			r.mine ? -.28 : .28
		]).map((e, t) => t < 9 ? e * r.flower : e);
	}
	return i;
}
// src/lib/pets/soar.ts
var um = Math.PI * 2, dm = (e, t, n) => T(0, t, e) * (1 - T(n, 1, e)), eh = (e) => e <= 0 || e >= 1 ? 0 : Math.sin(e * Math.PI), th = (e, t, n) => Array.isArray(e) ? e.map((e, r) => th(e, t[r], n)) : E(e, t, n), nh = (e, t, n) => n <= .001 ? e : Object.fromEntries(Object.entries(e).map(([e, r]) => [e, th(r, t[e], w(n))])), rh = (e) => Array.isArray(e) ? e.map(rh) : e, ih = (e) => ({
	hips: rh(e.hips),
	head: rh(e.head),
	feet: rh(e.feet),
	wings: rh(e.wings),
	more: rh(e.more)
}), ah = (e) => [e(-1), e(1)], oh = (...e) => [[...e], [...e]], sh = [
	0,
	0,
	0,
	0,
	0,
	0
], ch = (e, t) => Z([
	t[0],
	t[1],
	t[2],
	t[3] - (e.lean ?? 0),
	t[4],
	t[5]
]), lh = .045;
function uh(e) {
	let t = e.lean ?? 0, n = e.leg[0] + e.leg[1], r = (t = 0, n = 0) => ah((r) => [
		r * (e.hip[0] + t),
		lh,
		e.hip[2] + .02 + n,
		0,
		r * .24,
		0
	]), i = (t, r, i, a) => {
		let o = ch(e, t);
		return ah((t) => {
			let [s, c, l] = Q(o, t * e.hip[0], e.hip[1], e.hip[2]);
			return [
				s,
				c + n * r,
				l + n * i,
				a,
				t * .12,
				0
			];
		});
	}, a = Math.min(e.high, .53), o = [
		0,
		e.high + .1,
		0,
		Math.max(t, 1.02),
		0,
		0
	], s = [
		0,
		e.high + .1,
		0,
		E(t, .34, .6),
		0,
		0
	], c = [
		0,
		e.high + .1,
		0,
		Math.max(t, 1.16),
		0,
		0
	], l = [
		0,
		E(e.high, a, .75),
		-.04,
		t + .34,
		0,
		0
	], u = [
		0,
		.42,
		.12,
		-.72,
		0,
		0
	];
	return {
		STAND: {
			hips: [
				0,
				e.high,
				0,
				t,
				0,
				0
			],
			head: [
				0,
				0,
				0,
				0,
				0,
				0
			],
			feet: r(),
			wings: oh(...sh),
			more: [
				0,
				0,
				0,
				0
			]
		},
		NEST: {
			hips: [
				0,
				a,
				0,
				t,
				0,
				0
			],
			head: [
				0,
				e.neck ? -.34 : -.1,
				e.neck ? -.12 : .03,
				.22,
				0,
				0
			],
			feet: r(0, .05),
			wings: oh(.03, .06, 0, 0, 0, 0),
			more: [
				0,
				0,
				0,
				0
			]
		},
		SQUAT: {
			hips: l,
			head: [
				0,
				-.05,
				.05,
				-.12,
				0,
				0
			],
			feet: r(.02),
			wings: oh(.75, 1, -.5, .5, .6, 0),
			more: [
				.4,
				.3,
				0,
				.2
			]
		},
		FLY: {
			hips: o,
			head: [
				0,
				.05,
				0,
				-.06,
				0,
				0
			],
			feet: i(o, -.25, -.8, 1.5),
			wings: oh(1, .2, 0, .92, .9, 0),
			more: [
				1,
				.75,
				0,
				1
			]
		},
		HOVER: {
			hips: s,
			head: [
				0,
				.02,
				0,
				0,
				0,
				0
			],
			feet: i(s, -.72, -.1, .55),
			wings: oh(1, .3, .12, .42, 1, 0),
			more: [
				.6,
				1,
				0,
				.12
			]
		},
		GLIDE: {
			hips: c,
			head: [
				0,
				.06,
				0,
				-.08,
				0,
				0
			],
			feet: i(c, -.1, -.85, 1.6),
			wings: oh(1, .26, .05, .86, 1, .12),
			more: [
				1,
				.6,
				0,
				1
			]
		},
		LAND: {
			hips: s,
			head: [
				0,
				.02,
				.02,
				.1,
				0,
				0
			],
			feet: i(s, -.72, .5, -.45),
			wings: oh(1, .75, .2, .12, 1, 0),
			more: [
				.3,
				1,
				0,
				0
			]
		},
		BACK: {
			hips: u,
			head: [
				0,
				0,
				.06,
				.1,
				0,
				0
			],
			feet: i(u, .35, .8, -1.1),
			wings: oh(.8, .25, .2, .05, .8, 0),
			more: [
				0,
				.6,
				0,
				0
			]
		}
	};
}
var dh = /* @__PURE__ */ new WeakMap(), eg = (e) => dh.get(e) ?? (dh.set(e, uh(e)), dh.get(e));
function tg(e, t, n) {
	let r = n.bird, i = eg(r), { clock: a, cuddle: o, hug: s, t: c, play: l, sleep: u, look: d, run: f, air: p } = e, m = {
		turn: 0,
		dip: 0,
		lean: 0,
		lift: 0,
		tall: 0
	}, h = l ? dm(c, .14, .82) : 0, g = +(e.hand > 0), _ = e.hand, v = w(e.stride) * (1 - p), y = w(e.stride) * p, b = {
		open: [1, 1],
		arch: 1,
		gaze: [w(d[0] * 1.9, -1, 1), w(d[1] * 2.4, -1, 1)],
		pupil: 1,
		mouth: 0,
		round: 0,
		smile: 1,
		cross: 0,
		brow: 0,
		dizzy: Number(t.dizzy),
		tears: 0
	}, x = 0, S = T(0, 1, p), C = l === "glide" ? dm(w((c - .2) / .62), .16, .86) : 0, ee = l === "fly" ? dm(w((c - .14) / .6), .2, .8) : 0, D = l === "pounce" ? T(r.reach ? .33 : .36, r.reach ? .54 : .5, c) * (1 - T(.76, .94, c)) : 0, O = l === "belly" ? dm(c, .2, .82) : 0, k = nh(nh(i.HOVER, i.FLY, Math.max(y, ee)), i.GLIDE, C), A = nh(i.STAND, i.NEST, Math.max(u, .5 * e.sit) * (1 - v));
	A = nh(A, i.SQUAT, Math.max(e.crouch * (1 - v * .5), p < .5 && [
		"fly",
		"glide",
		"hover"
	].includes(l) ? T(0, .06, c) * (1 - T(.12, .26, c)) * (1 - p * 2) : 0)), A = nh(A, k, S), A = nh(A, i.LAND, Math.max(e.climb < 0 ? eh(p) * T(0, 1, -e.climb) : 0, D)), A = nh(A, i.BACK, O), A = ih(A);
	let { hips: j, head: M, feet: N, wings: [P, F], more: I } = A, L = [P, F], R = Math.sin(a * (u > .5 ? 1.7 : 2.6));
	M[1] += .008 * R;
	let z = (1 - u) * (1 - Math.max(o, s, h)), B = Math.floor(a / 1.7), te = (e) => {
		let t = Math.sin(e * 91.7) * 43758.5;
		return (t - Math.floor(t)) * 2 - 1;
	}, ne = T(0, .09, a / 1.7 - B);
	M[5] += .11 * E(te(B - 1), te(B), ne) * z, M[4] += d[0] * 1.15 + .1 * E(te(B + 40), te(B + 41), ne) * z, M[3] += d[1] * .95, j[4] += d[0] * .25 * (1 - v), I[2] += .16 * eh((a + .8) % 3.7 / .5) * Math.sin(a * 26) * z;
	let V = 0, H = e.flap * r.beat * um, re = (e, t, n = 0) => {
		if (e < .002) return;
		let [r, i] = [Math.cos(H - n), Math.sin(H - n)], a = L[t];
		a[1] += .78 * r * e, a[0] = E(a[0], a[0] * (1 - .24 * Math.max(0, -i)), e), a[2] += .2 * i * e, a[3] -= .22 * i * e, a[5] += .75 * i * e;
	}, U = S * (1 - .94 * C) * (1 + .3 * w(e.climb, 0, 1)) * (1 - .18 * Math.max(y, ee));
	for (let e of [0, 1]) re(U, e);
	if (S) {
		m.lift += S * (.36 + .03 * Math.sin(a * 2.1)) + .035 * Math.sin(H - .5) * U * Math.min(1, 4 / r.beat), j[0] += .05 * Math.sin(a * 1.3) * S, M[0] += .05 * Math.sin(a * 1.3) * S, j[3] += .03 * Math.sin(H) * U;
		for (let e of [0, 1]) N[e][2] += .02 * Math.sin(a * 3 + e * 2) * S;
		b.mouth = Math.max(b.mouth, .55 * Math.max(ee, C, y));
	}
	if (l === "fly" || l === "glide") {
		let e = T(.16, .84, c) * um * _, t = dm(w((c - .12) / .76), .2, .8);
		m.turn += .75 * Math.sin(e) * t, m.lean -= .24 * Math.cos(e) * _ * t, m.lift += (l === "fly" ? .12 * Math.sin(e * 2) : .22 * Math.sin(c * Math.PI)) * t, M[4] -= .4 * Math.sin(e) * t;
	}
	if (v > .001) {
		let t = e.phase, n = r.leg[0] + r.leg[1], i = Math.min(.34, .1 + n * .45) * (.75 + .45 * f) * v;
		for (let e of [0, 1]) {
			let r = t + e * Math.PI, a = Math.max(0, Math.cos(r));
			N[e][2] += Math.sin(r) * i, N[e][1] += a * (.06 + n * .22 + .05 * f) * v, N[e][3] += (a * .75 - Math.max(0, -Math.sin(r)) * .3) * v;
		}
		let a = (r.waddle ?? .05) * v;
		j[5] += Math.sin(t + .5) * a, j[0] += Math.sin(t + .5) * a * .3, M[5] -= Math.sin(t + .5) * a * .5, j[1] += .03 * Math.abs(Math.cos(t)) * v, j[3] += (.05 + .3 * f) * v, M[2] += .06 * Math.sin(t * 2 + .8) * (1 - .5 * f) * v;
		for (let e of L) e[0] += .42 * f * v, e[1] += (.12 + .3 * f) * v, e[2] -= .4 * f * v, e[3] += .5 * f * v;
		I[2] += .12 * Math.sin(t) * v, b.mouth = Math.max(b.mouth, .7 * T(.4, .9, v * (.4 + f)));
	}
	let ie = eh((a + 1.3) % 4.1 / .17) + eh(((a + 1.3) % 12.3 - .24) / .17);
	x = Math.min(1, ie) * (1 - u), u > .001 && (b.arch = E(1, -1, T(.2, .6, u)), x = Math.max(x, T(.1, .7, u)), j[1] += .012 * R * u, M[1] += .012 * R * u, b.gaze = [0, 0]), e.crouch > .001 && (j[5] += Math.sin(a * 21) * .08 * e.crouch, b.pupil += .2 * e.crouch);
	let W = (e, t, n) => {
		th(L[e], n, w(t)).forEach((t, n) => L[e][n] = t);
	}, G = [
		.62,
		-.12,
		1.45,
		.05,
		.35,
		-.75
	];
	if (o > .001) {
		let e = Math.sin(a * 3.4);
		M[5] += (.24 * e + .08) * o, M[4] += .2 * Math.cos(a * 3.4) * o, M[3] -= .1 * o;
		for (let e of [0, 1]) W(e, o, [
			.22,
			.25 + .1 * Math.sin(a * 11 + e),
			.1,
			0,
			.3,
			0
		]);
		m.tall += Math.sin(a * 24) * .004 * o, x = Math.max(x, o), b.mouth = Math.max(b.mouth, .3 * o);
	}
	if (s > .001) {
		for (let e of [0, 1]) W(e, s, [
			.7,
			-.05 + .05 * Math.sin(a * 5.2),
			1.3,
			.05,
			.5,
			-.7
		]);
		M[5] += .2 * s, M[3] += .08 * s, m.lean += .05 * Math.sin(a * 2.6) * s, m.tall += .018 * Math.sin(a * 5.2) * s, x = Math.max(x, s), b.mouth = Math.max(b.mouth, .3 * s);
	}
	let K = (e, n, i, a) => {
		i *= r.reach ? .45 : 1 - .3 * w((r.lean ?? 0) * 2);
		let o = n ? 1 : -1, s = T(0, .3, e) * (1 - T(.3, .46, e)), c = T(.3, .46, e) * (1 - T(.62, 1, e));
		W(n, s, [
			.95,
			.85,
			-.5,
			.1,
			.8,
			.3
		]), W(n, c, [
			.95,
			-.15 - .4 * w(t.at?.[1] ?? 0, -1, 1) * -1,
			1.35,
			.1,
			.7,
			-.45
		]), j[4] += o * (.24 * s - .4 * c) * i, j[3] += (.12 * c - .08 * s) * i, M[3] += (.34 * c - .16 * s) * a, M[2] += (.08 * c - .04 * s) * a, M[4] += w(t.at?.[0] ?? 0, -.6, .6) * .4 * c;
	};
	if (l === "swat" && (K(c, g, 1, 1), b.mouth = Math.max(b.mouth, .7 * dm(c, .3, .7))), l === "fury" && (K(c * 5 % 1, (Math.floor(c * 5) + g) % 2 ? 1 : 0, .7, 1.2), b.cross = h, b.mouth = Math.max(b.mouth, h), b.smile = E(1, -.6, h), b.pupil -= .2 * h, I[1] += .9 * h, m.tall += .02 * Math.sin(a * 40) * h), D) {
		b.mouth = Math.max(b.mouth, D);
		for (let e of [0, 1]) re(.6 * D, e);
	}
	if (l === "wave" && (W(g, h, [
		.95,
		.72 + .34 * Math.sin(c * um * 4),
		.15,
		.05,
		.75,
		.35 * Math.cos(c * um * 4)
	]), M[5] += .16 * _ * h, j[5] += .06 * _ * h, x = Math.max(x, .95 * dm(c, .25, .6)), b.mouth = Math.max(b.mouth, h)), l === "groom") {
		let e = Math.sin(c * um * 9);
		W(g, h, [
			.42,
			.32,
			.25,
			.1,
			.8,
			0
		]), M[4] += _ * (1.22 + .06 * e) * h, M[3] += (.42 + .05 * e) * h, M[5] += _ * .2 * h, M[0] += _ * .1 * h, M[1] -= .05 * h, x = Math.max(x, .96 * h), V = .25 * (.5 + .5 * e) * h;
	}
	if (l === "scratch") {
		let e = Math.sin(c * um * 11), t = Q(ch(r, j), ...r.head);
		N[g] = th(N[g], [
			_ * (t[0] * _ + .42 * r.ball[0] / .6 + .03 * e),
			Math.min(t[1] - .25 * (r.ball[0] / .6) + .06 * e, r.high + .5),
			.3,
			-.9,
			0,
			_ * .3
		], h), M[5] -= _ * (.42 + .04 * e) * h, M[1] -= .08 * h, j[5] -= _ * .1 * h, W(+!g, h, [
			.6,
			.35,
			0,
			0,
			.6,
			0
		]), x = Math.max(x, h);
	}
	if (l === "yawn") {
		let e = dm(c, .3, .75);
		M[3] -= .34 * e, b.mouth = Math.max(b.mouth, 1.2 * e), b.arch = -1, x = Math.max(x, e);
		for (let t of [0, 1]) W(t, e, [
			.75,
			.35,
			-.1,
			.05,
			.8,
			.1
		]);
		m.tall += .03 * e;
	}
	if (l === "stretch") {
		let e = dm(c, .3, .76);
		W(g, e, [
			1,
			-.32,
			-.25,
			.1,
			1,
			0
		]), N[g][0] += _ * .22 * e, N[g][2] -= .2 * e, N[g][3] += .7 * e, N[g][1] += .05 * e, j[5] += _ * .2 * e, M[5] -= _ * .24 * e, I[1] += e, x = Math.max(x, e), b.mouth = Math.max(b.mouth, .3 * e);
	}
	if (l === "wink") {
		let e = T(.16, .28, c) * (1 - T(.76, .9, c));
		b.open[g] = 1 - e, M[5] += _ * .2 * e, b.mouth = Math.max(b.mouth, .5 * e), x = 0;
	}
	if (l === "surprise") {
		let e = eh(c / .3);
		m.lift += .28 * e, M[1] += .05 * h, b.pupil -= .2 * h, b.brow = 1.3 * h, b.mouth = Math.max(b.mouth, .9 * h), b.round = h;
		for (let t of [0, 1]) W(t, h, [
			.8,
			.55 + .3 * e,
			.1,
			.05,
			1,
			.2
		]);
		I[1] += h, x = Math.min(x, 1 - h);
	}
	if (l === "sad") {
		M[1] -= .06 * h, M[3] += .24 * h, M[5] += .05 * Math.sin(a * 1.6) * h, j[1] -= .03 * h;
		for (let e of [0, 1]) W(e, h, [
			.2,
			.05,
			.05,
			0,
			0,
			0
		]);
		b.cross = -.85 * h, b.brow = .5 * h, b.smile = E(1, -1, h), b.pupil += .12 * h, b.tears = T(.15, .4, c) * (1 - T(.85, 1, c));
	}
	if (l === "tilt") {
		let e = (T(.1, .18, c) - 2 * T(.48, .56, c) + T(.86, .96, c)) * _;
		M[5] += .52 * e, M[0] -= .08 * e, b.pupil += .14 * h, b.brow += .7 * h;
	}
	if (l === "dance") {
		let e = Math.sin(c * um * 4);
		m.turn += .26 * Math.sin(c * um * 2) * h, j[5] += .14 * e * h, M[5] -= .2 * e * h, M[2] += .05 * Math.sin(c * um * 8) * h, m.lift += .08 * Math.abs(e) * h;
		for (let t of [0, 1]) W(t, h, [
			.85,
			.35 + (t ? .5 : -.5) * e,
			.1,
			.05,
			.9,
			(t ? -.3 : .3) * e
		]), N[t][1] += Math.max(0, (t ? 1 : -1) * e) * .1 * h;
		I[1] += h, x = Math.max(x, .95 * h), b.mouth = Math.max(b.mouth, h);
	}
	if (l === "kiss") {
		let [e, t] = [dm(c, .2, .42), T(.4, .55, c) * (1 - T(.85, 1, c))];
		W(g, e, [
			G[0],
			.42,
			G[2],
			G[3],
			G[4],
			-.95
		]), W(g, t, [
			.85,
			.35,
			1.05,
			.05,
			.7,
			.1
		]), M[5] += _ * .12 * t, M[3] -= .1 * t, b.open[+!g] = 1 - t, x = Math.max(x, e), b.mouth = Math.max(b.mouth, .15 * e, .6 * t);
	}
	if (l === "twirl") {
		m.turn += um * T(.12, .86, c) * _, m.lift += .34 * eh((c - .1) / .75);
		for (let e of [0, 1]) W(e, h, [
			1,
			.3,
			0,
			.1,
			1,
			.25
		]);
		I[1] += h, b.mouth = Math.max(b.mouth, h), x = Math.max(x, .9 * h);
	}
	if (O) {
		for (let e of [0, 1]) N[e][1] += .05 * Math.sin(a * 7 + e * 2.4) * O, N[e][2] += .05 * Math.cos(a * 7 + e * 2.4) * O;
		for (let e of [0, 1]) L[e][1] += .2 * Math.sin(a * 6 + e) * O;
		m.lean += .1 * Math.sin(a * 3.2) * O, x = Math.max(x, O), b.mouth = Math.max(b.mouth, O);
	}
	if (l === "flap") {
		let e = dm(c, .16, .8);
		for (let t of [0, 1]) W(t, e, [
			1,
			.3,
			.05,
			.2,
			1,
			0
		]), re(.95 * e, t);
		j[3] -= .2 * e, M[1] += .04 * e, m.lift += .05 * e * Math.abs(Math.sin(H)), I[1] += e, b.mouth = Math.max(b.mouth, .8 * e);
	}
	let [ae, oe] = [0, 0];
	if (l === "perch") {
		let e = T(.12, .24, c) * (1 - T(.8, .92, c));
		oe = T(0, .12, c) * (1 - T(.9, 1, c)), m.lift += .2 * e + .16 * (eh((c - .1) / .16) + eh((c - .78) / .16));
		let t = eh((c - .08) / .2) + eh((c - .76) / .2);
		for (let e of [0, 1]) W(e, t, [
			1,
			.5,
			0,
			.2,
			1,
			0
		]), re(t * .8, e);
		for (let t of [0, 1]) N[t][3] += .1 * e, N[t][4] *= 1 - .7 * e;
		j[5] += .05 * Math.sin(a * 2.3) * e, M[4] += .55 * Math.sin(T(.25, .78, c) * um) * e, I[2] += .1 * Math.sin(a * 5) * e;
	}
	if (l === "star") {
		ae = T(.08, .25, c) * (1 - T(.86, .98, c));
		let e = dm(c, .2, .84);
		W(g, e, [
			.78,
			.3 + .1 * Math.sin(c * um * 3),
			.95,
			.05,
			.4,
			-.3
		]), M[4] += _ * .32 * e, M[5] += _ * .1 * e, b.gaze = [E(b.gaze[0], _ * .8, e), b.gaze[1]], b.mouth = Math.max(b.mouth, .8 * e), m.lift += .06 * Math.abs(Math.sin(c * um * 3)) * e, c > .45 && c < .75 && (x = Math.max(x, dm((c - .45) / .3, .2, .8)));
	}
	if (t.dizzy) {
		M[5] += .16 * Math.sin(a * 7), M[4] += .12 * Math.cos(a * 7);
		for (let e of [0, 1]) W(e, .6, [
			.6,
			.3 + .2 * Math.sin(a * 7 + e * 3),
			0,
			.1,
			.7,
			0
		]);
		b.mouth = Math.max(b.mouth, .45), b.smile = -.4;
	}
	x = w(Math.max(x, t.dizzy ? 0 : t.shut)), b.open = [b.open[0] * (1 - x), b.open[1] * (1 - x)];
	for (let e of L) e[0] = w(e[0]);
	for (let e of N) e[1] = Math.max(e[1], lh);
	V = Math.min(1.2, Math.max(V, b.mouth));
	let se = ch(r, j), ce = Z([
		j[0],
		j[1],
		j[2],
		0,
		j[4],
		0
	]), le = Q(se, ...r.head), ue = r.reach ? Q(ce, ...r.reach) : le, de = le.map((e, t) => E(e, ue[t], I[3])), et = [
		de[0] + M[0],
		de[1] + M[1],
		de[2] + M[2],
		M[3],
		M[4],
		M[5]
	];
	return {
		face: b,
		whole: m,
		stance: {
			hips: j,
			bend: [
				0,
				0,
				0,
				J.spine
			],
			head: et,
			paws: [
				N[0],
				N[1],
				N[0],
				N[1]
			],
			knee: [0, 0],
			tail: [
				0,
				0,
				0,
				0
			],
			ears: [[0, 0], [0, 0]],
			bird: {
				wings: [P, F],
				tail: [
					I[0],
					I[1],
					I[2]
				],
				jaw: V,
				reach: I[3],
				star: ae * _,
				branch: oe
			}
		}
	};
}
var ng = (e, t, n = 1) => [
	e[0] + t[0] * n,
	e[1] + t[1] * n,
	e[2] + t[2] * n
], rg = (e, t, n) => {
	let [r, i] = [Math.cos(n), Math.sin(n)];
	return [[
		0,
		1,
		2
	].map((n) => e[n] * r + t[n] * i), [
		0,
		1,
		2
	].map((n) => t[n] * r - e[n] * i)];
}, ig = (e, t, n) => {
	let [r, i] = [Math.cos(n), Math.sin(n)], [a, o] = [cp(e, t), (e[0] * t[0] + e[1] * t[1] + e[2] * t[2]) * (1 - r)];
	return [
		0,
		1,
		2
	].map((n) => t[n] * r + a[n] * i + e[n] * o);
}, ag = (e, t, n) => {
	let r = [
		-e[0],
		-e[1],
		-e[2]
	];
	return ap(cp(r, t), r, t, n);
};
function og(e, [t, n, r, i, a, o], s, c) {
	let { wing: { size: l, at: u, off: d = 0 } } = e, f = Q(s, ...u), p = (e, t) => [
		e[0] * t[0] + e[3] * t[1] + e[6] * t[2],
		e[1] * t[0] + e[4] * t[1] + e[7] * t[2],
		e[2] * t[0] + e[5] * t[1] + e[8] * t[2]
	], m = w(n) * .5 + d, [h, g] = [p(s, sp([
		Math.sin(m) + .03,
		-Math.cos(m),
		.02
	])), p(s, sp([
		Math.cos(m),
		Math.sin(m),
		.12
	]))], _ = (e) => ig([
		0,
		0,
		1
	], ig([
		0,
		1,
		0
	], e, -r), n), [v, y] = [p(c, _([
		1,
		0,
		0
	])), p(c, _([
		0,
		Math.sin(i),
		-Math.cos(i)
	]))], b = T(0, 1, t), x = sp(th([...h], [...v], b)), S = th([...g], [...y], b), C = x[0] * S[0] + x[1] * S[1] + x[2] * S[2];
	S = sp(ng(S, x, -C));
	let ee = cp(S, x), D = (e, t = x) => {
		let [n, r] = [Math.cos(e), Math.sin(e)];
		return [
			t[0] * n + ee[0] * r,
			t[1] * n + ee[1] * r,
			t[2] * n + ee[2] * r
		];
	}, O = [], k = D(E(.95, -.42, b)), A = ng(f, k, K[0] * l * E(.8, 1, b));
	O[0] = ag(k, S, f), [x, S] = rg(x, S, o * .35);
	let j = D(E(-2.75, .08, b)), M = ng(A, j, K[1] * l), N = S;
	O[1] = ag(j, S, A);
	let P = x;
	[x, S] = rg(x, S, o * .75);
	let F = D(E(.3, .12, b));
	O[2] = ag(F, S, M);
	let I = (e, t, n, r, i, a, o = 0) => {
		let s = D(n, r), c = i;
		o && ([s, c] = rg(s, c, o));
		let l = ag(s, ig(s, c, E(.06, -.2, b)), ng(t, i, a)), u = E(1.45, 1, b);
		for (let e = 0; e < 3; e++) l[e] *= u;
		O[3 + e] = l;
	}, L = E(.72, 1.12, a), R = 1 - .5 * w((e.lean ?? 0) / 1.1);
	for (let e = 0; e < 7; e++) {
		let t = e / 6, n = 1.32 - E(.12, 1.2, t) * L;
		I(e, ng(M, F, K[2] * l * le(e, 7)), E((.5 - .42 * t) * R, n, b), x, S, E(-.012 - .004 * e, -.004 - .003 * e, b), o * .35 * t);
	}
	for (let e = 0; e < 6; e++) {
		let t = e / 5;
		I(7 + e, ng(A, j, K[1] * l * le(e, 6)), E((1 - .62 * t) * R, 1.72 - .4 * t, b), P, N, E(.034 - .006 * e, .004 - .002 * e, b), 0);
	}
	for (let e = 0; e < 8; e++) {
		let t = e >= 5, n = t ? (e - 5) / 2 : e / 4, r = t ? ng(M, F, K[2] * l * (.1 + .8 * n)) : ng(A, j, K[1] * l * (.02 + .95 * n));
		I(13 + e, r, t ? E(.42 - .34 * n, 1.2 - .85 * n * L, b) : E((1.05 - .6 * n) * R, 1.68 - .36 * n, b), t ? x : P, t ? S : N, E(.058 - .004 * e, .012, b), t ? o * .2 * n : 0);
	}
	let z = ag(D(.42 * R), S, ng(ng(f, S, .03 + .012 * l), x, -.05 * l)), B = 1 - T(.05, .45, t);
	return O[24] = B > .01 ? z.map((e, t) => t < 9 ? e * B : e) : tm, O;
}
function sg(e, t) {
	let n = t.bird, r = e.bird, i = Array.from({ length: 100 }, () => tm), a = Z(e.hips), o = op(a, Z([
		0,
		e.bend[3],
		0,
		e.bend[0],
		e.bend[1],
		e.bend[2]
	])), s = Z(e.head);
	[i[q.hips], i[q.chest], i[q.head]] = [
		a,
		o,
		s
	], i[G.jaw] = op(s, Z([
		...n.beak.hinge,
		r.jaw * n.beak.gape,
		0,
		0
	])), i[G.crest] = op(s, Z([
		...n.crestAt ?? [
			0,
			.4,
			0
		],
		-.12 * r.jaw,
		0,
		0
	]));
	let c = Z([
		0,
		0,
		0,
		0,
		e.hips[4],
		e.hips[5]
	]);
	for (let e of [0, 1]) {
		let t = e ? og(n, r.wings[1], o, c) : og(n, r.wings[0], em(o), em(c)).map(em);
		for (let n = 0; n < 3; n++) i[(e ? q.armR : q.armL) + n] = t[n];
		for (let n = 0; n < 22; n++) i[G.quill + e * 22 + n] = t[3 + n];
	}
	let { tail: l } = n, u = Q(a, ...l.at), d = (e, t) => [
		e[t * 3],
		e[t * 3 + 1],
		e[t * 3 + 2]
	], [f, p, m] = [
		0,
		1,
		2
	].map((e) => d(a, e)), h = ig(p, f, r.tail[2]), g = E(l.fan[0], l.fan[1], w(r.tail[1]));
	l.feathers.forEach((e, t) => {
		let n = E(l.lift[0], l.lift[1], r.tail[0]) + (e.up ?? 0), a = ng([
			-p[0] * Math.cos(n),
			-p[1] * Math.cos(n),
			-p[2] * Math.cos(n)
		], m, -Math.sin(n)), o = sp(ng(a, h, -(a[0] * h[0] + a[1] * h[1] + a[2] * h[2]))), s = cp(h, o), c = rg(o, h, e.side * g)[0];
		i[G.tail + t] = ag(c, ig(c, s, .12 * e.side), ng(u, s, .03 * (.5 - Math.abs(e.side)) + t % 2 * .004));
	});
	let _ = ch(n, e.hips);
	for (let t of [0, 1]) {
		let r = t ? 1 : -1, a = Z(e.paws[2 + t]), o = Q(_, n.hip[0] * r, n.hip[1], n.hip[2]), [s, c, l] = [
			a[9] - o[0],
			a[10] - o[1],
			a[11] - o[2]
		], u = Math.min(1, (n.leg[0] + n.leg[1]) * 1.9 / (Math.hypot(s, c, l) || 1)), d = [
			o[0] + s * u,
			o[1] + c * u,
			o[2] + l * u
		];
		a.set(d, 9);
		let f = dp(o, d, n.leg[0], n.leg[1], [
			r * .1,
			0,
			-1
		]), p = [
			0,
			.2,
			1
		], m = t ? q.thighR : q.thighL;
		i[m] = up(o, f, p, n.leg[0]), i[m + 1] = up(f, d, p, n.leg[1]), i[m + 2] = a;
	}
	if (n.neck && t.tail) {
		let [e, a, c, l] = n.neck, u = Q(o, ...e), f = Q(s, ...c), p = 1 - .55 * r.reach, m = Q(o, e[0] + a[0] * p, e[1] + a[1] * p, e[2] + a[2] * p), h = Q(s, c[0] + l[0] * p, c[1] + l[1] * p, c[2] + l[2] * p), g = (e) => [
			0,
			1,
			2
		].map((t) => (1 - e) ** 3 * u[t] + 3 * e * (1 - e) ** 2 * m[t] + 3 * e * e * (1 - e) * h[t] + e ** 3 * f[t]), _ = d(o, 0);
		for (let e = 0; e < 6; e++) {
			let [n, r] = [g(e / 6), g((e + 1) / 6)], a = ng(r, n, -1), o = sp(a), s = sp(cp(_, o));
			_ = cp(o, s);
			let c = Math.hypot(...a) / t.tail.long;
			i[q.tail + e] = ap(_, [
				o[0] * c,
				o[1] * c,
				o[2] * c
			], s, n);
		}
	}
	if (r.star) {
		let e = Math.sign(r.star), t = Q(i[e > 0 ? G.quill + 22 + 3 : G.quill + 3], 0, -.3 * n.wing.size, 0), a = Math.abs(r.star);
		i[G.star] = Z([
			t[0],
			t[1] + .2,
			t[2] + .12,
			0,
			0,
			-.15 * e
		]).map((e, t) => t < 9 ? e * a : e);
	}
	return r.branch && (i[G.branch] = Float32Array.of(r.branch, 0, 0, 0, r.branch, 0, 0, 0, r.branch, 0, -.05500000000000001, n.hip[2] + .06)), i;
}
// src/lib/pets/pose.ts
var $ = (e, t, n, r = 0, i = 0, a = 0) => [
	e,
	t,
	n,
	r,
	i,
	a
], cg = (e, t, n, r = 0, i = 0, a = 0) => [$(-e, t, n, r, -i, -a), $(e, t, n, r, i, a)], lg = {
	hips: $(0, .33, -.06, .1),
	bend: [
		.02,
		0,
		0,
		.21
	],
	head: $(0, 1.29, .06),
	paws: [...cg(.165, .082, .33, 0, .05), ...cg(.4, .08, .16, 0, .32)],
	knee: [-.2, 1.4],
	tail: [
		1.15,
		-.1,
		.35,
		1.75
	],
	ears: [[0, 0], [0, 0]]
}, ug = {
	hips: $(0, .47, -.36, 1.46),
	bend: [
		-.12,
		0,
		0,
		.36
	],
	head: $(0, 1.02, .42),
	paws: [...cg(.165, .082, .17), ...cg(.2, .08, -.4, 0, .05)],
	knee: [-.6, .9],
	tail: [
		.12,
		.75,
		.2,
		1.1
	],
	ears: [[0, 0], [0, 0]]
}, dg = {
	hips: $(0, .56, -.44, 1.85),
	bend: [
		-.1,
		0,
		0,
		.4
	],
	head: $(0, .72, .46, -.04),
	paws: [...cg(.27, .082, .5, 0, .1), ...cg(.21, .08, -.46, 0, .08)],
	knee: [-.9, .8],
	tail: [
		.1,
		.9,
		.3,
		1.3
	],
	ears: [[0, 0], [0, 0]]
}, e_ = {
	hips: $(0, .56, -.4, 1.35),
	bend: [
		-.15,
		0,
		0,
		.42
	],
	head: $(0, 1.1, .42, -.12),
	paws: [...cg(.2, .52, .86, -.9, .05), ...cg(.2, .3, -.92, 1, .1)],
	knee: [-.3, .3],
	tail: [
		.1,
		.5,
		0,
		.8
	],
	ears: [[-.5, 0], [-.5, 0]]
}, t_ = {
	hips: $(.5, .33, -.1, 1.45, -1.2),
	bend: [
		.05,
		-.1,
		0,
		.34
	],
	head: $(-.3, .55, .26, .06, .1, .12),
	paws: [
		$(-.52, .09, .7, 0, .1),
		$(-.06, .09, .74, 0, -.1),
		$(.3, .08, -.3, 0, -.6),
		$(.5, .08, .34, 0, -.9)
	],
	knee: [-.4, 1.2],
	tail: [
		1.75,
		-.12,
		2.75,
		.16
	],
	ears: [[0, .15], [0, .25]]
}, n_ = {
	hips: $(0, .5, -.04, .02),
	bend: [
		0,
		0,
		0,
		.22
	],
	head: $(0, 1.52, .1),
	paws: [...cg(.44, .66, .26, -.6, 0, .5), ...cg(.2, .08, .08, 0, .25)],
	knee: [-.2, .9],
	tail: [
		1.3,
		.1,
		.3,
		1.5
	],
	ears: [[0, 0], [0, 0]]
}, r_ = {
	hips: $(0, .36, .24, -.95),
	bend: [
		.2,
		0,
		0,
		.26
	],
	head: $(0, 1.03, -.16, -.1),
	paws: [...cg(.46, .72, .42, -1.15, 0, -.35), ...cg(.42, .42, .76, -1.3, .25, -.15)],
	knee: [.4, .8],
	tail: [
		1.9,
		.05,
		1,
		.6
	],
	ears: [[0, .2], [0, .2]]
}, i_ = {
	hips: $(0, .33, -.42, 1.4),
	bend: [
		-.05,
		0,
		0,
		.34
	],
	head: $(0, .68, .34, .04),
	paws: [...cg(.24, .085, .72, 0, .06), ...cg(.42, .08, -.12, 0, .35)],
	knee: [-.4, 1.2],
	tail: [
		.7,
		.1,
		1.9,
		.25
	],
	ears: [[0, 0], [0, 0]]
}, a_ = {
	...lg,
	hips: $(0, .2, 0, 0),
	bend: [
		0,
		0,
		0,
		.2
	],
	head: $(0, 1, .44)
}, o_ = {
	hips: $(0, .385, -.02, 0),
	bend: [
		.02,
		0,
		0,
		.21
	],
	head: $(0, 1.27, .04),
	paws: [...cg(.335, .43, .3, .55, -.55, .3), ...cg(.29, .105, .42, -.35, .3)],
	knee: [.1, .5],
	tail: [
		1.15,
		-.1,
		.35,
		1.75
	],
	ears: [[0, 0], [0, 0]]
}, s_ = {
	SIT: lg,
	PLOP: o_,
	STAND: ug,
	BOW: dg,
	LEAP: e_,
	CURL: t_,
	UP: n_,
	BACK: r_,
	LOAF: i_,
	SLUG: a_
}, c_ = /* @__PURE__ */ new Set([
	"swat",
	"fury",
	"wave",
	"groom",
	"scratch",
	"kiss",
	"yawn",
	"dance",
	"twirl"
]), l_ = (e, t, n) => Array.isArray(e) ? e.map((e, r) => l_(e, t[r], n)) : E(e, t, n), u_ = (e, t, n) => n <= .001 ? e : Object.fromEntries(Object.keys(e).map((r) => [r, l_(e[r], t[r], w(n))])), d_ = (e, t, n) => T(0, t, e) * (1 - T(n, 1, e)), e1 = (e) => e <= 0 || e >= 1 ? 0 : Math.sin(e * Math.PI), t1 = Math.PI * 2;
function n1(e, t, n) {
	if (n.bird) return tg(e, t, n);
	if (n.critter) return om(e, t, n);
	let { clock: r, cuddle: i, hug: a, t: o, play: s, sleep: c, look: l, run: u } = e, d = {
		turn: 0,
		dip: 0,
		lean: 0,
		lift: 0,
		tall: 0
	}, f = w(e.stride), p = s ? d_(o, .14, .82) : 0, m = +(e.hand > 0), h = e.hand, g = n.rest === "SLUG", _ = s ? Math.min(.48, .34 / ep[s][0]) : 1, v = Math.max(c_.has(s) ? d_(o, _, 1 - _) : 0, a, i) * (1 - f), y = s_[n.rest ?? "SIT"], b = u_(u_(y === o_ ? o_ : u_(y, lg, v), t_, c * (1 - f)), ug, T(.05, .6, f)), x = e.crouch * (1 - f * .5);
	b = u_(b, dg, x);
	let S = s === "pounce" ? T(.36, .56, o) * (1 - T(.72, .92, o)) : 0;
	b = u_(b, e_, S);
	let C = s === "belly" ? d_(o, .2, .82) : 0;
	b = u_(b, r_, C);
	let ee = s === "dance" || s === "twirl" ? p : a > i ? a * .55 : 0;
	b = u_(b, n_, ee * (1 - f));
	let D = s === "yawn" ? d_(o, .3, .75) : 0, O = s === "stretch" ? d_(o, .3, .76) : 0;
	b = u_(b, dg, O), g && (b = u_(a_, {
		...a_,
		head: $(0, .62, .62, .1)
	}, Math.max(c, x, O))), b = structuredClone(b);
	let k = n.neck ?? 0;
	if (k) {
		let e = Math.max(c * .9, O * .6, x * .5, S * .5, C * .7);
		b.head[1] += k * (1 - e), b.head[2] += k * .35 * Math.max(S, x, O);
	}
	let A = n.tail?.pose;
	A && A.forEach((e, t) => b.tail[t] = E(e, b.tail[t], .3 * f + .5 * c));
	let { hips: j, bend: M, head: N, paws: P, tail: F, ears: I } = b, L = {
		open: [1, 1],
		arch: 1,
		gaze: [w(l[0] * 1.9, -1, 1), w(l[1] * 2.4, -1, 1)],
		pupil: 1,
		mouth: 0,
		round: 0,
		smile: 1,
		cross: 0,
		brow: 0,
		dizzy: Number(t.dizzy),
		tears: 0
	}, [R, z] = [A ? .05 : .12, 2.1], B = Math.sin(r * (c > .5 ? 1.7 : 2.6));
	if (N[1] += .008 * B * (1 - f), M[3] += .006 * B, N[4] += l[0] * 1.15, N[3] += l[1] * .95, N[5] -= l[0] * .1, N[0] += l[0] * .1, M[1] += l[0] * .3 * (1 - f), f > .001) {
		let t = e.phase, n = (.17 + .2 * u) * f, r = (.1 + .07 * u) * f;
		P.forEach((e, i) => {
			let a = t + (i === 0 || i === 3 ? 0 : Math.PI) * (1 - u) + u * (i < 2 ? i ? .5 : 0 : Math.PI + (i === 3 ? .5 : 0));
			e[2] += Math.sin(a) * n;
			let o = Math.max(0, Math.cos(a));
			e[1] += o * r, e[3] += (o * .7 - Math.max(0, -Math.sin(a)) * .25) * f * (i < 2 ? 1 : 1.2);
		});
		let i = Math.sin(t * (2 - u) + .6);
		j[1] += (.018 * i + u * .05 * Math.sin(t)) * f, j[3] += u * .16 * Math.sin(t) * f, N[1] += (.02 * Math.sin(t * (2 - u)) - .05 * u) * f, N[2] += .06 * u * f, N[5] += .045 * Math.sin(t) * (1 - u) * f, j[5] += .05 * Math.sin(t) * (1 - u) * f;
		for (let e of I) e[0] -= (.1 + .35 * u + .08 * Math.abs(i)) * f;
		F[1] -= .35 * u * f, z += 4 * f, L.mouth = Math.max(L.mouth, .75 * T(.3, .9, f));
	}
	let te = (e) => e1((r + e) % 5.3 / .22) + e1(((r + e) % 5.3 - .3) / .2) * .7;
	I[0][1] += te(0) * .28, I[1][1] += te(2.9) * .28;
	let ne = e1((r + 1.3) % 4.1 / .17) + e1(((r + 1.3) % 12.3 - .24) / .17), V = Math.min(1, ne) * (1 - c);
	if (c > .001 && (L.arch = E(1, -1, T(.2, .6, c)), V = Math.max(V, T(.1, .7, c)), N[1] += .014 * B * c, j[1] += .012 * B * c, R *= 1 - .85 * c, L.gaze = [0, 0]), x > .001) {
		j[0] += Math.sin(r * 21) * .055 * x, j[5] += Math.sin(r * 21) * .1 * x;
		for (let e of I) e[0] += .12 * x;
		L.pupil += .22 * x, L.mouth = Math.max(L.mouth, .5 * x), z += 9 * x;
	}
	if (S && (L.mouth = Math.max(L.mouth, S), L.pupil += .15 * S), i > .001) {
		let e = Math.sin(r * 3.4);
		N[5] += (.22 * e + .08) * i, N[4] += .2 * Math.cos(r * 3.4) * i, N[0] += .07 * e * i, N[3] -= .12 * i, d.tall += Math.sin(r * 26) * .004 * i;
		for (let e of I) e[1] += .22 * i, e[0] -= .1 * i;
		for (let e of [0, 1]) P[e][1] += .11 * Math.max(0, Math.sin(r * 5 + e * Math.PI)) * i, P[e][2] += .08 * i;
		V = Math.max(V, i), L.mouth = Math.max(L.mouth, .35 * i), F[1] += .3 * i;
	}
	if (a > .001) {
		let e = Math.sin(r * 5.2);
		d.tall += .018 * e * a, d.lean += .05 * Math.sin(r * 2.6) * a, N[5] += .2 * a, N[3] += .08 * a;
		for (let t of [0, 1]) {
			let n = t ? 1 : -1, r = $(n * (.2 + .02 * e), .72, .62, -.7, -n * .5, n * .9);
			P[t] = l_(P[t], r, a);
		}
		V = Math.max(V, a), L.mouth = Math.max(L.mouth, .3 * a), z += 3 * a;
	}
	let H = (e, t, n, r, i, a = 0, o = 0, s = 0) => {
		P[e] = l_(P[e], $(n, r, i, a, o, s), w(t));
	}, re = (e, n, r) => {
		let i = n ? 1 : -1, a = T(0, .3, e) * (1 - T(.3, .45, e)), o = T(.3, .45, e) * (1 - T(.62, 1, e)), s = t.at ?? [i * .12, 0];
		H(n, a, i * .8, 1.05, .5, -1.5, 0, i * .25), H(n, o, w(s[0], -.7, .7), w(.62 + s[1] * .6, .2, 1.2), .86, -.5, 0, 0), M[1] += i * (.2 * a - .3 * o) * r, M[0] += (.22 * o - .08 * a) * r, N[4] -= i * .12 * o, N[5] += i * (.1 * a - .14 * o), N[2] += .1 * o * r, N[1] -= .05 * o * r;
	};
	if (s === "swat") {
		re(o, m, 1), L.pupil += .2 * p, L.mouth = Math.max(L.mouth, .8 * d_(o, .3, .7));
		for (let e of I) e[0] += .1 * p;
	}
	if (s === "fury") {
		re(o * 5 % 1, (Math.floor(o * 5) + m) % 2 ? 1 : 0, .8), L.cross = p, L.mouth = Math.max(L.mouth, p), L.smile = E(1, -.6, p), L.pupil -= .25 * p;
		for (let e of I) e[0] -= .5 * p, e[1] += .3 * p;
		F[3] += .3 * p, z += 10 * p, R += .12 * p;
	}
	if (s === "wave") {
		let e = Math.sin(o * t1 * 4) * p;
		H(m, p, h * (.88 + .07 * e), 1, .4, -1.45, 0, h * (-.12 - .42 * e)), N[5] += .14 * h * p, N[0] -= .1 * h * p, M[2] += .08 * h * p, V = Math.max(V, .95 * d_(o, .25, .6)), L.mouth = Math.max(L.mouth, p);
	}
	if (s === "groom") {
		let e = Math.sin(o * t1 * 5), t = T(.52, .62, o) * (1 - T(.84, .95, o));
		H(m, p, E(h * .13, h * .5, t), E(.8 + .03 * e, 1.06 + .1 * e, t), E(.8, .78, t), E(-.9, -.1, t), E(0, -h * .4, t), E(-h * .5, +h, t)), N[3] += (.16 + .1 * t + .05 * e * (1 - t)) * p, N[5] += h * (.26 * t - .06) * p, N[4] += h * .12 * p, I[m][1] += (.3 + .2 * e) * t, I[m][0] -= .4 * t, V = Math.max(V, .96 * p), L.mouth = Math.max(L.mouth, .55 * (.5 + .5 * e) * (p - t));
	}
	if (s === "scratch") {
		let e = Math.sin(o * t1 * 11), t = 2 + m;
		P[t] = l_(P[t], $(h * (.74 + .03 * e), .84 + .07 * e, .34, -.5, -h * .3, h * .5), p), N[5] -= h * (.34 + .04 * e) * p, N[0] += h * .1 * p, N[1] -= .1 * p, j[5] += h * .16 * p, I[m][1] += .25 * e * p, V = Math.max(V, p), L.mouth = Math.max(L.mouth, .3 * p);
	}
	if (s === "yawn") {
		N[3] -= .32 * D, N[1] += .05 * D, L.mouth = Math.max(L.mouth, 1.15 * D), L.round = D, L.arch = -1, V = Math.max(V, D);
		for (let e of I) e[1] += .28 * D, e[0] -= .3 * D;
		for (let e of [0, 1]) P[e][2] += .24 * D, P[e][0] *= 1 + .3 * D;
		M[0] += .12 * D;
	}
	if (O) {
		j[1] += .06 * O, N[1] += .12 * O, N[3] -= .16 * O, d.turn += h * .75 * O, N[4] -= h * .35 * O;
		for (let e of [0, 1]) P[e][2] += .16 * O, P[e][0] *= .8;
		d.tall += .004 * Math.sin(r * 30) * O, V = Math.max(V, O), L.mouth = Math.max(L.mouth, .4 * d_(o, .5, .6));
		for (let e of I) e[0] -= .3 * O;
	}
	if (s === "wink") {
		let e = T(.16, .28, o) * (1 - T(.76, .9, o));
		L.open[m] = 1 - e, N[5] += h * .2 * e, L.mouth = Math.max(L.mouth, .4 * e), V = 0;
	}
	if (s === "surprise") {
		let e = e1(o / .3);
		d.lift += .3 * e, d.tall += .05 * e, N[1] += .05 * p, N[2] -= .07 * p, N[3] -= .06 * p, L.pupil -= .22 * p, L.brow = 1.3 * p, L.mouth = Math.max(L.mouth, .85 * p), L.round = p;
		for (let e of I) e[0] += .12 * p, e[1] -= .08 * p;
		for (let t of [0, 1]) H(t, e, (t ? 1 : -1) * .42, .7, .55, -1.1, 0, (t ? 1 : -1) * -.2);
		F[3] += .5 * p, V = Math.min(V, 1 - p);
	}
	if (s === "sad") {
		N[1] -= .05 * p, N[3] += .17 * p, N[5] += .05 * Math.sin(r * 1.6) * p, L.cross = -.85 * p, L.brow = .5 * p, L.smile = E(1, -1, p), L.pupil += .12 * p, L.tears = T(.15, .4, o) * (1 - T(.85, 1, o));
		for (let e of I) e[1] += .42 * p, e[0] -= .25 * p;
		R *= 1 - .85 * p, F[3] -= 1.1 * p;
	}
	if (s === "tilt") {
		let e = (T(.1, .25, o) - 2 * T(.45, .6, o) + T(.82, .96, o)) * h;
		N[5] += .42 * e, N[0] -= .09 * e, N[3] -= .05 * p;
		for (let e of I) e[0] += .12 * p;
		L.pupil += .14 * p, L.brow += .7 * p, L.smile = E(1, .5, p);
	}
	if (s === "dance") {
		let e = Math.sin(o * t1 * 4);
		d.lean += .09 * e * p, d.turn += .26 * Math.sin(o * t1 * 2) * p, d.lift += .07 * Math.abs(e) * p, N[5] -= .2 * e * p;
		for (let t of [0, 1]) H(t, p, (t ? 1 : -1) * .82, 1 + (t ? .2 : -.2) * e, .36, -1.2, 0, (t ? 1 : -1) * -.2 + .3 * e);
		for (let t of [2, 3]) P[t][1] += Math.max(0, (t % 2 ? 1 : -1) * e) * .09 * p;
		V = Math.max(V, .95 * p), L.mouth = Math.max(L.mouth, p), z += 4 * p;
	}
	if (s === "kiss") {
		let [e, t] = [d_(o, .2, .42), T(.4, .55, o) * (1 - T(.85, 1, o))];
		H(m, e, h * .12, .88, .82, -1.2, 0, -h * .45), H(m, t, h * .44, .86, .95, -1.35, 0, h * .1), N[5] += h * .12 * t, N[3] -= .1 * t, L.open[+!m] = 1 - Math.max(e * 0, t), V = Math.max(V, e), L.round = e, L.mouth = Math.max(L.mouth, .22 * e, .6 * t);
	}
	if (s === "twirl") {
		d.turn += t1 * T(.12, .86, o), d.lift += .34 * e1((o - .1) / .75);
		for (let e of [0, 1]) H(e, p, (e ? 1 : -1) * .84, 1, .3, -1.2, 0, (e ? -1 : 1) * .3);
		L.mouth = Math.max(L.mouth, p), V = Math.max(V, .9 * p);
	}
	if (C && (P.forEach((e, t) => (e[1] += .05 * Math.sin(r * 6 + t * 1.8) * C, e[2] += .06 * Math.cos(r * 6 + t * 1.8) * C)), d.lean += .08 * Math.sin(r * 3.2) * C, N[5] += .16 * Math.sin(r * 3.2) * C, V = Math.max(V, C), L.mouth = Math.max(L.mouth, C)), t.dizzy && (N[5] += .16 * Math.sin(r * 7), N[4] += .12 * Math.cos(r * 7), L.mouth = Math.max(L.mouth, .45), L.round = .6, L.smile = -.4), n.face.sleepy && !t.dizzy) {
		let e = Math.max(f, s && s !== "yawn" ? p : 0, x);
		(V = Math.max(V, 1 - .62 * e)) > .9 && !i && !a && (L.arch = -1), e || (L.gaze = [0, 0]);
	}
	return g && C && (d.lean += .5 * Math.sin(o * Math.PI * 4) * C), V = w(Math.max(V, t.dizzy ? 0 : t.shut)), n.face.grin && L.smile > .9 && !c && (L.mouth = Math.max(L.mouth, n.face.grin)), L.open = [L.open[0] * (1 - V), L.open[1] * (1 - V)], F[0] += R * 1.4 * Math.sin(r * z * 1.3) * (1 - .6 * c), F[2] += R * 3 * Math.sin(r * z * 1.3 - 1.1), F[3] += R * .9 * Math.sin(r * z * .9 - .6), {
		stance: b,
		face: L,
		whole: d
	};
}
var r1 = [
	.2,
	-.05,
	.02
], i1 = [
	.185,
	.17,
	.13
];
function a1(e, t, n, r = 0, i = 0) {
	if (e.bird) return sg(e, t);
	if (e.critter) return lm(e, t);
	let a = Array.from({ length: 27 }), o = Z(e.hips);
	a[q.hips] = o, a[q.chest] = op(o, Z([
		0,
		e.bend[3],
		0,
		e.bend[0],
		e.bend[1],
		e.bend[2]
	])), a[q.head] = Z(e.head);
	for (let [t, r] of [q.earL, q.earR].entries()) a[r] = op(a[q.head], Z([
		...n[r],
		-e.ears[t][0],
		0,
		(t ? 1 : -1) * -e.ears[t][1]
	]));
	let s = w(o[4]), c = E(1, t.fat ?? 1, .8);
	for (let t of [0, 1]) {
		let n = t ? 1 : -1, r = Z(e.paws[t]), i = Q(a[q.chest], i1[0] * n * c, i1[1], i1[2] * s), l = [
			r[9],
			r[10],
			r[11]
		], u = t ? q.armR : q.armL, d = dp(i, l, J.arm, J.fore, [
			n * .5,
			-.4,
			e.knee[0]
		]), f = [
			0,
			Math.abs(l[1] - i[1]) < .2 ? .6 : .1,
			1
		];
		a[u] = up(i, d, f, J.arm), a[u + 1] = up(d, l, f, J.fore), a[u + 2] = r;
		let p = Z(e.paws[2 + t]), m = Q(o, r1[0] * n * c, r1[1], r1[2]), h = [
			p[9],
			p[10],
			p[11]
		], g = t ? q.thighR : q.thighL, _ = dp(m, h, J.thigh, J.shin, [
			n * .25,
			.35,
			e.knee[1]
		]), v = [
			n * .12,
			.25,
			1
		];
		a[g] = up(m, _, v, J.thigh), a[g + 1] = up(_, h, v, J.shin), a[g + 2] = p;
	}
	let l = t.tail?.long ?? .05, u = Q(o, 0, -.2, -.24 * c), d = [
		1,
		0,
		0
	];
	for (let t = 0; t < 6; t++) {
		let n = t / 5, [r, i] = [e.tail[0] + e.tail[2] * n, e.tail[1] + e.tail[3] * n], o = [
			Math.sin(r) * Math.cos(i),
			Math.sin(i),
			-Math.cos(r) * Math.cos(i)
		], s = sp(cp(d, o));
		d = cp(o, s), a[q.tail + t] = ap(d, o, s, u), u = [
			u[0] + o[0] * l,
			u[1] + o[1] * l,
			u[2] + o[2] * l
		];
	}
	if (a[q.neck] = up(Q(a[q.head], 0, -.28, -.06), Q(a[q.chest], 0, .16, .02), [
		0,
		.2,
		1
	], J.neck), t.more?.some((e) => e.bone === "wing")) {
		let e = .12 * Math.sin(r * 2.2) + i * .6 * Math.sin(r * 17);
		for (let t of [0, 1]) a[q.more + t] = op(a[q.chest], Z([
			(t ? .13 : -.13) * c,
			.16,
			-.2 * c,
			0,
			(t ? 1 : -1) * (.35 - e),
			(t ? 1 : -1) * .15
		]));
		a[q.more + 2] = a[q.chest];
	} else {
		let t = op(a[q.head], Z([
			0,
			-.17,
			.5,
			-.32 - e.head[3] * .6 - i * .5,
			0,
			0
		]));
		for (let n = 0; n < 3; n++) a[q.more + n] = t, t = op(t, Z([
			0,
			-J.more,
			0,
			.16 - i * .75 + .07 * Math.sin(r * 1.9 - n),
			0,
			.09 * Math.sin(r * 1.4 - n * .8) - e.head[4] * .12
		]));
	}
	return a;
}
// src/lib/solid/pack.ts
var o1 = [
	"shape",
	"patch",
	"line",
	"dot",
	"glint",
	"blush"
], s1 = (e) => String(Math.round(e * 100) / 100), c1 = (e, t) => {
	let n = e.indexOf(t);
	return n < 0 ? e.push(t) - 1 : n;
};
function l1({ size: e, tall: t, body: n, side: r, limbs: i, pet: a, marks: o }) {
	let s = [], c = [];
	return {
		size: e,
		...t ? { tall: t } : {},
		...n ? { body: n } : {},
		...r ? { side: r } : {},
		...i ? { limbs: i } : {},
		...a ? { pet: a } : {},
		parts: s,
		fills: c,
		marks: o.map((e) => [
			o1.indexOf(e.kind),
			e.parts.map((e) => c1(s, e)),
			c1(c, e.fill),
			Number(s1(e.w)),
			+!!e.closed,
			e.pts.map(([e, t, n]) => `${s1(e)},${s1(t)}${n ? "!" : ""}`).join(" ")
		])
	};
}
// src/lib/skill/make.ts
var u1 = [
	"head",
	"torso",
	"arm",
	"leg"
], d1 = {
	scarf: () => ({
		bone: "chest",
		step: .02,
		blobs: [[
			"o",
			0,
			.41,
			.01,
			.27,
			.062,
			.085,
			.03,
			4,
			0
		], [
			"s",
			.13,
			.4,
			.27,
			.17,
			.16,
			.37,
			.07,
			.085,
			.04,
			4,
			0
		]]
	}),
	"party-hat": (e) => ({
		bone: "head",
		step: .016,
		blobs: [
			[
				"s",
				0,
				e + .02,
				0,
				0,
				e + .4,
				-.03,
				.17,
				.02,
				.02,
				4,
				0
			],
			[
				"e",
				0,
				e + .43,
				-.03,
				.065,
				.065,
				.065,
				.02,
				2,
				.05
			],
			[
				"o",
				0,
				e + .01,
				0,
				.17,
				.03,
				.03,
				.02,
				2,
				.02
			]
		]
	}),
	crown: (e) => ({
		bone: "head",
		step: .014,
		blobs: [[
			"o",
			0,
			e + .03,
			0,
			.19,
			.028,
			.06,
			.02,
			4,
			0
		], ...Array.from({ length: 6 }, (t, n) => {
			let [r, i] = [Math.sin(n * Math.PI / 3) * .19, Math.cos(n * Math.PI / 3) * .19];
			return [
				"s",
				r,
				e + .06,
				i,
				r * 1.12,
				e + .2,
				i * 1.12,
				.045,
				.02,
				.02,
				4,
				0
			];
		})]
	}),
	bow: (e) => ({
		bone: "head",
		step: .013,
		blobs: [
			[
				"e",
				.33,
				e - .06,
				.24,
				.05,
				.055,
				.055,
				.015,
				4,
				0
			],
			[
				"e",
				.45,
				e - .1,
				.23,
				.095,
				.1,
				.045,
				.02,
				4,
				0
			],
			[
				"e",
				.21,
				e - .01,
				.25,
				.095,
				.1,
				.045,
				.02,
				4,
				0
			]
		]
	})
}, e0 = Object.keys(d1), t0 = [
	"coat",
	"stripe",
	"light",
	"bare",
	"extra",
	"nose",
	"line",
	"iris"
], n0 = /* @__PURE__ */ "name.base.by.about.coat.tall.wide.fur.skull.head.ears.torso.fat.limbs.feet.hoof.tail.more.paint.face.rest.neck.bird.critter.turn.add.wear".split("."), r0 = {
	e: [
		6,
		7,
		"x y z  rx ry rz  [k tint fur]"
	],
	s: [
		8,
		9,
		"x y z  x y z  r r  [k tint fur]"
	],
	o: [
		6,
		7,
		"x y z  R r  high  [k tint fur]"
	],
	q: [
		11,
		10,
		"x y z  rx ry rz  count long thick k tint  [fur droop front under]"
	],
	w: [
		10,
		9,
		"x y z  rx ry rz  count thick k tint  [fur front under]"
	]
}, i0 = {
	b: [6, "x y z  rx ry rz  [soft]"],
	y: [3, "from to soft  [ragged]"],
	m: [5, "half-width middle half-height gap top"],
	t: [5, "z y  turn width radius"],
	...Object.fromEntries([..."fhscr"].map((e) => [e, [6, "u v  u v  width width  [soft]"]]))
}, a0 = (e) => Number.isInteger(e) && e >= 0 && e <= 5, o0 = (e, t) => Array.isArray(e) && e.length === t && e.every(Number.isFinite), s0 = (e) => {
	let t = e.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
	return /^\d/.test(t) ? `creature-${t}` : t;
};
function c0(e) {
	let t = [], n = (e, n) => void t.push(`${e}: ${n}`), r = (e, t, r) => {
		for (let i of Object.keys(t)) r.includes(i) || n(e ? `${e}.${i}` : i, `there is no such field. It takes ${r.join(", ")}`);
	}, i = (e, t) => {
		if (t != null) {
			if (!Array.isArray(t)) return n(e, "should be a list of shapes");
			t.forEach((t, r) => {
				let i = `${e}[${r}]`;
				if (!Array.isArray(t) || typeof t[0] != "string") return n(i, "should look like [\"e\", 0, 0, 0, 0.2, 0.2, 0.2]");
				let a = t[0].length === 1 ? r0[t[0].toLowerCase()] : void 0;
				if (!a) return n(i, `no shape is called "${t[0]}". Use e, s, o, q or w, in capitals for both sides`);
				let o = t.slice(1);
				if (!o.every(Number.isFinite)) return n(i, "everything after the letter should be a number");
				if (o.length < a[0]) return n(i, `"${t[0]}" needs ${a[2]}, but has only ${o.length} numbers`);
				o[a[1]] !== void 0 && !a0(o[a[1]]) && n(i, `number ${a[1] + 1} is its tint, a whole number from 0 to 5, not ${o[a[1]]}`), /e/i.test(t[0]) && o.slice(3, 6).some((e) => e <= 0) && n(i, "its three radii have to be above zero"), /s/i.test(t[0]) && (o[6] <= 0 || o[7] <= 0) && n(i, "both ends need some thickness");
			});
		}
	}, a = (e, t) => {
		if (t != null) {
			if (!Array.isArray(t)) return n(e, "should be a list of colours");
			t.forEach((t, i) => {
				let a = `${e}[${i}]`;
				if (t && typeof t == "object" && "spots" in t) {
					let e = t;
					r(a, e, [
						"spots",
						"tint",
						"at",
						"size",
						"r",
						"where"
					]), (!Number.isInteger(e.spots) || e.spots < 1 || e.spots > 120) && n(a, "spots is how many, from 1 to 120"), a0(e.tint) && o0(e.at, 3) && o0(e.size, 3) && Number.isFinite(e.r) || n(a, "needs a tint, at [x, y, z], size [rx, ry, rz] and r"), e.where && ![
						"all",
						"back",
						"top"
					].includes(e.where) && n(a, "where is all, back or top");
					return;
				}
				if (!Array.isArray(t) || !a0(t[0]) || typeof t[1] != "string") return n(a, "should look like [2, \"b\", 0, 0, 0.3, 0.2, 0.2, 0.2]: a tint from 0 to 5, a letter, then numbers");
				let o = t[1].length === 1 ? i0[t[1].toLowerCase()] : void 0;
				if (!o) return n(a, `no way to paint is called "${t[1]}". Use b, y, m, t, f, h, s, c or r`);
				let s = t.slice(2);
				s.every(Number.isFinite) ? s.length < o[0] && n(a, `"${t[1]}" needs ${o[1]}, but has only ${s.length} numbers`) : n(a, "everything after the letter should be a number");
			});
		}
	}, o = (e, t) => {
		if (t != null) {
			if (!Array.isArray(t)) return n(e, "should be a list of pieces");
			t.forEach((t, o) => {
				let s = `${e}[${o}]`;
				if (!t || typeof t != "object") return n(s, "should look like { \"bone\": \"head\", \"blobs\": [...] }");
				r(s, t, [
					"bone",
					"blobs",
					"paint",
					"step",
					"fur"
				]), [
					"head",
					"chest",
					"neck",
					"trunk",
					"wing"
				].includes(t.bone) || n(s, "bone is head, chest, neck, trunk or wing"), Array.isArray(t.blobs) && t.blobs.length || n(s, "has no blobs"), i(`${s}.blobs`, t.blobs), a(`${s}.paint`, t.paint), t.step !== void 0 && !(t.step >= .01) && n(s, "a step below 0.01 takes too long to build");
			});
		}
	}, s = (e, t) => {
		if (t != null) {
			r(e, t, u1);
			for (let n of u1) a(`${e}.${n}`, t[n]);
		}
	};
	if (typeof e.name != "string" || !s0(e.name) ? n("name", "needs a name with at least one letter from a to z") : /["<>{}&\\`]/.test(e.name) && n("name", "cannot have quotes, brackets or & in it"), typeof e.base != "string" || !Object.hasOwn(df, e.base)) {
		let t = function(e, t) {
			let n = e.toLowerCase().split(/[^a-z]+/).filter(Boolean);
			return t.filter((e) => n.some((t) => t.length > 2 && (e.includes(t) || t.includes(e)))).slice(0, 4);
		}(String(e.base ?? e.name ?? ""), Object.keys(df));
		n("base", `should be a creature from the library, the one with the most similar body${t.length ? `. Did you mean ${t.join(" or ")}?` : ". See `list`"}`);
	}
	if (e.by !== void 0 && !/^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(String(e.by)) && n("by", "is a name on GitHub, without the @"), e.about !== void 0 && (typeof e.about != "string" || !e.about.trim() || e.about.length > 100 || /[<>{}\\`\n]/.test(e.about)) && n("about", "is one plain sentence of at most 100 letters"), r("", e, n0), e.coat) {
		r("coat", e.coat, t0);
		for (let [t, r] of Object.entries(e.coat)) /^#[0-9a-f]{6}$/i.test(String(r)) || n(`coat.${t}`, `should be a colour with six digits such as #ff9a45, not ${JSON.stringify(r)}`);
	}
	for (let t of [
		"skull",
		"head",
		"torso"
	]) i(t, e[t]);
	if (o("more", e.more), s("paint", e.paint), e.add && (r("add", e.add, [
		"head",
		"torso",
		"more",
		"paint"
	]), i("add.head", e.add.head), i("add.torso", e.add.torso), o("add.more", e.add.more), s("add.paint", e.add.paint)), e.wear !== void 0 && !Array.isArray(e.wear)) n("wear", `should be a list. There is ${e0.join(", ")}`);
	else for (let t of e.wear ?? []) Object.hasOwn(d1, t) || n("wear", `there is no ${t}. There is ${e0.join(", ")}. Anything else can be made in add.more`);
	e.fur !== void 0 && !o0(e.fur, 3) ? n("fur", "is three lengths: head, body and tail") : Array.isArray(e.fur) && e.fur.some((e) => e < 0 || e > .12) && n("fur", "is between 0 and 0.12"), e.limbs !== void 0 && !o0(e.limbs, 2) && n("limbs", "is two numbers: how thick the arms and the legs are");
	for (let t of [
		"tall",
		"wide",
		"fat",
		"neck",
		"turn"
	]) e[t] !== void 0 && e[t] !== null && !Number.isFinite(e[t]) && n(t, "should be a number");
	if (e.feet && ![
		"paw",
		"hoof",
		"foot"
	].includes(e.feet) && n("feet", "is paw, hoof or foot"), e.rest && ![
		"SIT",
		"PLOP",
		"STAND",
		"LOAF",
		"SLUG"
	].includes(e.rest) && n("rest", "is SIT, PLOP, STAND, LOAF or SLUG"), e.ears) {
		r("ears", e.ears, [
			"form",
			"at",
			"size",
			"roll",
			"yaw",
			"nod",
			"back",
			"inner",
			"tip",
			"full",
			"fluff",
			"fur"
		]), e.ears.form !== void 0 && ![
			0,
			1,
			2
		].includes(e.ears.form) && n("ears.form", "is 0 pointed, 1 round or 2 leaf");
		for (let t of ["at", "size"]) e.ears[t] !== void 0 && !o0(e.ears[t], 3) && n(`ears.${t}`, "is three numbers");
	}
	if (e.tail && (r("tail", e.tail, [
		"long",
		"thick",
		"tint",
		"paint",
		"pose"
	]), e.tail.thick !== void 0 && !o0(e.tail.thick, 3) && n("tail.thick", "is three numbers: at its root, in the middle and at its tip"), e.tail.pose !== void 0 && !o0(e.tail.pose, 4) && n("tail.pose", "is four numbers"), a("tail.paint", e.tail.paint)), e.face) {
		r("face", e.face, [
			"eye",
			"mouth",
			"nose",
			"nostrils",
			"brow",
			"blush",
			"whiskers",
			"grin",
			"fangs",
			"ring",
			"sleepy"
		]);
		for (let [t, r] of [
			["eye", 4],
			["mouth", 3],
			["nose", 3],
			["nostrils", 4],
			["brow", 3],
			["blush", 3]
		]) {
			let i = e.face[t];
			i !== void 0 && (i !== null || t !== "nose" && t !== "nostrils") && !o0(i, r) && n(`face.${t}`, `is ${r} numbers`);
		}
	}
	return t;
}
var l0 = {
	all: () => !0,
	back: (e) => e[2] < .1,
	top: (e) => e[1] > 0
}, u0 = (e) => e.flatMap((e) => "spots" in e ? tl(e.tint, e.spots, e.at, e.size, e.r, l0[e.where ?? "all"]) : [e]), d0 = (e, t) => t === null ? void 0 : t === void 0 ? e : Object.fromEntries(Object.entries({
	...e,
	...t
}).filter(([, e]) => e != null));
function ev(e) {
	let t = sn(e);
	for (let e = 1.2; e > 0; e -= .01) if (t(0, e, 0) < 0) return e;
	return .5;
}
function tv(e) {
	let t = structuredClone(df[e.base]), { name: n, base: r, by: i, about: a, add: o, wear: s, ...c } = e, l = d0(t, {
		...c,
		coat: d0(t.coat, c.coat),
		face: d0(t.face, c.face),
		ears: d0(t.ears, c.ears),
		tail: d0(t.tail, c.tail),
		bird: d0(t.bird, c.bird),
		critter: d0(t.critter, c.critter),
		paint: d0(t.paint, c.paint)
	});
	l.head ??= [];
	let u = { ...l.paint };
	for (let e of u1) {
		let t = [...u[e] ?? [], ...o?.paint?.[e] ?? []];
		(t.length || u[e]) && (u[e] = u0(t));
	}
	(l.paint || Object.keys(u).length) && (l.paint = u), l.tail?.paint && (l.tail.paint = u0(l.tail.paint)), o?.head && (l.head = [...l.head, ...o.head]), o?.torso && (l.torso = [...l.torso ?? cn(l.fat), ...o.torso]);
	let d = [
		...l.more ?? [],
		...o?.more ?? [],
		...(s ?? []).map((e) => d1[e](ev(l)))
	].map((e) => e.paint ? {
		...e,
		paint: u0(e.paint)
	} : e);
	return d.length && (l.more = d), JSON.parse(JSON.stringify(l));
}
function nv(e, t = []) {
	let n = [...t, ...e].map((e) => re(e)).map((n, r) => /[qw]/i.test([...t, ...e][r][0]) ? null : n[0]), r = (e, t) => {
		let [r, i] = [n[e], n[t]], a = [
			0,
			1,
			2
		].map((e) => Math.max(r.low[e], i.low[e]) - .03), o = [
			0,
			1,
			2
		].map((e) => Math.min(r.high[e], i.high[e]) + .03);
		if (a.some((e, t) => e > o[t])) return !1;
		for (let e = 0; e <= 12; e++) for (let t = 0; t <= 12; t++) for (let n = 0; n <= 12; n++) {
			let [s, c, l] = [
				e,
				t,
				n
			].map((e, t) => a[t] + (o[t] - a[t]) * e / 12);
			if (Math.max(r.at(s, c, l), i.at(s, c, l)) < .012) return !0;
		}
		return !1;
	}, i = /* @__PURE__ */ new Set(), a = [n.findIndex(Boolean)];
	for (; a.length;) {
		let e = a.pop();
		e < 0 || i.has(e) || (i.add(e), n.forEach((t, n) => {
			t && !i.has(n) && r(e, n) && a.push(n);
		}));
	}
	return n.flatMap((e, n) => e && !i.has(n) && n >= t.length ? [n - t.length] : []);
}
function rv(e) {
	let t = un(e, .6), n;
	for (; !n;) n = t.next().value;
	let [r, i] = [new Float32Array(n.corners), new Uint8Array(n.corners)], a = st(e), o = a1(n1(Object.assign(new ip(), { clock: 2.2 }), {
		dizzy: !1,
		shut: 0
	}, e).stance, e, a), [s, c, l] = [
		0,
		0,
		0
	];
	for (let e = 0; e < n.count; e++) {
		let t = [
			0,
			1,
			2
		].map((t) => r[e * 32 / 4 + t]);
		l = Math.max(l, ...t.map(Math.abs));
		let [n, u] = [0, 0];
		for (let r = 0; r < 4; r++) {
			let [s, c] = [i[e * 32 + 24 + r], i[e * 32 + 28 + r] / 255];
			if (!c) continue;
			let l = Q(o[s], t[0] - a[s][0], t[1] - a[s][1], t[2] - a[s][2]);
			[n, u] = [n + l[0] * c, u + l[1] * c];
		}
		u > -9 && ([s, c] = [Math.max(s, u), Math.max(c, Math.abs(n) * 2)]);
	}
	return {
		tall: s,
		wide: c,
		far: l,
		corners: n.count
	};
}
function iv(e) {
	let t = {
		id: typeof e?.name == "string" ? s0(e.name) : "",
		kind: null,
		errors: [],
		warnings: [],
		facts: null
	};
	if (!e || typeof e != "object" || Array.isArray(e)) return {
		...t,
		errors: ["the file should hold one creature: { \"name\": \"...\", \"base\": \"...\" }"]
	};
	if (t.errors = c0(e), t.errors.length) return t;
	let n = df[e.base], r = tv(e);
	if (e.bird && !n.bird && t.errors.push(`bird: ${e.base} is not a bird, start from one that is`), e.critter && !n.critter && t.errors.push(`critter: ${e.base} is not a bug or a sea creature, start from one that is`), r.critter && (!Array.isArray(r.critter.limbs) || r.critter.limbs.some((e) => !Array.isArray(e?.blobs) || !(e.joints > 0) || !(e.long > 0))) && t.errors.push("critter.limbs: each limb needs blobs, joints and long. The whole list is replaced, so copy those you keep from `show`"), t.errors.length) return t;
	for (let e of nv(r.head, r.skull ?? rn)) t.errors.push(`head: ${JSON.stringify(r.head[e])} floats beside the head. Move it closer, or make it larger`);
	let i = r.torso ?? cn(r.fat);
	if (i.length) for (let e of nv(i)) t.errors.push(`torso: ${JSON.stringify(i[e])} floats beside the body`);
	let a = sn(r), [o, s, c, l] = r.face.eye, u = (e, t) => an(a, e, t) > -.1, d;
	u(o, s) ? [
		[o + c * .8, s],
		[o, s + l * .8],
		[o, s - l * .8]
	].every(([e, t]) => u(e, t)) || t.warnings.push("face.eye: part of the eyes runs over the edge of the head") : t.errors.push(`face.eye: there is no head at ${o}, ${s}, so the eyes would not show`), o < c * .85 && t.warnings.push(`face.eye: the eyes overlap in the middle. x should be at least ${(c * .95).toFixed(2)}`), u(0, r.face.mouth[0]) || t.errors.push(`face.mouth: there is no head at a height of ${r.face.mouth[0]}`);
	try {
		d = rv(r);
	} catch (n) {
		return t.errors.push(`it could not be built: ${n.message}. Compare it with \`show ${e.base}\``), t;
	}
	(!Number.isFinite(d.tall + d.wide) || d.far > 2.5) && t.errors.push(`a shape reaches ${d.far.toFixed(1)} from the middle of its part. Everything should stay within 2.5, and most within 1`), d.corners > 45e3 ? t.errors.push(`it has ${d.corners} corners, too many for a page. Use fewer quills, lumps or pieces`) : d.corners > 3e4 && !r.bird && t.warnings.push(`it has ${d.corners} corners, others have about 12000. Fewer quills or a larger step would build faster`);
	let f = rv(n), p = (e) => Math.round(e * 100) / 100;
	if (e.tall === void 0 && (r.tall = p(n.tall + d.tall - f.tall)), e.wide === void 0) {
		let e = (n.wide ?? Math.max(1.9, f.wide)) + d.wide - f.wide;
		e > 1.95 && (n.wide || d.wide > f.wide + .02) && (r.wide = p(e));
	}
	return d.tall > r.tall * 1.12 && t.warnings.push(`tall: it is ${d.tall.toFixed(2)} high, so with tall ${r.tall} its top is cut off. Leave tall out and it is measured`), JSON.stringify(r) === JSON.stringify({
		...structuredClone(n),
		tall: r.tall,
		...r.wide ? { wide: r.wide } : {}
	}) && t.warnings.push(`it is the same as ${e.base}. Give it a coat, a face or shapes of its own`), t.facts = {
		tall: p(d.tall),
		wide: p(d.wide),
		corners: d.corners
	}, t.errors.length || (t.kind = r), t;
}
var av = 200;
function ov({ coat: e, ears: t }) {
	let n = (e, t, n, r, i) => ({
		kind: "shape",
		parts: [],
		fill: i,
		w: 1,
		closed: !0,
		pts: Array.from({ length: 24 }, (i, a) => [e + Math.cos(a * Math.PI / 12) * n, t + Math.sin(a * Math.PI / 12) * r])
	});
	return [
		...t ? [n(62, 36, 17, 20, e.coat), n(138, 36, 17, 20, e.coat)] : [],
		n(100, 140, 42, 44, e.coat),
		n(100, 150, 24, 28, e.light),
		n(100, 74, 60, 48, e.coat),
		n(78, 78, 9, 11, e.line),
		n(122, 78, 9, 11, e.line),
		n(100, 94, 6, 4, e.nose)
	];
}
var sv = (e) => l1({
	size: av,
	marks: ov(e),
	pet: e
}), cv = (e) => !["swim", "hover"].includes(li(e) ?? ""), lv = () => Object.entries(df).map(([e, t]) => ({
	id: e,
	group: e in ee ? "birds" : e in ci ? "bugs" : e in us ? "sea" : "animals",
	about: t.critter ? t.critter.gait : t.bird ? t.bird.gait : (t.rest ?? "SIT").toLowerCase()
})), uv = (e) => Object.hasOwn(df, e) ? df[e] : void 0, dv = (e) => e.split("-").map((e) => e[0].toUpperCase() + e.slice(1)).join(""), ey = "Wobblekin, MIT licence. Follows the pointer; drag to turn it, click to set it off.";
function ty(e, { id: t, name: n, ratio: r, width: i, options: a, engine: o }) {
	let s = 1 / r, c = String(Math.round(s * 1e3) / 1e3), l = o.trim().replaceAll("<\/script", "<\\/script");
	return e === "html" ? `<!-- ${ey} -->
<canvas id="${t}" role="img" aria-label="${n}" style="display: block; width: 100%; max-width: ${i}; aspect-ratio: ${c}"></canvas>
<script>
(() => {
${l}
Wobblekin.show(document.getElementById('${t}'), ${a});
})();
<\/script>
` : e === "react" ? `// @ts-nocheck
// ${ey}
'use client';
import { useEffect, useRef } from 'react';

const engine = () => {
${o.trim()}
return Wobblekin;
};
let ready;
const options = ${a};

export default function ${dv(t)}(props) {
  const canvas = useRef(null);
  useEffect(() => {
    ready ??= engine();
    const it = ready.show(canvas.current, options);
    return () => it?.stop();
  }, []);
  return <canvas ref={canvas} role="img" aria-label="${n}" {...props} style={{ display: 'block', width: '100%', maxWidth: '${i}', aspectRatio: ${c}, ...props.style }} />;
}
` : `<!-- ${ey} -->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';

const engine = () => {
${l}
return Wobblekin;
};
const options = ${a};
const canvas = ref(null);
let it;
onMounted(() => { it = engine().show(canvas.value, options); });
onBeforeUnmount(() => it?.stop());
<\/script>

<template>
  <canvas ref="canvas" role="img" aria-label="${n}" style="display: block; width: 100%; max-width: ${i}; aspect-ratio: ${c}"></canvas>
</template>
`;
}
var ny = "Wobblekin, MIT licence. Runs after the pointer, taps where you click and dozes off when left alone.";
function ry(e, { id: t, options: n, engine: r }) {
	let i = r.trim().replaceAll("<\/script", "<\\/script");
	return e === "html" ? `<!-- ${ny} Put it at the end of the page. -->
<script>
(() => {
${i}
Wobblekin.chase(${n});
})();
<\/script>
` : e === "react" ? `// @ts-nocheck
// ${ny} Render it once, anywhere in the page.
'use client';
import { useEffect } from 'react';

const engine = () => {
${r.trim()}
return Wobblekin;
};
let ready;
const options = ${n};

export default function ${dv(t)}() {
  useEffect(() => {
    ready ??= engine();
    const it = ready.chase(options);
    return () => it.stop();
  }, []);
  return null;
}
` : `<!-- ${ny} Render it once, anywhere in the page. -->
<script setup>
import { onBeforeUnmount, onMounted } from 'vue';

const engine = () => {
${i}
return Wobblekin;
};
const options = ${n};
let it;
onMounted(() => { it = engine().chase(options); });
onBeforeUnmount(() => it?.stop());
<\/script>

<template></template>
`;
}
// src/lib/skill/share.ts
var iy = "https://github.com/wobblekin/wobblekin/new/main/community", ay = 6e3, oy = [
	"main",
	"said",
	"add-yours"
];
function sy(e) {
	let t = iv(e), { id: n } = t;
	if (!t.kind) return t;
	let r = [...t.warnings];
	e.by || r.push("by: who made it? Their name on GitHub"), (Object.hasOwn(df, n) || oy.includes(n)) && r.push(`name: there is a ${e.name} in the library already. Give yours a name of its own`);
	let i = JSON.stringify(e);
	return i.length > 2e4 && r.push(`it is ${Math.round(i.length / 1e3)} KB of JSON, and 20 is the most. Leave out what is the same as in the base`), i.includes("<") && r.push("there is a < in it"), {
		...t,
		kind: r.length ? null : t.kind,
		errors: r,
		warnings: []
	};
}
function cy(e, t) {
	let n = `${iy}?filename=${e}.json`;
	return {
		empty: n,
		full: [t, `${JSON.stringify(JSON.parse(t))}
`].map((e) => `${n}&value=${encodeURIComponent(e).replace(/%(2C|3A|5B|5D)/g, decodeURIComponent)}`).find((e) => e.length < ay) ?? null
	};
}
export { e0 as WEAR, sv as artOf, uv as bodyOf, sy as entry, cy as form, s0 as idOf, lv as library, iv as make, ty as moving, ry as roaming, cv as stands };
