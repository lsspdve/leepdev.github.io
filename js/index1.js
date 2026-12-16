const statusText = document.getElementById('statusText');
const liveVideo = document.getElementById('liveVideo');
const canvas = document.getElementById('previewCanvas');
const ctx = canvas.getContext('2d');
const cropInfo = document.getElementById('cropInfo');

// 크롭 전용 오프스크린 캔버스 (실제 녹화 출력용)
const cropCanvas = document.createElement('canvas');
const cropCtx = cropCanvas.getContext('2d');

let currentMode = 'recTab';
let activeStream = null;
let mediaRecorder = null;
let recChunks = [];
let recStartMs = 0;
let recPausedMs = 0;
let pauseBeganMs = 0;
let timerInterval = null;

// 정규화된 크롭 박스 (0.0 ~ 1.0 비율)
let cropRect = null;
let isDragging = false;
let dragStart = { x: 0, y: 0 };

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn, .tab-pane').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    currentMode = btn.dataset.tab;
    document.getElementById(currentMode).classList.add('active');
  });
});

function updateCropLabel() {
  if (!cropRect || !liveVideo.videoWidth) {
    cropInfo.textContent = '영역: 전체 화면 (미리보기에서 마우스 드래그로 자르기)';
    return;
  }
  const w = Math.round(cropRect.w * liveVideo.videoWidth);
  const h = Math.round(cropRect.h * liveVideo.videoHeight);
  cropInfo.textContent = `영역 지정됨: ${w} × ${h} px`;
}

document.getElementById('resetCropBtn').addEventListener('click', () => {
  cropRect = null;
  updateCropLabel();
  statusText.textContent = '녹화 영역이 전체 화면으로 초기화되었습니다.';
});

// 캔버스 마우스 드래그로 크롭 영역 선택
function getNormPos(e) {
  const r = canvas.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
  const y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
  return { x, y };
}

canvas.addEventListener('mousedown', (e) => {
  if (currentMode !== 'recTab' || !liveVideo.videoWidth) return;
  if (mediaRecorder && mediaRecorder.state !== 'inactive') return;
  isDragging = true;
  dragStart = getNormPos(e);
  cropRect = { x: dragStart.x, y: dragStart.y, w: 0, h: 0 };
});

window.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const cur = getNormPos(e);
  cropRect = {
    x: Math.min(dragStart.x, cur.x),
    y: Math.min(dragStart.y, cur.y),
    w: Math.abs(cur.x - dragStart.x),
    h: Math.abs(cur.y - dragStart.y)
  };
  updateCropLabel();
});

window.addEventListener('mouseup', () => {
  if (!isDragging) return;
  isDragging = false;
  if (cropRect && (cropRect.w < 0.02 || cropRect.h < 0.02)) {
    cropRect = null;
  }
  updateCropLabel();
});

function stopCurrentStream() {
  if (activeStream) {
    activeStream.getTracks().forEach(t => t.stop());
    activeStream = null;
  }
  liveVideo.srcObject = null;
  liveVideo.removeAttribute('src');
}

function onSourceReady(msg) {
  canvas.width = liveVideo.videoWidth || 800;
  canvas.height = liveVideo.videoHeight || 450;
  document.getElementById('startRecBtn').disabled = false;
  updateCropLabel();
  statusText.textContent = msg;
}

document.getElementById('srcScreenBtn').addEventListener('click', async () => {
  try {
    stopCurrentStream();
    const withAudio = document.getElementById('audioOpt').value === 'true';
    activeStream = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 30 }, audio: withAudio });
    liveVideo.srcObject = activeStream;
    liveVideo.muted = true;
    await liveVideo.play();
    onSourceReady('화면 연결됨. 모니터 위에서 마우스로 원하는 영역을 드래그해 자르세요.');
  } catch (err) {
    statusText.textContent = '화면 선택 취소/오류: ' + err.message;
  }
});

document.getElementById('srcCamBtn').addEventListener('click', async () => {
  try {
    stopCurrentStream();
    const withAudio = document.getElementById('audioOpt').value === 'true';
    activeStream = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720, frameRate: 30 }, audio: withAudio });
    liveVideo.srcObject = activeStream;
    liveVideo.muted = true;
    await liveVideo.play();
    onSourceReady('웹캠 연결됨. 드래그로 영역을 지정한 뒤 녹화를 시작하세요.');
  } catch (err) {
    statusText.textContent = '웹캠 오류: ' + err.message;
  }
});

document.getElementById('videoFileInput').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  stopCurrentStream();
  liveVideo.src = URL.createObjectURL(file);
  liveVideo.loop = true;
  liveVideo.muted = false;
  await liveVideo.play();
  activeStream = liveVideo.captureStream ? liveVideo.captureStream(30) : liveVideo.mozCaptureStream(30);
  onSourceReady(`동영상 로드됨 (${file.name}). 드래그로 영역 지정 후 녹화하세요.`);
});
const recTimer = document.getElementById('recTimer');
const startRecBtn = document.getElementById('startRecBtn');
const pauseRecBtn = document.getElementById('pauseRecBtn');
const stopRecBtn = document.getElementById('stopRecBtn');
const recList = document.getElementById('recList');

function updateTimer() {
  const diff = (performance.now() - recStartMs - recPausedMs) / 1000;
  const mins = String(Math.floor(diff / 60)).padStart(2, '0');
  const secs = (diff % 60).toFixed(1).padStart(4, '0');
  recTimer.textContent = `${mins}:${secs}`;
}

startRecBtn.addEventListener('click', () => {
  if (!liveVideo.videoWidth) return;
  recChunks = [];

  const vw = liveVideo.videoWidth;
  const vh = liveVideo.videoHeight;
  const sx = cropRect ? Math.round(cropRect.x * vw) : 0;
  const sy = cropRect ? Math.round(cropRect.y * vh) : 0;
  const sw = cropRect ? Math.max(16, Math.round(cropRect.w * vw)) : vw;
  const sh = cropRect ? Math.max(16, Math.round(cropRect.h * vh)) : vh;

  cropCanvas.width = sw;
  cropCanvas.height = sh;

  const outStream = cropCanvas.captureStream(30);
  if (activeStream) {
    activeStream.getAudioTracks().forEach(track => outStream.addTrack(track));
  }

  const bps = parseInt(document.getElementById('bitrateOpt').value, 10) || 4000000;
  const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus') ? 'video/webm;codecs=vp9,opus' : 'video/webm';

  mediaRecorder = new MediaRecorder(outStream, { mimeType: mime, videoBitsPerSecond: bps });
  mediaRecorder.ondataavailable = e => { if (e.data && e.data.size > 0) recChunks.push(e.data); };
  mediaRecorder.onstop = () => {
    const blob = new Blob(recChunks, { type: 'video/webm' });
    const url = URL.createObjectURL(blob);
    const filename = `LSSP_CROP_${sw}x${sh}_${new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')}.webm`;
    const sizeMb = (blob.size / (1024 * 1024)).toFixed(2);

    const li = document.createElement('li');
    li.className = 'frame-item';
    li.innerHTML = `<span>🎬 ${filename} (${sizeMb} MB)</span><a href="${url}" download="${filename}">다운로드</a>`;
    recList.prepend(li);

    const autoA = document.createElement('a');
    autoA.href = url;
    autoA.download = filename;
    autoA.click();
    statusText.textContent = `크롭 녹화 저장 완료: ${filename} (${sizeMb} MB)`;
  };

  mediaRecorder.start(200);
  recStartMs = performance.now();
  recPausedMs = 0;
  recTimer.classList.add('recording');
  timerInterval = setInterval(updateTimer, 100);

  startRecBtn.disabled = true;
  pauseRecBtn.disabled = false;
  stopRecBtn.disabled = false;
  statusText.textContent = `선택 영역(${sw}×${sh}) 녹화 진행 중...`;
});

pauseRecBtn.addEventListener('click', () => {
  if (!mediaRecorder) return;
  if (mediaRecorder.state === 'recording') {
    mediaRecorder.pause();
    pauseBeganMs = performance.now();
    clearInterval(timerInterval);
    pauseRecBtn.textContent = '▶ 녹화 재개';
  } else if (mediaRecorder.state === 'paused') {
    mediaRecorder.resume();
    recPausedMs += performance.now() - pauseBeganMs;
    timerInterval = setInterval(updateTimer, 100);
    pauseRecBtn.textContent = '⏸ 일시정지';
  }
});

stopRecBtn.addEventListener('click', () => {
  if (!mediaRecorder) return;
  clearInterval(timerInterval);
  recTimer.classList.remove('recording');
  pauseRecBtn.textContent = '⏸ 일시정지';
  mediaRecorder.stop();
  startRecBtn.disabled = false;
  pauseRecBtn.disabled = true;
  stopRecBtn.disabled = true;
});

// 이미지 모션 합성 모듈
const fileInput = document.getElementById('fileInput');
const dropZone = document.getElementById('dropZone');
const frameList = document.getElementById('frameList');
const frameCount = document.getElementById('frameCount');
const fpsInput = document.getElementById('fpsInput');
const widthInput = document.getElementById('widthInput');
const effectInput = document.getElementById('effectInput');
const bgColorInput = document.getElementById('bgColorInput');
let frames = [], isPlaying = true, startTime = performance.now();

function addFiles(files) {
  Array.from(files).filter(f => f.type.startsWith('image/')).forEach(file => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { frames.push({ name: file.name, url, img }); renderList(); };
    img.src = url;
  });
}

function renderList() {
  frameCount.textContent = frames.length;
  frameList.innerHTML = frames.map((f, i) => `
    <li class="frame-item"><img src="${f.url}" alt=""><span>${i + 1}. ${f.name}</span>
      <div class="frame-actions">
        <button type="button" onclick="moveFrame(${i}, -1)">↑</button>
        <button type="button" onclick="moveFrame(${i}, 1)">↓</button>
        <button type="button" onclick="removeFrame(${i})">✕</button>
      </div>
    </li>`).join('');
}

window.moveFrame = (idx, dir) => {
  const t = idx + dir;
  if (t < 0 || t >= frames.length) return;
  [frames[idx], frames[t]] = [frames[t], frames[idx]];
  renderList();
};
window.removeFrame = (idx) => { URL.revokeObjectURL(frames[idx].url); frames.splice(idx, 1); renderList(); };

function drawImageFit(img, alpha = 1, scale = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const cw = canvas.width, ch = canvas.height;
  const ir = img.width / img.height, cr = cw / ch;
  let dw = cw, dh = ch;
  if (ir > cr) { dh = cw / ir; } else { dw = ch * ir; }
  dw *= scale; dh *= scale;
  ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  ctx.restore();
}

function renderLoop(now) {
  if (currentMode === 'recTab') {
    if (liveVideo.videoWidth > 0 && liveVideo.readyState >= 2) {
      const vw = liveVideo.videoWidth, vh = liveVideo.videoHeight;
      if (canvas.width !== vw || canvas.height !== vh) { canvas.width = vw; canvas.height = vh; }
      ctx.drawImage(liveVideo, 0, 0, vw, vh);

      const sx = cropRect ? cropRect.x * vw : 0;
      const sy = cropRect ? cropRect.y * vh : 0;
      const sw = cropRect ? cropRect.w * vw : vw;
      const sh = cropRect ? cropRect.h * vh : vh;

      if (cropCanvas.width > 0 && cropCanvas.height > 0) {
        cropCtx.drawImage(liveVideo, sx, sy, sw, sh, 0, 0, cropCanvas.width, cropCanvas.height);
      }

      if (cropRect) {
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
        ctx.fillRect(0, 0, vw, sy);
        ctx.fillRect(0, sy + sh, vw, vh - (sy + sh));
        ctx.fillRect(0, sy, sx, sh);
        ctx.fillRect(sx + sw, sy, vw - (sx + sw), sh);
        ctx.strokeStyle = '#c5a675';
        ctx.lineWidth = Math.max(2, vw / 400);
        ctx.setLineDash([8, 5]);
        ctx.strokeRect(sx, sy, sw, sh);
        ctx.restore();
      }
    } else {
      ctx.fillStyle = '#0b0d10';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  } else {
    const targetW = Math.max(100, parseInt(widthInput.value, 10) || 800);
    if (frames.length > 0 && canvas.width !== targetW) {
      canvas.width = targetW;
      canvas.height = Math.round(targetW * (frames[0].img.height / frames[0].img.width));
    }
    ctx.fillStyle = bgColorInput.value;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (frames.length > 0) {
      const fps = Math.max(1, parseInt(fpsInput.value, 10) || 4);
      const totalPos = (isPlaying ? (now - startTime) / 1000 : 0) * fps;
      const idx = Math.floor(totalPos) % frames.length;
      const sub = totalPos - Math.floor(totalPos);
      const effect = effectInput.value;
      if (effect === 'fade' && frames.length > 1) {
        drawImageFit(frames[idx].img, 1 - sub, 1);
        drawImageFit(frames[(idx + 1) % frames.length].img, sub, 1);
      } else if (effect === 'zoom') {
        drawImageFit(frames[idx].img, 1, 1 + sub * 0.08);
      } else {
        drawImageFit(frames[idx].img, 1, 1);
      }
    }
  }
  requestAnimationFrame(renderLoop);
}

dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('drag'); });
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag'));
dropZone.addEventListener('drop', e => { e.preventDefault(); dropZone.classList.remove('drag'); addFiles(e.dataTransfer.files); });
fileInput.addEventListener('change', e => addFiles(e.target.files));
document.getElementById('playBtn').addEventListener('click', () => { isPlaying = !isPlaying; startTime = performance.now(); });
document.getElementById('clearBtn').addEventListener('click', () => { frames.forEach(f => URL.revokeObjectURL(f.url)); frames = []; renderList(); });
document.getElementById('exportWebmBtn').addEventListener('click', () => {
  if (frames.length < 2) { statusText.textContent = '최소 2장 이상의 이미지를 넣어주세요.'; return; }
  const fps = Math.max(1, parseInt(fpsInput.value, 10) || 4);
  const recorder = new MediaRecorder(canvas.captureStream(30), { mimeType: 'video/webm' });
  const chunks = [];
  isPlaying = true; startTime = performance.now();
  recorder.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };
  recorder.onstop = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(chunks, { type: 'video/webm' }));
    a.download = `lssp_motion_${Date.now()}.webm`;
    a.click();
  };
  recorder.start();
  setTimeout(() => recorder.stop(), Math.ceil((frames.length / fps) * 1000));
});

requestAnimationFrame(renderLoop);