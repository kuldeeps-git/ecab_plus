const chokidar = require("chokidar");
const path = require("path");
const { error } = require("console");

const watcher = chokidar.watch("assets/img", {
  persistance: true,
  ignoreInitial: true, //ignore files on server start
  ignored: ".js", //this will ignored by watcher
  //   cwd: "/home/elluminati/kdata/learning/CRUD",
});

watcher.on("addDir", (path) => {
  console.log(path, ":directory added");
  return path;
});

watcher.on("ready", () => {
  console.log("i am ready to watch files");
});

//whenewe file is added
watcher.on("add", (path) => {
  console.log(path, ",FILE is added");
  return path;
});

//whenewe file is removed 
watcher.on("unlink", (path) => {
  console.log(path, ",FIle is removed");
  return path;
});

//whenever file is changed
watcher.on("change", (path) => {
  console.log(path, ",FIle content changed");
  return path;
});

//to handle error

watcher.on("error", (error) => {
  console.log(error);
  return path;
});

module.exports = watcher;
