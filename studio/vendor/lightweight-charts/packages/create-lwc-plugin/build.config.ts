// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineBuildConfig } from 'unbuild';

export default defineBuildConfig({
	entries: ['src/index'],
	clean: true,
	rollup: {
		inlineDependencies: true,
		esbuild: {
			target: 'node18',
			minify: true,
		},
	},
});
