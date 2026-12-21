<script setup lang="ts">
import { computed } from 'vue'
import { usePlayingStore } from './components/playingStore'
import { miniLine } from './miniLine'

// 这里仅控制原来的播放器。切换文章时，音乐仍由同一个音频元素播放。
const music = usePlayingStore()
const song = computed(() => music.currentSong)
const level = computed(() => music.enableVolume ? music.volume : 0)

function nextSong() {
  const list = music.currentPlaylist
  if (!list?.playlist.length) return
  music.currentTime = 0
  if (music.mode === 'random' && list.playlist.length > 1) {
    const previous = list.index
    list.getRandSong()
    if (list.index === previous) list.getNextSong()
  } else list.getNextSong()
  // Nyx 监听这个计数器，在歌曲更新后执行播放。
  music.playing = true
  music.currentId++
}

function adjust(event: Event) {
  music.volume = (event.target as HTMLInputElement).valueAsNumber
  music.enableVolume = music.volume > 0
}

function mute() {
  music.enableVolume = !level.value
  if (!music.volume) music.volume = 0.15
}
</script>

<template>
  <div id="mini-music" role="group" aria-label="音乐播放器" @click.stop>
    <button class="details" :aria-expanded="music.showPlayer" aria-label="展开或收起完整播放器"
      :title="song?.name || '音乐列表'" @click="music.showPlayer = !music.showPlayer">
      <!-- 封面从第一帧就固定大小，避免原图把导航栏撑开。 -->
      <span class="disc">♫<img v-if="song?.pic" :key="song.pic" width="29" height="29" :src="song.pic" alt="" @error="($event.target as HTMLImageElement).hidden = true"></span>
      <span class="track">
        <strong>{{ song?.name || '音乐列表' }}</strong>
        <small :title="miniLine">{{ miniLine || song?.artist || '正在载入…' }}</small>
      </span>
    </button>
    <button class="play" :disabled="!song" :aria-label="music.playing ? '暂停' : '播放'" @click="music.toggle(); music.currentId++">
      <svg viewBox="0 0 24 24"><path :d="music.playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M6 3v18l15-9z'"/></svg>
    </button>
    <button :disabled="!song" aria-label="下一首" title="下一首" @click="nextSong">
      <svg viewBox="0 0 24 24"><path d="M4 4v16l12-8zM17 4h3v16h-3z"/></svg>
    </button>
    <button :aria-label="level ? '静音' : '恢复声音'" @click="mute">
      <svg viewBox="0 0 24 24"><path d="M2 9h5l6-5v16l-6-5H2z"/>
        <path :d="level ? 'M16 8q4 4 0 8M19 5q7 7 0 14' : 'M16 9l6 6m0-6-6 6'" stroke="currentColor" stroke-width="2" fill="none"/>
      </svg>
    </button>
    <input type="range" min="0" max="1" step=".01" :value="level" aria-label="音量" @input="adjust">
  </div>
</template>
