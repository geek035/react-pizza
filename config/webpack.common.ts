import CssMinimizerPlugin from 'css-minimizer-webpack-plugin';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import path from 'path';
import webpack from 'webpack';

const commonWebpackConfig: webpack.Configuration = {
	entry: path.resolve(__dirname, '..', 'src', 'index.tsx'),
	resolve: {
		extensions: ['.tsx', 'ts', '.jsx', '.js'],
		alias: {
			'@components': path.resolve(__dirname, '../src/components/'),
			'@pages': path.resolve(__dirname, '../src/pages/'),
			'@utils': path.resolve(__dirname, '../src/utils/'),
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
				test: /\.s?css$/,
				use: ['css-loader'],
			},
			{
				test: /\.(png|svg|jpg|jpeg|gif)$/i,
				type: 'asset/resource',
			},
		],
	},
	plugins: [
		new HtmlWebpackPlugin({
			template: path.resolve(__dirname, '..', 'src', 'index.html'),
			minify: 'auto',
		}),
		new MiniCssExtractPlugin(),
	],
	optimization: {
		minimizer: [new CssMinimizerPlugin()],
	},
	output: {
		filename: '[name].[contenthash].js',
		path: path.resolve(__dirname, '..', 'public', 'build'),
		clean: true,
	},
};

export default commonWebpackConfig;
