module.exports = {
	globDirectory: '.',
	globPatterns: [
		'**/*.{jpg,png,html,css,webp,js,avif}'
	],
	swDest: 'sw.js',
	ignoreURLParametersMatching: [
		/^utm_/,
		/^fbclid$/
	]
};