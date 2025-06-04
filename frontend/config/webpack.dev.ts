import commonWebpackConfig from './webpack.common';
import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin';
import DotenvWebpackPlugin from 'dotenv-webpack';
import webpack from 'webpack';
import 'webpack-dev-server';
import merge from 'webpack-merge';

const API_URL = process.env.API_URL;

const devWebpackConfig: webpack.Configuration = merge(commonWebpackConfig, {
	mode: 'development',
	watch: true,
	devtool: 'eval',
	devServer: {
		hot: true,
		open: true,
		port: 8080,
		compress: true,
		historyApiFallback: true,
		proxy: [
			{
				context: ['/api'],
				target: 'http://backend:3000',
				pathRewrite: { '^/api': '' },
				changeOrigin: true,
			},
		],
	},
	module: {
		rules: [
			{
				test: /\.[jt]sx?$/,
				exclude: /node_modules/,
				use: [
					{
						loader: 'babel-loader',
						options: {
							plugins: ['react-refresh/babel'],
						},
					},
				],
			},
		],
	},
	plugins: [
		new ReactRefreshWebpackPlugin(),
		new DotenvWebpackPlugin({
			path: '.env.dev',
		}),
	],
});

export default devWebpackConfig;
