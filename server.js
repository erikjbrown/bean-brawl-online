const http = require("http");
const fs = require("fs");
const path = require("path");
const { WebSocketServer } = require("ws");
const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, "public");
const server = http.createServer((req, res) => {
  const rawPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const pathname = rawPath === "/" ? "/index.html" : rawPath;
  const file = path.resolve(PUBLIC, "." + pathname);
  if (!file.startsWith(PUBLIC + path.sep)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    const ext = path.extname(file);
    const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".css":"text/css; charset=utf-8" };
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" }); res.end(data);
  });
});
const wss = new WebSocketServer({ server });
const rooms = new Map();
function send(ws,data){if(ws.readyState===ws.OPEN)ws.send(JSON.stringify(data))}
function leave(ws){if(!ws.room)return;const room=rooms.get(ws.room);if(room){room.delete(ws);for(const peer of room)send(peer,{type:"peer-left"});if(!room.size)rooms.delete(ws.room)}ws.room=null}
wss.on("connection",ws=>{
 ws.on("message",raw=>{let msg;try{msg=JSON.parse(raw)}catch{return}
  if(msg.type==="join"){const code=String(msg.code||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(code.length<4)return send(ws,{type:"error",message:"Room code must be at least 4 characters."});leave(ws);let room=rooms.get(code);if(!room){room=new Set();rooms.set(code,room)}if(room.size>=2)return send(ws,{type:"error",message:"That room is full. Try another code."});room.add(ws);ws.room=code;send(ws,{type:"joined",code,player:room.size});if(room.size===2)for(const peer of room)send(peer,{type:"ready"});return}
  if(!ws.room)return;const room=rooms.get(ws.room);if(room)for(const peer of room)if(peer!==ws)send(peer,msg);
 });
 ws.on("close",()=>leave(ws));
});
server.listen(PORT,()=>console.log("Bean Brawl running on port "+PORT));
