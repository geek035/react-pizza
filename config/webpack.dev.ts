import commonWebpackConfig from './webpack.common';
import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin';
import webpack from 'webpack';
import 'webpack-dev-server';
import merge from 'webpack-merge';

const devWebpackConfig: webpack.Configuration = merge(commonWebpackConfig, {
	mode: 'development',
	watch: true,
	devtool: 'inline-source-map',
	devServer: {
		hot: true,
		open: true,
		compress: true,
	},
	module: {
		rules: [
			{
				test: /\.s?css$/,
				use: ['style-loader', 'css-loader'],
			},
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
	plugins: [new ReactRefreshWebpackPlugin()],
});

export default devWebpackConfig;
