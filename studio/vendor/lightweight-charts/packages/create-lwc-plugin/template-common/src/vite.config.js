// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'vite';

const input = {
	main: './src/example/index.html',
};

export default defineConfig({
	build: {
		rollupOptions: {
			input,
		},
	},
});
