// import { MeetingClient } from '../dist/ermmis-meet-js-sdk.js';
import { MeetingClient } from '../../src/index';

// SDK đã build

// Token giả định từ server
const token: string =
  'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJ0dWFubnQyMDU5MUBnbWFpbC5jb20iLCJleHAiOjE4NTg1MjcxMDQwNTd9.VKFRWYUAf_1JVk_sQiPvF2aEL_I7c3V9hb0mVaT6b9jh-VQNBADakPmAsSWH4MmvvsIPWNevoeDQD3Yy3PVAGkNvj8MncaYW1ichpUkJ9DIgY2yX_83PX4x6mQAT6g4XDc6rtHbbkkkNgWXleF46Iok7UBkMB-jEVCwnNRQuh7rSISHxdgf1tC7TwLZRztP0dnknUkhdkH4yHgeRyIvZ2wiZZgxvrFMElF42436_cQil3npP9sAnkd_AFG2C4iVNDKnkoX80LRSM_iNwjTc6ye08jKKmQOC43E-L7fs0cXN5F6P2tUw27M7-dxh-auqPtX3sOsbPSGpwlU6pXtcypQ';

const baseUrl = 'https://daibo.ermis.network:9999/meeting/rooms'; // URL API của Ermis

// Init client
const client = new MeetingClient(token, baseUrl);

const localVideoContainer = document.getElementById('local-video') as HTMLDivElement;
const remoteVideosContainer = document.getElementById('remote-videos') as HTMLDivElement;

document.getElementById('createRoom')!.onclick = async () => {
  const input = document.getElementById('roomNameInput') as HTMLInputElement;
  const roomName = input?.value?.trim() || 'Demo Room';
  const room = await client.createRoom(roomName);
  console.log('MeetingClient initialized:', client);
  console.log('Room created:', room);
};

document.getElementById('joinRoom')!.onclick = async () => {
  // const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });

  // // Hiển thị video local
  // const localVideo = document.createElement('video');
  // localVideo.srcObject = stream;
  // localVideo.autoplay = true;
  // localVideo.muted = true;
  // localVideoContainer.appendChild(localVideo);

  const input = document.getElementById('roomCodeInput') as HTMLInputElement;
  const roomCode = input?.value?.trim();

  if (!roomCode) {
    alert('Please enter a room code to join.');
    return;
  }

  await client.joinRoom(roomCode);

  // Lắng nghe participant mới
  // client.on('participant-joined', (participant: any) => {
  //   const remoteVideo = document.createElement('video');
  //   remoteVideo.id = `participant-${participant.id}`;
  //   remoteVideo.srcObject = participant.stream;
  //   remoteVideo.autoplay = true;
  //   remoteVideosContainer.appendChild(remoteVideo);
  // });

  // Lắng nghe participant rời phòng
  // client.on('participant-left', (participant: any) => {
  //   const el = document.getElementById(`participant-${participant.id}`);
  //   if (el) el.remove();
  // });
};

document.getElementById('leaveRoom')!.onclick = async () => {
  await client.leaveRoom();
  localVideoContainer.innerHTML = '';
  remoteVideosContainer.innerHTML = '';
};
