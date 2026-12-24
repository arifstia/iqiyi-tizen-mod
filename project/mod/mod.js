/*!
 * iQiya TV - MOD MENU v2.0 (Modern, TV-Safe & Bug-Free)
 * -------------------------------------------------------------
 * Loaded before the app bundle, from index.html <head>.
 *
 *   AD BLOCK     : sponsored ad units, ad adapter and pre-play ads are
 *                  answered with empty payloads.
 *   AUTO QUALITY : play responses normalised (code A00000, prv=0,
 *                  previewType=0), 1080p/4K auto-select (4K only when
 *                  window.__chromeWidevine__ is true), no sell panel.
 *   CLOCK        : lightweight corner digital clock (minute-synced).
 *   DIAGNOSTICS  : server code, offered/selected bitrate, duration & codec.
 *
 * Compatible with Samsung Tizen TV (ES5).
 */
(function () {
	'use strict'
	if (window.__IQMOD) return

	var LS_KEY = 'iqmod_settings_v1'
	var LANG_KEY = 'iqmod_lang_v1'
	var PREV_LOGIN = 'iqmod_prev_login'
	var PREV_DEF_KEY = 'iqmod_prev_definition'
	var AUTHCOOKIE = 'a1b2c3d4e5f60718293a4b5c6d7e8f90'
	var DEFAULTS = { enabled: true, ads: true, vip: true, clock: false }

	var settings = {}
	var stats = { intercepted: 0 }
	var ui = null
	var menuOpen = false
	var cursor = 0
	var booted = false
	var lastVipState = null

	try {
		var saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null')
		if (saved && typeof saved === 'object') {
			for (var sk in saved) {
				if (Object.prototype.hasOwnProperty.call(saved, sk)) settings[sk] = saved[sk]
			}
		}
	} catch (e) {}
	for (var dk in DEFAULTS) {
		if (!(dk in settings)) settings[dk] = DEFAULTS[dk]
	}

	function persist() {
		try {
			localStorage.setItem(LS_KEY, JSON.stringify(settings))
		} catch (e) {}
	}

	function active(feature) {
		return !!settings.enabled && !!settings[feature]
	}

	function isObj(o) {
		return !!o && typeof o === 'object'
	}

	function lang() {
		try {
			return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'id'
		} catch (e) {
			return 'id'
		}
	}

	function T() {
		var en = lang() === 'en'
		return {
			title: 'IQIYA MOD',
			by: 'by: ar_sep',
			badgeOn: 'MOD',
			chipOn: en ? 'ACTIVE' : 'AKTIF',
			chipOff: en ? 'DISABLED' : 'NONAKTIF',
			stateOn: 'ON',
			stateOff: 'OFF',
			stateSusp: en ? 'PAUSED' : 'JEDA',
			langName: en ? 'ENGLISH' : 'INDONESIA',
			items: {
				enabled: {
					label: en ? 'Master Switch' : 'Sakelar Utama',
					hint: en ? 'Enable or disable all mod features' : 'Aktifkan atau matikan semua fitur mod'
				},
				ads: {
					label: en ? 'Ad Block' : 'Blokir Iklan',
					hint: en ? 'Skip pre-roll, sponsored and banner ads' : 'Lewati iklan pre-roll, sponsor & banner'
				},
				vip: {
					label: en ? 'Auto Quality' : 'Kualitas Otomatis',
					hint: en ? 'Auto 1080p / 4K (if panel supports), no sell panel' : 'Otomatis 1080p / 4K (sesuai panel), tanpa popup'
				},
				lang: {
					label: en ? 'Language' : 'Bahasa',
					hint: en ? 'Switch menu language (ID / EN)' : 'Ganti bahasa menu (ID / EN)'
				},
				clock: {
					label: en ? 'Digital Clock' : 'Jam Digital',
					hint: en ? 'Show time in the top-left corner' : 'Tampilkan jam di pojok kiri atas'
				},
				reload: {
					label: en ? 'Reload App' : 'Muat Ulang Aplikasi',
					hint: en ? 'Restart webview to apply changes cleanly' : 'Refresh aplikasi agar perubahan aktif penuh'
				},
				reset: {
					label: en ? 'Reset Default' : 'Reset Default',
					hint: en ? 'Restore all mod settings to default' : 'Kembalikan semua pengaturan ke awal'
				},
				close: {
					label: en ? 'Close Menu' : 'Tutup Menu',
					hint: en ? 'Return to iQiya player' : 'Kembali ke pemutar iQiya'
				}
			},
			diagTitle: en ? 'Stream Diagnostics' : 'Diagnostik Stream',
			diagIdle: en ? 'IDLE' : 'MENUNGGU',
			diagOk: 'OK',
			diagWarn: en ? 'WARN' : 'PERINGATAN',
			diagEmpty: en
				? 'Play a video to inspect server response, bitrate, duration and codec support.'
				: 'Putar video untuk melihat kode server, bitrate, durasi & dukungan codec.',
			diagServer: en ? 'Server' : 'Server',
			diagOffered: en ? 'Offered' : 'Tersedia',
			diagPlaying: en ? 'Selected' : 'Terpilih',
			diagDuration: en ? 'Duration' : 'Durasi',
			diagCodec: 'Codec',
			diagWarnBlack: en
				? 'Codec unsupported or playlist empty — black screen may occur. Switch to 1080p.'
				: 'Codec tidak didukung atau playlist kosong — risiko layar hitam. Pilih 1080p.',
			diagWarnPreview: en
				? 'Server returned a short preview (~6 min). Account/server still controls VIP access.'
				: 'Server mengirim preview pendek (~6 mnt). Akses VIP asli tetap diatur server.',
			scTitle: en ? 'Remote Shortcuts' : 'Pintasan Remote',
			scYellow: en ? 'Open Mod Menu' : 'Buka Mod Menu',
			scGreen: en ? 'Tap: On/Off · Hold: Menu' : 'Tekan: On/Off · Tahan: Menu',
			scBlue: en ? 'Reload App' : 'Reload Aplikasi',
			scFallback: en ? 'No Yellow key? INFO+1 / 999 / 000' : 'Tanpa tombol Kuning? INFO+1 / 999 / 000',
			footNav: en ? 'Select' : 'Pilih',
			footToggle: en ? 'Toggle' : 'Ubah',
			footClose: en ? 'Close' : 'Tutup',
			footStat: en ? 'Patched: ' : 'Diubah: ',
			probing: en ? 'probing...' : 'memeriksa...',
			noPlaylist: en ? 'no playlist' : 'tanpa playlist',
			toastBoot: en ? 'MOD active · YELLOW = menu' : 'MOD aktif · KUNING = menu',
			toastMasterOn: en ? 'MOD: ON' : 'MOD: ON',
			toastMasterOff: en ? 'MOD: OFF' : 'MOD: OFF',
			toastQOn: en ? 'AUTO QUALITY: ON' : 'KUALITAS OTOMATIS: ON',
			toastQOff: en ? 'AUTO QUALITY: OFF' : 'KUALITAS OTOMATIS: OFF',
			toastAdsOn: en ? 'AD BLOCK: ON' : 'BLOKIR IKLAN: ON',
			toastAdsOff: en ? 'AD BLOCK: OFF' : 'BLOKIR IKLAN: OFF',
			toastClockOn: en ? 'CLOCK: ON' : 'JAM DIGITAL: ON',
			toastClockOff: en ? 'CLOCK: OFF' : 'JAM DIGITAL: OFF',
			toastLang: en ? 'LANGUAGE: ENGLISH' : 'BAHASA: INDONESIA',
			toastReload: en ? 'Reloading app...' : 'Memuat ulang aplikasi...',
			toastReset: en ? 'Settings reset to default' : 'Pengaturan direset ke default'
		}
	}

	/* ---------------------------------------------------------- */
	/* cookies / vip identity helper (dirty-checked for TV speed) */
	/* ---------------------------------------------------------- */
	function cookie(name, value) {
		try {
			document.cookie =
				name + '=' + encodeURIComponent(value) + '; path=/; expires=Fri, 31 Dec 9999 23:59:59 GMT'
		} catch (e) {}
	}

	function readCookie(name) {
		try {
			var m = new RegExp('(?:^|;\\s*)' + name + '=([^;]*)').exec(document.cookie)
			return m ? decodeURIComponent(m[1]) : ''
		} catch (e) {
			return ''
		}
	}

	function vipEntry(type) {
		return {
			status: '1',
			vipType: type,
			vipTypeDesc: type === '2' ? 'vip_gold' : 'vip_diamond',
			expire: 0,
			level: type
		}
	}

	var I00002_VALUE = JSON.stringify({
		code: 'A00000',
		data: {
			uid: '1700000000',
			nickname: 'MOD VIP',
			authcookie: AUTHCOOKIE
		}
	})

	function hasRealSession() {
		var raw = readCookie('I00002')
		if (!raw) return false
		try {
			var parsed = JSON.parse(raw)
			var d = parsed && parsed.data ? parsed.data : parsed
			var ac = d && d.authcookie ? String(d.authcookie) : ''
			return !!ac && ac !== AUTHCOOKIE
		} catch (e) {
			return false
		}
	}

	function applyVipHooks(force) {
		var isVipOn = active('vip')
		var realSession = hasRealSession()
		if (!force && lastVipState === isVipOn) {
			if (!isVipOn) return
			if (realSession) return
			if (readCookie('I00019') === '1' && window.__allhu__ && window.__allhu__.length === 2) return
		}
		lastVipState = isVipOn

		if (isVipOn) {
			// Always keep Auto Quality definition request at 1080p
			try {
				var def = localStorage.getItem('definition')
				if (localStorage.getItem(PREV_DEF_KEY) === null) {
					localStorage.setItem(PREV_DEF_KEY, def === null ? '500' : def)
				}
				if (!(Number(def) >= 600)) localStorage.setItem('definition', '600')
			} catch (e) {}

			// Preserve real user login session (never overwrite real VIP cookies)
			if (realSession) return

			try {
				if (readCookie(PREV_LOGIN) === '') {
					cookie(PREV_LOGIN, readCookie('I00019') || '-')
				}
			} catch (e) {}
			if (readCookie('I00019') !== '1') cookie('I00019', '1')
			if (readCookie('I00002') !== I00002_VALUE) cookie('I00002', I00002_VALUE)
			window.__allhu__ = [vipEntry('1'), vipEntry('2')]
		} else {
			try {
				var prevDef = localStorage.getItem(PREV_DEF_KEY)
				if (prevDef !== null) {
					localStorage.setItem('definition', prevDef)
					localStorage.removeItem(PREV_DEF_KEY)
				}
			} catch (e) {}
			if (!realSession) {
				var prev = readCookie(PREV_LOGIN)
				if (prev === '-') cookie('I00019', '0')
				else if (prev !== '') cookie('I00019', prev)
			}
			try {
				delete window.__allhu__
			} catch (e) {
				window.__allhu__ = undefined
			}
		}
	}

	/* ---------------------------------------------------------- */
	/* payload shapes & fast iterative transforms                 */
	/* ---------------------------------------------------------- */
	function vipPayload() {
		var list = [vipEntry('1'), vipEntry('2')]
		return {
			code: 0,
			msg: 'mod-vip',
			data: {
				authcookie: AUTHCOOKIE,
				all_vip: list,
				vip_list: list,
				isLogin: 1,
				isVip: '1',
				vip: 1,
				highType: '2',
				vipInfoVersion: '5.0',
				userinfo: { uid: '1700000000', nickname: 'MOD VIP', authcookie: AUTHCOOKIE }
			}
		}
	}

	function freeContent(root) {
		if (!isObj(root)) return
		var stack = [{ node: root, depth: 0 }]
		var seen = []
		var visited = 0
		var MAX_NODES = 600
		var MAX_DEPTH = 6

		while (stack.length && visited < MAX_NODES) {
			var cur = stack.pop()
			var node = cur.node
			var depth = cur.depth
			if (!isObj(node) || depth > MAX_DEPTH) continue
			if (seen.indexOf(node) !== -1) continue
			seen.push(node)
			visited++

			if (isObj(node.content)) {
				node.content.bossStatus = 0
				node.content.vipTypes = []
				node.content.isVip = 0
				node.content.payMark = ''
			}

			if (Array.isArray(node)) {
				var alen = node.length > 80 ? 80 : node.length
				for (var ai = 0; ai < alen; ai++) {
					var av = node[ai]
					if (isObj(av)) stack.push({ node: av, depth: depth + 1 })
				}
			} else {
				for (var k in node) {
					if (!Object.prototype.hasOwnProperty.call(node, k)) continue
					if (k === 'content' || k === 'm3u8' || k === 'url') continue
					var v = node[k]
					if (isObj(v)) stack.push({ node: v, depth: depth + 1 })
				}
			}
		}
	}

	function can4k() {
		return !!window.__chromeWidevine__
	}

	function streamScore(e) {
		var b = +e.bid || 0
		if (b >= 800 && !can4k()) return 599
		return b
	}

	function selectStream(list) {
		if (!list || !list.length) return null
		var best = null
		var i
		for (i = 0; i < list.length; i++) {
			var e = list[i]
			if (!isObj(e)) continue
			if (!e.url && !e.m3u8) continue
			e.isVip = 0
			if (!best || streamScore(e) > streamScore(best)) best = e
		}
		if (!best) return null
		for (i = 0; i < list.length; i++) {
			if (isObj(list[i])) list[i]._selected = list[i] === best
		}
		return best
	}

	function freePlayData(root) {
		if (!isObj(root)) return
		if (String(root.code || '') !== 'A00000') root.code = 'A00000'
		root.prv = '0'
		root.previewType = '0'
		delete root.contBuy

		var bt = root.boss_ts
		if (isObj(bt)) {
			if (String(bt.code || '') !== 'A00000') bt.code = 'A00000'
			bt.previewType = '0'
			bt.previewTime = 0
			if (isObj(bt.data)) {
				bt.data.prv = '0'
				if (bt.data.previewType !== undefined) bt.data.previewType = '0'
			}
		}

		var best = selectStream(root.program && root.program.video)

		// p.bt / p.et are the play window in SECONDS. The subtitle renderer
		// (playerPage subtitle) only shows dia entries inside
		// [head*1000, tail*1000] and calls clearSubtitle() outside it, so
		// et = 0 collapsed the window to [0,0] and killed every subtitle.
		// head is forced to the start and tail to the real duration, so the
		// full video stays subtitle-able. -1 is the player's "no limit" value
		// (it falls back to the video length); the server value is kept when
		// the duration is unknown.
		if (isObj(root.p)) {
			var dur = +((best && best.duration) || 0)
			root.p.bt = 0
			if (dur > 0) root.p.et = dur
			else if (!(+root.p.et > 0)) root.p.et = -1
		}

		freeContent(root)
	}

	/* ---------------------------------------------------------- */
	/* playback diagnostics (lightweight, abort-safe)             */
	/* ---------------------------------------------------------- */
	var lastPlay = {
		srv: '',
		bids: [],
		bid: 0,
		ff: '',
		code: 0,
		ptime: '',
		previewType: '',
		url: '',
		dur: null,
		codec: ''
	}
	var lastProbeUrl = ''
	var lastProbeAt = 0
	var activeProbe = null
	var probeTimer = 0

	function streamText(bid) {
		return { 200: '360p', 300: '480p', 500: '720p', 600: '1080p', 800: '4K' }[+bid] || String(bid)
	}

	function checkCodec(p) {
		if (p.ff !== 'dash') return ''
		try {
			var v = document.createElement('video')
			if (!v || typeof v.canPlayType !== 'function') return 'unknown'
			var name = 'H.264'
			var mime = 'video/mp4; codecs="avc1.640028"'
			if (p.code === 4) {
				name = 'VP9'
				mime = 'video/webm; codecs="vp9"'
			} else if (p.code === 5) {
				name = 'AV1'
				mime = 'video/mp4; codecs="av01.0.05M.08"'
			}
			return name + (v.canPlayType(mime) ? ' ok' : ' NOT SUPPORTED')
		} catch (e) {
			return 'unknown'
		}
	}

	function probe(info) {
		var url = info.url
		if (!url || typeof url !== 'string') return
		if (url === lastProbeUrl && Date.now() - lastProbeAt < 3000) return
		lastProbeUrl = url
		lastProbeAt = Date.now()

		if (probeTimer) clearTimeout(probeTimer)
		if (activeProbe) {
			try {
				activeProbe.abort()
			} catch (e) {}
			activeProbe = null
		}

		probeTimer = setTimeout(function () {
			probeTimer = 0
			try {
				var x = new XMLHttpRequest()
				activeProbe = x
				x.open('GET', url, true)
				x.timeout = 5000
				x.onreadystatechange = function () {
					if (x.readyState !== 4) return
					if (activeProbe === x) activeProbe = null
					if (x.status < 200 || x.status >= 300) {
						info.dur = -1
						if (menuOpen) paintDiag()
						return
					}
					var text = ''
					try {
						text = x.responseText || ''
					} catch (e) {}
					if (text.indexOf('#EXTINF:') === -1) {
						info.dur = -1
					} else {
						var total = 0
						var m = text.match(/#EXTINF:([0-9.]+)/g) || []
						for (var i = 0; i < m.length; i++) total += parseFloat(m[i].slice(8)) || 0
						info.dur = Math.round(total)
						info.ended = text.indexOf('#EXT-X-ENDLIST') !== -1
					}
					if (menuOpen) paintDiag()
				}
				x.ontimeout = function () {
					if (activeProbe === x) activeProbe = null
				}
				x.onerror = function () {
					if (activeProbe === x) activeProbe = null
				}
				x.send()
			} catch (e) {}
		}, 1200)
	}

	function notePlay(root, env) {
		if (!isObj(root)) return
		var bt = root.boss_ts
		var vids = (root.program && root.program.video) || []
		var sel = null
		var bids = []
		for (var i = 0; i < vids.length; i++) {
			if (!isObj(vids[i])) continue
			if (vids[i].url || vids[i].m3u8) bids.push(+vids[i].bid || 0)
			if (vids[i]._selected) sel = vids[i]
		}
		lastPlay = {
			srv: (isObj(env) ? String(env.code || '') : '') + (isObj(env) && env.msg ? ' ' + String(env.msg) : ''),
			bids: bids,
			bid: sel ? +sel.bid || 0 : 0,
			ff: sel ? String(sel.ff || '') : '',
			code: sel ? +sel.code || 0 : 0,
			ptime: isObj(bt) && isObj(bt.data) && bt.data.prv !== undefined ? String(bt.data.prv) : '-',
			previewType: isObj(bt) && bt.previewType !== undefined ? String(bt.previewType) : '-',
			url: sel ? sel.url || sel.m3u8 || '' : '',
			dur: null,
			codec: ''
		}
		lastPlay.codec = checkCodec(lastPlay)
		if (lastPlay.url) probe(lastPlay)
		if (menuOpen) paintDiag()
	}

	function fmtDur(s, t) {
		if (s === null) return t.probing
		if (s < 0) return t.noPlaylist
		var h = Math.floor(s / 3600)
		var m = Math.floor((s % 3600) / 60)
		var r = s % 60
		return (h ? h + 'h ' : '') + m + 'm ' + r + 's'
	}

	function hasPlayableStream(root) {
		if (!isObj(root) || !root.program || !Array.isArray(root.program.video)) return false
		var list = root.program.video
		for (var i = 0; i < list.length; i++) {
			if (isObj(list[i]) && (list[i].url || list[i].m3u8)) return true
		}
		return false
	}

	function isRealVipResponse(obj) {
		if (!isObj(obj) || !isObj(obj.data)) return false
		var d = obj.data
		var ac = d.authcookie ? String(d.authcookie) : ''
		if (ac && ac !== AUTHCOOKIE) return true
		if (hasRealSession()) return true
		return false
	}

	function transform(kind, obj) {
		if (kind === 'play' || kind === 'dash') {
			var target = isObj(obj.data) ? obj.data : obj
			// If server returned NO playable video URL (e.g. locked VIP episode),
			// preserve the original error code/message instead of causing T00006 url is null.
			if (!hasPlayableStream(target)) {
				try {
					notePlay(target, obj)
				} catch (e) {}
				return obj
			}
			if (String(obj.code || '') !== 'A00000') obj.code = 'A00000'
			if (obj.msg) obj.msg = ''
			freePlayData(target)
			try {
				notePlay(target, obj)
			} catch (e) {}
			return obj
		}
		if (kind === 'vip') {
			if (isRealVipResponse(obj)) return obj
			return vipPayload()
		}
		if (kind === 'ads') return { code: 1, msg: 'mod-adblock', data: null }
		if (kind === 'adadapter') return { code: 0, msg: 'mod-adblock', data: {} }
		return obj
	}

	function route(url) {
		if (!url) return null
		if (url.indexOf('/ad_external/intl-ad-external-api/ad/sponsored_ad') !== -1) return 'ads'
		if (url.indexOf('/ad_external/intl-ad-external-api/ad/video/pre_play') !== -1) return 'adadapter'
		if (url.indexOf('ibd-as-api.iq.com/s1') !== -1 || url.indexOf('/s1?') !== -1) return 'adadapter'
		if (url.indexOf('cache-video.iq.com/dash') !== -1) return 'dash'
		if (url.indexOf('/videos/dash') !== -1) return 'dash'
		if (url.indexOf('data.video.iq.com/videos') !== -1) return 'play'
		if (url.indexOf('/api/pvp') !== -1) return 'vip'
		if (url.indexOf('/api/vip/show') !== -1) return 'vip'
		if (url.indexOf('/api/vip/auth/batch') !== -1) return 'vip'
		return null
	}

	function kindActive(kind) {
		if (!kind) return false
		if (kind === 'ads' || kind === 'adadapter') return active('ads')
		return active('vip')
	}

	/* ---------------------------------------------------------- */
	/* XHR interception                                           */
	/* ---------------------------------------------------------- */
	function parseJSON(xhr) {
		try {
			if (xhr.responseType === 'json') return xhr.response
			if (xhr.responseType && xhr.responseType !== 'text') return null
		} catch (e) {}
		var text = ''
		try {
			text = xhr.responseText
		} catch (e) {
			return null
		}
		if (!text) return null
		var first = text.charAt(0)
		if (first !== '{' && first !== '[' && text.trim().charAt(0) !== '{') return null
		try {
			return JSON.parse(text)
		} catch (e) {
			return null
		}
	}

	function writeBack(xhr, obj) {
		var text = JSON.stringify(obj)
		try {
			Object.defineProperty(xhr, 'responseText', {
				configurable: true,
				get: function () {
					return text
				}
			})
		} catch (e) {}
		try {
			Object.defineProperty(xhr, 'response', {
				configurable: true,
				get: function () {
					return xhr.responseType === 'text' || !xhr.responseType ? text : obj
				}
			})
		} catch (e) {}
	}

	var XHR = window.XMLHttpRequest
	if (XHR && XHR.prototype && XHR.prototype.open) {
		var origOpen = XHR.prototype.open
		var origSend = XHR.prototype.send
		var rsDesc = null
		try {
			rsDesc = Object.getOwnPropertyDescriptor(XHR.prototype, 'readyState')
		} catch (e) {}
		if (!rsDesc || !rsDesc.get) {
			try {
				var probeXhr = new XHR()
				rsDesc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(probeXhr), 'readyState')
			} catch (e) {}
		}

		XHR.prototype.open = function (method, url) {
			try {
				this.__iqmod = null
				var raw = url == null ? '' : '' + url
				var kind = route(raw)
				if (kind && kindActive(kind)) this.__iqmod = kind
				url = raw
			} catch (e) {}
			return origOpen.call(this, method, url, arguments[2], arguments[3])
		}

		XHR.prototype.send = function () {
			var xhr = this
			var kind = null
			try {
				kind = this.__iqmod
			} catch (e) {}
			if (!kind) return origSend.apply(this, arguments)

			var done = false
			var initialHandler = null
			try {
				initialHandler = this.onreadystatechange
			} catch (e) {}

			if (rsDesc && rsDesc.get) {
				try {
					Object.defineProperty(this, 'readyState', {
						configurable: true,
						get: function () {
							var rs = rsDesc.get.call(xhr)
							return rs === 4 && !done ? 3 : rs
						}
					})
				} catch (e) {}
			}

			function flush() {
				if (done) return
				var handler = null
				try {
					handler = xhr.onreadystatechange || initialHandler
				} catch (e) {
					handler = initialHandler
				}
				try {
					var st = xhr.status
					if (st === 0 || (st >= 200 && st < 300)) {
						var obj = parseJSON(xhr)
						if (isObj(obj)) {
							writeBack(xhr, transform(kind, obj))
							stats.intercepted++
							if (menuOpen) paintStats()
						}
					}
				} catch (e) {}
				done = true
				if (typeof handler === 'function') {
					try {
						handler.call(xhr, { type: 'readystatechange', target: xhr })
					} catch (e) {}
				}
				try {
					xhr.dispatchEvent(new Event('readystatechange'))
				} catch (e) {}
			}

			try {
				this.addEventListener('readystatechange', function () {
					var rs = 0
					try {
						rs = rsDesc && rsDesc.get ? rsDesc.get.call(xhr) : xhr.readyState
					} catch (e) {}
					if (rs === 4) flush()
				})
			} catch (e) {}

			return origSend.apply(this, arguments)
		}
	}

	/* ---------------------------------------------------------- */
	/* fetch interception                                         */
	/* ---------------------------------------------------------- */
	if (window.fetch) {
		var origFetch = window.fetch
		window.fetch = function (input) {
			var url = typeof input === 'string' ? input : input && input.url
			var kind = route(url)
			if (!kindActive(kind)) return origFetch.apply(this, arguments)
			return origFetch.apply(this, arguments).then(function (resp) {
				var ct = ''
				try {
					ct = (resp.headers.get('content-type') || '') + ''
				} catch (e) {}
				if (ct.indexOf('json') === -1) return resp
				return resp
					.clone()
					.text()
					.then(function (txt) {
						var obj = null
						try {
							obj = JSON.parse(txt)
						} catch (e) {
							return resp
						}
						if (!isObj(obj)) return resp
						stats.intercepted++
						if (menuOpen) paintStats()
						return new Response(JSON.stringify(transform(kind, obj)), {
							status: 200,
							statusText: 'OK',
							headers: { 'content-type': 'application/json' }
						})
					})
					.catch(function () {
						return resp
					})
			})
		}
	}

	/* ---------------------------------------------------------- */
	/* digital clock (minute-aligned timeout, zero idle CPU)      */
	/* ---------------------------------------------------------- */
	var clockEl = null
	var clockTimer = 0

	function formatTime() {
		var d = new Date()
		var hh = d.getHours()
		var mm = d.getMinutes()
		return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm
	}

	function scheduleClockTick() {
		if (clockTimer) clearTimeout(clockTimer)
		clockTimer = 0
		if (!settings.clock && !menuOpen) return
		var now = new Date()
		var ms = (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50
		if (ms < 1000) ms = 1000
		clockTimer = setTimeout(function () {
			updateClockText()
			scheduleClockTick()
		}, ms)
	}

	function updateClockText() {
		var txt = formatTime()
		if (clockEl) clockEl.textContent = txt
		if (ui && ui.headTime) ui.headTime.textContent = txt
	}

	function syncClock() {
		if (!document.body) return
		if (!clockEl) {
			clockEl = document.createElement('div')
			clockEl.id = 'iqmod-clock'
			document.body.appendChild(clockEl)
		}
		var show = !!settings.clock && !menuOpen
		clockEl.className = show ? 'iqmod-clock-on' : ''
		updateClockText()
		scheduleClockTick()
	}

	/* ---------------------------------------------------------- */
	/* modern menu items & UI                                     */
	/* ---------------------------------------------------------- */
	var ITEMS = [
		{ key: 'enabled', type: 'toggle', icon: '\u23FB' },
		{ key: 'ads', type: 'toggle', icon: '\u2715' },
		{ key: 'vip', type: 'toggle', icon: '\u2605' },
		{ key: 'lang', type: 'pill', icon: 'A' },
		{ key: 'clock', type: 'toggle', icon: '\u25F7' },
		{ key: 'reload', type: 'action', icon: '\u21BB' },
		{ key: 'reset', type: 'danger', icon: '\u21BA' },
		{ key: 'close', type: 'action', icon: '\u2716' }
	]

	function el(tag, cls, text) {
		var node = document.createElement(tag)
		if (cls) node.className = cls
		if (text !== undefined && text !== null) node.textContent = text
		return node
	}

	function paintStats() {
		if (!ui || !ui.footStat) return
		ui.footStat.textContent = T().footStat + stats.intercepted
	}

	function paintDiag() {
		if (!ui || !ui.diagBody) return
		var t = T()
		var p = lastPlay
		ui.diagTitle.textContent = t.diagTitle

		while (ui.diagBody.firstChild) ui.diagBody.removeChild(ui.diagBody.firstChild)

		if (!p.bids.length && !p.srv) {
			ui.diagBadge.textContent = t.diagIdle
			ui.diagBadge.className = 'iqmod-diag-badge'
			ui.diagBody.className = ''
			ui.diagBody.appendChild(el('div', 'iqmod-diag-empty', t.diagEmpty))
			ui.warnBox.className = 'iqmod-warn-line'
			ui.warnBox.textContent = ''
			return
		}

		ui.diagBody.className = 'iqmod-diag-chips'
		if (p.srv) ui.diagBody.appendChild(el('span', 'iqmod-chip', p.srv))
		if (p.bid) ui.diagBody.appendChild(el('span', 'iqmod-chip', streamText(p.bid) + (p.ff ? ' ' + p.ff.toUpperCase() : '')))
		ui.diagBody.appendChild(el('span', 'iqmod-chip', fmtDur(p.dur, t)))
		if (p.codec) ui.diagBody.appendChild(el('span', 'iqmod-chip', p.codec))
		if (p.bids.length) ui.diagBody.appendChild(el('span', 'iqmod-chip', p.bids.map(streamText).join('/')))

		var badCodec = p.codec && p.codec.indexOf('NOT SUPPORTED') !== -1
		var noStream = !p.bids.length && !!p.srv
		var isBlack = noStream || (!!p.bid && (p.dur === -1 || badCodec))
		var isPreview = p.dur !== null && p.dur > 0 && p.dur <= 400

		if (isBlack) {
			ui.diagBadge.textContent = t.diagWarn
			ui.diagBadge.className = 'iqmod-diag-badge is-warn'
			ui.warnBox.textContent = t.diagWarnBlack
			ui.warnBox.className = 'iqmod-warn-line is-shown'
		} else if (isPreview) {
			ui.diagBadge.textContent = t.diagWarn
			ui.diagBadge.className = 'iqmod-diag-badge is-warn'
			ui.warnBox.textContent = t.diagWarnPreview
			ui.warnBox.className = 'iqmod-warn-line is-shown'
		} else {
			ui.diagBadge.textContent = t.diagOk
			ui.diagBadge.className = 'iqmod-diag-badge is-ok'
			ui.warnBox.className = 'iqmod-warn-line'
			ui.warnBox.textContent = ''
		}
	}

	function paint() {
		if (!ui) return
		var t = T()

		ui.title.textContent = 'iQiya Mod'
		ui.author.textContent = t.by
		ui.masterChipText.textContent = settings.enabled ? t.chipOn : t.chipOff
		ui.masterChip.className = 'iqmod-master-chip ' + (settings.enabled ? 'is-on' : 'is-off')
		ui.headTime.textContent = formatTime()

		for (var i = 0; i < ITEMS.length; i++) {
			var item = ITEMS[i]
			var refs = ui.rows[i]
			var copy = t.items[item.key]

			var rowCls = 'iqmod-row'
			if (item.type === 'action' || item.type === 'pill') rowCls += ' iqmod-row-action'
			if (item.type === 'danger') rowCls += ' iqmod-row-danger'
			if (i === cursor) rowCls += ' iqmod-focus'
			refs.row.className = rowCls

			refs.label.textContent = copy.label
			refs.hint.textContent = copy.hint

			if (item.type === 'toggle') {
				var suspended = item.key !== 'enabled' && !settings.enabled
				var on = !!settings[item.key]
				if (suspended) {
					refs.sw.className = 'iqmod-switch is-suspended'
				} else if (on) {
					refs.sw.className = 'iqmod-switch is-on'
				} else {
					refs.sw.className = 'iqmod-switch'
				}
			} else if (item.type === 'pill') {
				refs.pill.textContent = lang() === 'en' ? 'EN' : 'ID'
			}
		}

		paintStats()
		paintDiag()
		syncBadge()
		syncClock()
	}

	function buildUI() {
		if (ui || !document.body) return
		var root = el('div')
		root.id = 'iqmod-root'
		root.addEventListener('click', function (e) {
			if (e.target === root) closeMenu()
		})

		var panel = el('div', 'iqmod-panel')

		// Compact Header
		var head = el('div', 'iqmod-head')
		var brand = el('div', 'iqmod-brand')
		brand.appendChild(el('div', 'iqmod-logo-pill', 'iQ'))
		var titleWrap = el('div', 'iqmod-title-wrap')
		var titleRow = el('div', 'iqmod-title-row')
		var title = el('span', 'iqmod-title', 'iQiya Mod')
		titleRow.appendChild(title)
		titleRow.appendChild(el('span', 'iqmod-ver', 'v2.2'))
		titleWrap.appendChild(titleRow)
		var author = el('span', 'iqmod-author', 'by: ar_sep')
		titleWrap.appendChild(author)
		brand.appendChild(titleWrap)
		head.appendChild(brand)

		var headRight = el('div', 'iqmod-head-right')
		var masterChip = el('div', 'iqmod-master-chip is-on')
		masterChip.appendChild(el('span', 'iqmod-master-dot'))
		var masterChipText = el('span', null, 'AKTIF')
		masterChip.appendChild(masterChipText)
		headRight.appendChild(masterChip)
		var headTime = el('span', 'iqmod-head-time', formatTime())
		headRight.appendChild(headTime)
		head.appendChild(headRight)
		panel.appendChild(head)

		// Compact Single-Column List
		var list = el('div', 'iqmod-list')
		var rowRefs = []

		for (var i = 0; i < ITEMS.length; i++) {
			if (i === 5) list.appendChild(el('div', 'iqmod-sep'))
			;(function (idx, item) {
				var row = el('div', 'iqmod-row')
				var left = el('div', 'iqmod-row-left')
				left.appendChild(el('div', 'iqmod-icon', item.icon))
				var textWrap = el('div', 'iqmod-row-text')
				var label = el('span', 'iqmod-label')
				var hint = el('span', 'iqmod-hint')
				textWrap.appendChild(label)
				textWrap.appendChild(hint)
				left.appendChild(textWrap)
				row.appendChild(left)

				var right = el('div', 'iqmod-right-ctrl')
				var refs = { row: row, label: label, hint: hint }

				if (item.type === 'toggle') {
					var sw = el('div', 'iqmod-switch')
					sw.appendChild(el('div', 'iqmod-switch-thumb'))
					right.appendChild(sw)
					refs.sw = sw
				} else if (item.type === 'pill') {
					var pill = el('span', 'iqmod-pill-val')
					right.appendChild(pill)
					refs.pill = pill
				} else {
					right.appendChild(el('span', 'iqmod-chevron', '\u203A'))
				}

				row.appendChild(right)
				row.addEventListener('click', function () {
					cursor = idx
					activateItem(idx)
				})
				list.appendChild(row)
				rowRefs.push(refs)
			})(i, ITEMS[i])
		}
		panel.appendChild(list)

		// Compact Stream Info Pill Card
		var diagCard = el('div', 'iqmod-diag-card')
		var diagHead = el('div', 'iqmod-diag-head')
		var diagTitle = el('span', 'iqmod-diag-title')
		var diagBadge = el('span', 'iqmod-diag-badge')
		diagHead.appendChild(diagTitle)
		diagHead.appendChild(diagBadge)
		diagCard.appendChild(diagHead)
		var diagBody = el('div', 'iqmod-diag-chips')
		diagCard.appendChild(diagBody)
		var warnBox = el('div', 'iqmod-warn-line')
		diagCard.appendChild(warnBox)
		panel.appendChild(diagCard)

		// Minimal Footer
		var foot = el('div', 'iqmod-foot')
		var footHints = el('div', 'iqmod-foot-hints')
		footHints.appendChild(el('span', 'iqmod-keycap', '\u25B2\u25BC'))
		footHints.appendChild(el('span', 'iqmod-keycap', 'OK'))
		footHints.appendChild(el('span', 'iqmod-keycap', 'BACK'))
		foot.appendChild(footHints)
		var footStat = el('span', 'iqmod-foot-stat')
		foot.appendChild(footStat)
		panel.appendChild(foot)

		root.appendChild(panel)
		document.body.appendChild(root)

		ui = {
			root: root,
			title: title,
			author: author,
			masterChip: masterChip,
			masterChipText: masterChipText,
			headTime: headTime,
			rows: rowRefs,
			diagTitle: diagTitle,
			diagBadge: diagBadge,
			diagBody: diagBody,
			warnBox: warnBox,
			footStat: footStat
		}
	}

	function activateItem(i) {
		var item = ITEMS[i]
		if (!item) return
		var key = item.key
		var t = T()

		if (key === 'lang') {
			var nxt = lang() === 'en' ? 'id' : 'en'
			try {
				localStorage.setItem(LANG_KEY, nxt)
			} catch (e) {}
			paint()
			toast(T().toastLang)
			return
		}
		if (key === 'reload') {
			toast(t.toastReload)
			setTimeout(function () {
				location.reload()
			}, 300)
			return
		}
		if (key === 'reset') {
			for (var rk in settings) {
				if (Object.prototype.hasOwnProperty.call(settings, rk)) delete settings[rk]
			}
			for (var k in DEFAULTS) settings[k] = DEFAULTS[k]
			try {
				localStorage.setItem(LANG_KEY, 'id')
			} catch (e) {}
			persist()
			applyVipHooks(true)
			paint()
			toast(T().toastReset)
			return
		}
		if (key === 'close') {
			closeMenu()
			return
		}

		// Boolean toggle items: enabled, ads, vip, clock
		settings[key] = !settings[key]
		persist()
		if (key === 'vip' || key === 'enabled') applyVipHooks(true)
		paint()

		if (key === 'enabled') toast(settings.enabled ? t.toastMasterOn : t.toastMasterOff)
		else if (key === 'vip') toast(settings.vip ? t.toastQOn : t.toastQOff)
		else if (key === 'ads') toast(settings.ads ? t.toastAdsOn : t.toastAdsOff)
		else if (key === 'clock') toast(settings.clock ? t.toastClockOn : t.toastClockOff)
	}

	function openMenu() {
		buildUI()
		if (!ui) return
		menuOpen = true
		cursor = 0
		ui.root.className = 'iqmod-shown'
		paint()
	}

	function closeMenu() {
		if (!ui) return
		menuOpen = false
		ui.root.className = ''
		syncBadge()
		syncClock()
	}

	function paintCursorOnly(prevIdx, nextIdx) {
		if (!ui) return
		var prevItem = ITEMS[prevIdx]
		var nextItem = ITEMS[nextIdx]
		if (prevItem && ui.rows[prevIdx]) {
			ui.rows[prevIdx].row.className =
				'iqmod-row' +
				(prevItem.type === 'action' || prevItem.type === 'pill' ? ' iqmod-row-action' : '') +
				(prevItem.type === 'danger' ? ' iqmod-row-danger' : '')
		}
		if (nextItem && ui.rows[nextIdx]) {
			ui.rows[nextIdx].row.className =
				'iqmod-row' +
				(nextItem.type === 'action' || nextItem.type === 'pill' ? ' iqmod-row-action' : '') +
				(nextItem.type === 'danger' ? ' iqmod-row-danger' : '') +
				' iqmod-focus'
		}
	}

	/* ---------------------------------------------------------- */
	/* toast & corner badge                                       */
	/* ---------------------------------------------------------- */
	var toastEl = null
	var toastTimer = 0
	function toast(msg) {
		try {
			var host = document.body || document.documentElement
			if (!host) return
			if (!toastEl) {
				toastEl = document.createElement('div')
				toastEl.id = 'iqmod-toast'
				host.appendChild(toastEl)
			}
			toastEl.textContent = msg
			toastEl.className = 'iqmod-toast-shown'
			if (toastTimer) clearTimeout(toastTimer)
			toastTimer = setTimeout(function () {
				toastEl.className = ''
			}, 1800)
		} catch (e) {}
	}

	var badge = null
	function syncBadge() {
		if (!badge) return
		var on = settings.enabled && (settings.ads || settings.vip)
		badge.className = on && !menuOpen ? 'iqmod-badge-on' : ''
	}

	function buildBadge() {
		if (badge || !document.body) return
		badge = el('div')
		badge.id = 'iqmod-badge'
		badge.appendChild(el('span', 'iqmod-badge-dot'))
		badge.appendChild(el('span', null, T().badgeOn))
		badge.addEventListener('click', openMenu)
		document.body.appendChild(badge)
		syncBadge()
	}

	/* ---------------------------------------------------------- */
	/* remote keys (single capture listener, zero triple firing)  */
	/* ---------------------------------------------------------- */
	var KEY_GREEN = 404
	var KEY_YELLOW = 405
	var KEY_BLUE = 406
	var KEY_BACK = 10009
	var KEY_UP = 38
	var KEY_DOWN = 40
	var KEY_LEFT = 37
	var KEY_RIGHT = 39
	var KEY_OK = 13
	var KEY_ENTER2 = 29443
	var KEY_ESC = 27

	var TIZEN_KEYS = ['ColorF1Green', 'ColorF2Yellow', 'ColorF3Blue', 'Info']
	for (var tk = 0; tk < TIZEN_KEYS.length; tk++) {
		try {
			tizen.tvinputdevice.registerKey(TIZEN_KEYS[tk])
		} catch (e) {}
	}

	var COMBOS = [
		[49, 50, 51, 52], // 1 2 3 4
		[457, 49], // INFO + 1
		[57, 57, 57], // 9 9 9
		[48, 48, 48] // 0 0 0
	]
	var combo = []
	var lastCode = 0
	var lastAt = 0
	var guardUntil = 0
	var greenAt = 0
	var greenTimer = 0
	var greenOpened = false

	function clearGreen() {
		greenAt = 0
		if (greenTimer) {
			clearTimeout(greenTimer)
			greenTimer = 0
		}
	}

	function once(code) {
		var now = Date.now()
		if (code === lastCode && now - lastAt < 280) return false
		lastCode = code
		lastAt = now
		return true
	}

	function stop(e) {
		e.preventDefault()
		e.stopPropagation()
		if (e.stopImmediatePropagation) e.stopImmediatePropagation()
	}

	function onKey(e) {
		var code = e.keyCode || e.which
		if (!code) code = ('' + (e.key || '')).charCodeAt(0) || 0
		if (!code) return

		if (menuOpen) {
			guardUntil = Date.now() + 350
			if (code === KEY_UP) {
				var prevU = cursor
				cursor = (cursor + ITEMS.length - 1) % ITEMS.length
				paintCursorOnly(prevU, cursor)
			} else if (code === KEY_DOWN) {
				var prevD = cursor
				cursor = (cursor + 1) % ITEMS.length
				paintCursorOnly(prevD, cursor)
			} else if (code === KEY_OK || code === KEY_ENTER2 || code === KEY_LEFT || code === KEY_RIGHT) {
				activateItem(cursor)
			} else if (code === KEY_BACK || code === 461 || code === KEY_ESC || code === 8 || code === KEY_YELLOW) {
				closeMenu()
			}
			return stop(e)
		}

		if (code === KEY_YELLOW) {
			if (once(code)) openMenu()
			return stop(e)
		}

		if (code === KEY_BLUE) {
			if (!once(code)) return stop(e)
			toast(T().toastReload)
			setTimeout(function () {
				location.reload()
			}, 300)
			return stop(e)
		}

		if (code === KEY_GREEN) {
			if (!once(code)) return stop(e)
			clearGreen()
			greenAt = Date.now()
			greenOpened = false
			greenTimer = setTimeout(function () {
				greenTimer = 0
				if (greenAt && !greenOpened) {
					greenOpened = true
					greenAt = 0
					openMenu()
				}
			}, 700)
			return stop(e)
		}

		// Fallback combos for remotes without color keys
		var now = Date.now()
		combo.push({ c: code, t: now })
		while (combo.length && now - combo[0].t > 2000) combo.shift()
		for (var ci = 0; ci < COMBOS.length; ci++) {
			var seq = COMBOS[ci]
			if (combo.length < seq.length) continue
			var match = true
			for (var si = 0; si < seq.length; si++) {
				if (combo[combo.length - seq.length + si].c !== seq[si]) {
					match = false
					break
				}
			}
			if (match) {
				combo.length = 0
				openMenu()
				return stop(e)
			}
		}
	}

	function onKeyUp(e) {
		var code = e.keyCode || e.which
		if (code === KEY_GREEN && greenAt && !greenOpened) {
			clearGreen()
			settings.enabled = !settings.enabled
			persist()
			applyVipHooks(true)
			syncBadge()
			toast(settings.enabled ? T().toastMasterOn : T().toastMasterOff)
		}
		if (menuOpen || Date.now() < guardUntil) {
			e.stopPropagation()
			if (e.stopImmediatePropagation) e.stopImmediatePropagation()
		}
	}

	/* ---------------------------------------------------------- */
	/* boot & lifecycle                                           */
	/* ---------------------------------------------------------- */
	var firstRun = false
	try {
		firstRun = !localStorage.getItem(LS_KEY)
	} catch (e) {}

	function boot() {
		if (booted) return
		try {
			if (!document.body) {
				applyVipHooks(false)
				setTimeout(boot, 180)
				return
			}
			booted = true
			buildBadge()
			syncClock()
			applyVipHooks(true)
			toast(T().toastBoot)
			if (firstRun) {
				firstRun = false
				persist()
				setTimeout(openMenu, 1000)
			}
		} catch (e) {
			setTimeout(boot, 400)
		}
	}

	window.__IQMOD = {
		settings: settings,
		get stats() {
			return stats
		},
		open: openMenu,
		close: closeMenu,
		refresh: function () {
			applyVipHooks(true)
		},
		can4k: can4k,
		transform: transform,
		route: route
	}

	window.addEventListener('keydown', onKey, true)
	window.addEventListener('keyup', onKeyUp, true)
	window.addEventListener('blur', clearGreen)
	document.addEventListener('visibilitychange', function () {
		clearGreen()
		if (!document.hidden) applyVipHooks(false)
	})
	window.addEventListener('pageshow', function () {
		applyVipHooks(false)
	})

	// Apply immediately, then re-verify briefly during app boot (stops after 15s)
	applyVipHooks(true)
	var keepCount = 0
	var keepTimer = setInterval(function () {
		applyVipHooks(false)
		if (++keepCount >= 10) clearInterval(keepTimer)
	}, 1500)

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', boot)
	} else {
		boot()
	}
})()
