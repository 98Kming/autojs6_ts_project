const path = require("path");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");
const AdaptiveProjectPlugin = require("./plugin/adaptive");

module.exports = {
  entry: {
    main: path.resolve(__dirname, "./src/main.ts"),
    //main: path.resolve(__dirname, "./test/route.ts"),
  },

  output: {
    filename: "[name].js",
    path: path.resolve(__dirname, "dist"),
  },

  // 插件
  plugins: [
    new CleanWebpackPlugin(),
    new AdaptiveProjectPlugin({ tsDir: "src", layoutDir: "layout" }),
  ],

  module: {
    rules: [
      {
        // 使用 babel-loader 处理 .js 文件
        loader: "babel-loader",
        test: /\.js$/,
        include: path.resolve(__dirname, "./src"),
        exclude: /node_modules/,
      },
      {
        // 使用 ts-loader 处理 .ts 文件
        loader: "ts-loader",
        test: /\.ts$/,
        exclude: /node_modules/,
      },
      {
        loader: 'raw-loader', // 作为字符串导入（触发监听）
        test: /\.xml$/, // 匹配 XML 文件
        include: path.resolve(__dirname, "./layout"),
        exclude: /node_modules/,
      }
    ],
  },

  resolve: {
    extensions: [".ts", ".js"],
    modules: [path.resolve(__dirname, "node_modules")],
  },

  optimization: {
    minimize: false,
  },

  watch: true,
  watchOptions: {
    ignored: /node_modules/,
  },

  mode: "production",
};
