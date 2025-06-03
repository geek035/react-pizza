import Dotenv from 'dotenv-webpack';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import path from 'path';
import webpack from 'webpack';

const commonWebpackConfig: webpack.Configuration = {
	entry: path.resolve(__dirname, '..', 'src', 'index.tsx'),
	resolve: {
		extensions: ['.tsx', '.ts', '.jsx', '.js'],
		alias: {
			'@components': path.resolve(__dirname, '../src/components/'),
			'@pages': path.resolve(__dirname, '../src/pages/'),
			'@assets': path.resolve(__dirname, '../src/assets/'),
			'@api': path.resolve(__dirname, '../src/api/'),
			'@app': path.resolve(__dirname, '../src/app'),
			'@styles': path.resolve(__dirname, '../src/styles'),
		},
	},
	module: {
		rules: [
			{
				test: /\.tsx?$/,
				exclude: /node_modules/,
				use: 'babel-loader',
			},
			{
				test: /\.(png|jpg|jpeg|gif)$/i,
				type: 'asset/resource',
			},
			{
				test: /\.(woff|woff2|eot|ttf|otf)$/i,
				type: 'asset/resource',
			},
			{
				test: /\.svg$/,
				issuer: /\.[jt]sx?$/,
				use: ['@svgr/webpack'],
			},
		],
	},
	plugins: [
		new HtmlWebpackPlugin({
			template: path.resolve(__dirname, '..', 'src', 'index.html'),
			minify: 'auto',
		}),
		new Dotenv(),
	],
	output: {
		filename: '[name].[contenthash].js',
		path: path.resolve(__dirname, '..', 'public', 'build'),
		clean: true,
	},
};

export default commonWebpackConfig;
