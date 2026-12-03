# Experiment 15+: Real-time Chat using Socket.IO

## Objective
Implement bi-directional WebSocket messaging with rooms, join/leave system events, and typing indicators using Node.js, Express, and Socket.IO.

## Files
- `server.js` — HTTP + Socket.IO server (`join_room`, `chat_message`, `typing`, `disconnect`)
- `package.json` — Express & `socket.io` dependencies
- `index.html` — Real-time chat UI (automatically upgrades to live Socket.IO when run via `npm start`, or uses `BroadcastChannel` across local tabs)

## How to Run
```bash
cd LAB/Exp15Plus-SocketIO-Chat
npm install
npm start
# Open http://localhost:3015 in multiple tabs
```

## Expected Output
- Joining `#general` or `#backend-lab` broadcasts a system join notice to all room members.
- Messages sent in one tab appear instantaneously in all other connected tabs in the same room.
