const { PeerServer } = require('peer');
const peerServer = PeerServer({ port: 10000, path: '/' });
console.log('PUDU Signaling Engine Running on Port 10000');