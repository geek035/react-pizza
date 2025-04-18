import commonWebpackConfig from './webpack.common';
import TerserWebpackPlugin from 'terser-webpack-plugin';
import webpack from 'webpack';
import { merge } from 'webpack-merge';

const prodWebpackConfig: webpack.Configuration = merge(commonWebpackConfig, {
	mode: 'production',
	devtool: 'source-map',
	optimization: {
		moduleIds: 'deterministic',
		runtimeChunk: 'single',
		splitChunks: {
			cacheGroups: {
				vendor: {
					test: /[\\/]node_modules[\\/]/,
					name: 'vendors',
					chunks: 'all',
				},
			},
		},
		minimize: true,
		minimizer: [new TerserWebpackPlugin()],
	},
});

export default prodWebpackConfig;
