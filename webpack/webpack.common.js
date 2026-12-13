
const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
    mode: "development",
    entry: "./src/index.js",
    output: {
        path: path.resolve(__dirname, "../build"),
        filename: "bundle.js",
        publicPath: "/",
        clean: true,
    },
    resolve: {
        extensions: [".js", ".jsx"],
    },

    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                type: "javascript/auto",
                use: "babel-loader",
            },
            {
                test: /\.(png|jpe?g|gif|svg|webp|pdf)$/i,
                type: "asset/resource",
                generator: {
                    filename: "assets/[name][ext]",
                },
            },
        ],
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: "./public/index.html",
        }),
    ],

    devServer: {
        open: true,
        port: 3000,
        hot: true,
        historyApiFallback: true,
    },
};
