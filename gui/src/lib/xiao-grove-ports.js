/**
 * Porte Grove delle due schede Xiao e assegnazione automatica
 * a partire dai blocchi presenti nel programma.
 *
 * I pin sono i nomi D0/A0 della core Arduino della Xiao: il codice
 * generato li usa al posto dello 0 fisso della Wio.
 */

const STORAGE_KEY = 'codecraft.xiaoBoard';
const FAMILY_KEY = 'codecraft.boardFamily';

const DEVICES = {
    servo: {key: 'servo', name: 'Servo', need: 'gpio', wires: 1},
    rgb: {key: 'rgb', name: 'RGB LED', need: 'gpio', wires: 2},
    fan: {key: 'fan', name: 'Mini Fan', need: 'gpio', wires: 1},
    line: {key: 'line', name: 'Line Finder', need: 'gpio', wires: 1},
    ultrasonic: {key: 'ultrasonic', name: 'Ultrasonic', need: 'gpio', wires: 1},
    pir: {key: 'pir', name: 'PIR', need: 'gpio', wires: 1},
    dht11: {key: 'dht11', name: 'DHT11', need: 'gpio', wires: 1},
    water: {key: 'water', name: 'Water', need: 'analog', wires: 1},
    dht20: {key: 'dht20', name: 'DHT20', need: 'i2c', wires: 0},
    rtc: {key: 'rtc', name: 'RTC', need: 'i2c', wires: 0, onboard: true}
};

export function registerDevice (device, blockTypes) {
    if (!device || !device.key || DEVICES[device.key]) return;
    DEVICES[device.key] = {
        key: device.key,
        name: device.name,
        need: device.need,
        wires: device.wires
    };
    (blockTypes || []).forEach(type => {
        if (type && !BLOCK_DEVICE[type]) BLOCK_DEVICE[type] = device.key;
    });
}

export const BLOCK_DEVICE = {
    grove_wioterminal_seeed_servo_move: 'servo',
    grove_wioterminal_seeed_rgb_led: 'rgb',
    grove_wioterminal_seeed_mini_fan: 'fan',
    grove_wioterminal_seeed_line_finder: 'line',
    grove_wioterminal_seeed_ult: 'ultrasonic',
    grove_wioterminal_seeed_pir_motion: 'pir',
    grove_wioterminal_seeed_temperature_humidity: 'dht11',
    grove_wioterminal_seeed_water_analog: 'water',
    grove_wioterminal_seeed_temperature_humidity_dht20: 'dht20',
    grove_wioterminal_rtc_setdatetime: 'rtc',
    grove_wioterminal_rtc_getdate: 'rtc',
    grove_wioterminal_rtc_gettime: 'rtc'
};

// x/y sono percentuali sul disegno Fritzing, sul centro della presa.
const BOARDS = {
    expansion: {
        id: 'expansion',
        name: 'Expansion Board Base',
        art: {w: 59.399, h: 46.038},
        xiao: {left: 3, top: 30.6, width: 35.4, height: 38},
        ports: [
            {id: 'a0', label: 'A0/D0', kind: 'gpio', signals: ['D0'], analog: 'A0', x: 48, y: 86},
            {id: 'uart', label: 'UART', kind: 'gpio', signals: ['D6', 'D7'], x: 67, y: 86},
            {id: 'i2c-a', label: 'I2C A', kind: 'i2c', signals: ['D4', 'D5'], x: 48, y: 16},
            {id: 'i2c-b', label: 'I2C B', kind: 'i2c', signals: ['D4', 'D5'], x: 68, y: 16},
            {id: 'rtc', label: 'RTC', kind: 'onboard', x: 80, y: 34}
        ]
    },
    shield: {
        id: 'shield',
        name: 'Grove Shield',
        art: {w: 60.403, h: 25.266},
        xiao: {left: 3.5, top: 18.7, width: 34.8, height: 69.3},
        ports: [
            {id: 'd0', label: 'D0', kind: 'gpio', signals: ['D0', 'D1'], analog: 'A0', x: 50, y: 24},
            {id: 'd1', label: 'D1', kind: 'gpio', signals: ['D1', 'D2'], analog: 'A1', x: 64, y: 24},
            {id: 'd2', label: 'D2', kind: 'gpio', signals: ['D2', 'D3'], analog: 'A2', x: 80, y: 24},
            {id: 'i2c-a', label: 'I2C A', kind: 'i2c', signals: ['D4', 'D5'], x: 93, y: 24},
            {id: 'i2c-b', label: 'I2C B', kind: 'i2c', signals: ['D4', 'D5'], x: 50, y: 78},
            {id: 'uart', label: 'UART', kind: 'gpio', signals: ['D6', 'D7'], x: 64, y: 78},
            {id: 'd8', label: 'D8', kind: 'gpio', signals: ['D8', 'D9'], x: 80, y: 78},
            {id: 'd9', label: 'D9', kind: 'gpio', signals: ['D9', 'D10'], x: 93, y: 78}
        ]
    }
};

const PRIORITY = {analog: 0, gpio2: 1, i2c: 2, gpio1: 3};

function readStoredBoard () {
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored && BOARDS[stored]) return stored;
    } catch (e) {
        // localStorage può mancare: si resta sulla Expansion Board.
    }
    return 'expansion';
}

function readStoredFamily () {
    try {
        const stored = window.localStorage.getItem(FAMILY_KEY);
        if (stored === 'wio' || stored === 'xiao') return stored;
    } catch (e) {
        // senza localStorage si parte dalla Xiao
    }
    return 'xiao';
}

let boardId = readStoredBoard();
let family = readStoredFamily();
let workspace = null;
let snapshot = null;
const listeners = new Set();
let refreshCode = null;
let refreshToolbox = null;

function devicePriority (device) {
    if (device.need === 'analog') return PRIORITY.analog;
    if (device.need === 'i2c') return PRIORITY.i2c;
    if (device.wires >= 2) return PRIORITY.gpio2;
    return PRIORITY.gpio1;
}

function collectDevices (ws) {
    if (!ws || typeof ws.getAllBlocks !== 'function') return [];
    const found = new Map();
    ws.getAllBlocks(false).forEach(block => {
        if (!block || block.isShadow && block.isShadow()) return;
        if (block.isEnabled && !block.isEnabled()) return;
        const key = BLOCK_DEVICE[block.type];
        if (!key) return;
        let pos = {x: 0, y: 0};
        if (block.getRelativeToSurfaceXY) pos = block.getRelativeToSurfaceXY();
        const chosen = block.getField && block.getField('PORT') ? block.getFieldValue('PORT') : 'auto';
        const explicit = chosen && chosen !== 'auto';
        const prev = found.get(key);
        if (!prev) {
            found.set(key, {y: pos.y, x: pos.x, port: explicit ? chosen : 'auto'});
            return;
        }
        const higher = pos.y < prev.y || (pos.y === prev.y && pos.x < prev.x);
        found.set(key, {
            y: higher ? pos.y : prev.y,
            x: higher ? pos.x : prev.x,
            port: explicit && (prev.port === 'auto' || higher) ? chosen : prev.port
        });
    });
    return Array.from(found.keys())
        .map(key => Object.assign({
            x: found.get(key).x,
            y: found.get(key).y,
            port: found.get(key).port
        }, DEVICES[key]));
}

function candidates (ports, device) {
    return ports.filter(port => {
        if (device.need === 'i2c') return port.kind === 'i2c';
        if (device.need === 'analog') return Boolean(port.analog);
        if (port.kind !== 'gpio') return false;
        return port.signals.length >= device.wires;
    }).sort((a, b) => {
        if (device.need !== 'gpio') return 0;
        return (a.analog ? 1 : 0) - (b.analog ? 1 : 0);
    });
}

export function assignDevices (devices, id) {
    const board = BOARDS[id] || BOARDS.expansion;
    devices = devices.slice().sort((a, b) => devicePriority(a) - devicePriority(b) || a.y - b.y || a.x - b.x);
    const usedPins = new Set();
    const taken = new Set();
    const placed = new Set();
    const byPort = {};
    const unassigned = [];

    const accepts = (port, device) => {
        if (!port || taken.has(port.id)) return false;
        if (port.kind === 'onboard') return Boolean(device.onboard);
        if (device.need === 'i2c') return port.kind === 'i2c';
        if (device.need === 'analog') {
            return Boolean(port.analog) && port.signals.every(pin => !usedPins.has(pin));
        }
        if (port.kind !== 'gpio' || port.signals.length < device.wires) return false;
        return port.signals.every(pin => !usedPins.has(pin));
    };
    const place = (port, device) => {
        taken.add(port.id);
        placed.add(device.key);
        if (port.kind === 'gpio') port.signals.forEach(pin => usedPins.add(pin));
        byPort[port.id] = {
            name: device.name,
            key: device.key,
            signals: port.signals || [],
            analog: port.analog || null
        };
    };

    devices.forEach(device => {
        if (!device.port || device.port === 'auto') return;
        const port = board.ports.find(item => item.id === device.port);
        if (!accepts(port, device)) {
            unassigned.push(device.name);
            placed.add(device.key);
            return;
        }
        place(port, device);
    });

    devices.forEach(device => {
        if (placed.has(device.key)) return;
        if (device.onboard && board.id === 'expansion') {
            place(board.ports.find(item => item.id === 'rtc'), device);
            return;
        }
        const port = candidates(board.ports, device).find(item => accepts(item, device));
        if (!port) {
            unassigned.push(device.name);
            return;
        }
        place(port, device);
    });

    const byKey = {};
    Object.keys(byPort).forEach(portId => {
        byKey[byPort[portId].key] = byPort[portId];
    });

    return {
        boardId: board.id,
        boardName: board.name,
        art: board.art,
        xiao: board.xiao,
        ports: board.ports.map(port => ({
            id: port.id,
            label: port.label,
            x: port.x,
            y: port.y,
            occupant: byPort[port.id] ? byPort[port.id].name : null
        })),
        unassigned: unassigned,
        byKey: byKey
    };
}

function recompute () {
    const devices = collectDevices(workspace);
    snapshot = assignDevices(devices, boardId);
    snapshot.family = family;
    listeners.forEach(listener => listener(snapshot));
}

export function getSnapshot () {
    return snapshot;
}

export function subscribe (listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function setCodeRefresher (fn) {
    refreshCode = fn;
}

export function setToolboxRefresher (fn) {
    refreshToolbox = fn;
}

export function getFamily () {
    return family;
}

export function syncWorkspace (ws) {
    workspace = ws;
    recompute();
}

export function setFamily (id) {
    if ((id !== 'wio' && id !== 'xiao') || id === family) return;
    family = id;
    try {
        window.localStorage.setItem(FAMILY_KEY, id);
    } catch (e) {
        // la scelta resta valida per questa sessione
    }
    if (workspace && workspace.getAllBlocks) {
        workspace.getAllBlocks(false).forEach(block => {
            const field = block.getField && block.getField('PORT');
            if (field && field.getValue() !== 'auto') block.setFieldValue('auto', 'PORT');
        });
    }
    recompute();
    if (refreshCode) refreshCode();
    if (refreshToolbox) refreshToolbox();
}

export function setBoard (id) {
    if (!BOARDS[id] || id === boardId) return;
    boardId = id;
    try {
        window.localStorage.setItem(STORAGE_KEY, id);
    } catch (e) {
        // la scelta resta valida per questa sessione
    }
    recompute();
    if (refreshCode) refreshCode();
}

export function pinFor (deviceKey, role) {
    if (family === 'wio') {
        if (role === 'analog') return 'A0';
        if (role === 'signal2') return '1';
        return '0';
    }
    const assigned = snapshot.byKey && snapshot.byKey[deviceKey];
    if (!assigned) return null;
    if (role === 'analog') return assigned.analog || (assigned.signals && assigned.signals[0]) || null;
    if (role === 'signal2') return assigned.signals && assigned.signals[1] || null;
    return assigned.signals && assigned.signals[0] || null;
}

export function portOptions (deviceKey) {
    const device = DEVICES[deviceKey];
    if (family === 'wio') {
        if (device && device.need === 'analog') return [['A0', 'auto']];
        if (device && device.need === 'i2c') return [['I2C', 'auto']];
        return [['0', 'auto']];
    }
    const board = BOARDS[boardId];
    if (!device || !board) return [['Auto', 'auto']];
    const ports = board.ports.filter(port => {
        if (port.kind === 'onboard') return Boolean(device.onboard);
        if (device.need === 'i2c') return port.kind === 'i2c';
        if (device.need === 'analog') return Boolean(port.analog);
        return port.kind === 'gpio' && port.signals.length >= device.wires;
    });
    return [['Auto', 'auto']].concat(ports.map(port => [port.label, port.id]));
}

export function listBoards () {
    return [BOARDS.expansion, BOARDS.shield].map(board => ({id: board.id, name: board.name}));
}

snapshot = assignDevices([], boardId);
snapshot.family = family;
