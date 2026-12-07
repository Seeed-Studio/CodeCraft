/**
 * Schede dei sensori Grove.
 * Quelli già disegnati a mano hanno solo la scheda (frase, porta, wiki).
 * Quelli in `generated` sono confermati: il motore crea blocco, codice,
 * voce in Grove e presa.
 */

const WIKI = 'https://wiki.seeedstudio.com/';

export const GROVE_SENSORS = [
    {
        id: 'servo',
        name: 'Servo',
        sentence: 'Grove - Servo is DC motor with gearing and feedback system. It is used in driving mechanism of robots. The module is a bonus product for Grove lovers. We regulated the three-wire servo into a Grove standard connector.',
        port: 'One digital wire',
        library: 'Servo.h',
        wiki: WIKI + 'Grove-Servo/',
        blocks: ['grove_wioterminal_seeed_servo_move']
    },
    {
        id: 'rgb',
        name: 'Chainable RGB LED',
        sentence: 'Grove - Chainable RGB LED is based on P9813 chip which is a full-color LED driver. It provides 3 constant-current drivers as well as modulated output of 256 shades of gray. It communicates with a MCU using 2-wire transmission (Data and Clock).',
        port: 'Two digital wires',
        library: 'ChainableLED.h',
        wiki: WIKI + 'Grove-Chainable_RGB_LED/',
        blocks: ['grove_wioterminal_seeed_rgb_led']
    },
    {
        id: 'fan',
        name: 'Mini Fan',
        sentence: 'The Grove - Mini Fan module is a DC motor driver based on the AVR Atmega168 microcontroller. The module also provides a breakout through which you can change the microcontroller code.',
        port: 'Digital output, one wire',
        wiki: WIKI + 'Grove-Mini_Fan/',
        blocks: ['grove_wioterminal_seeed_mini_fan']
    },
    {
        id: 'line',
        name: 'Line Finder',
        sentence: 'Grove-Line finder is designed for line-following robot. It has an IR emitting LED and an IR sensitive phototransistor.',
        port: 'Digital input, one wire',
        wiki: WIKI + 'Grove-Line_Finder/',
        blocks: ['grove_wioterminal_seeed_line_finder']
    },
    {
        id: 'ultrasonic',
        name: 'Ultrasonic Ranger',
        sentence: 'This Grove - Ultrasonic ranger is a non-contact distance measurement module which works at 40KHz. When we provide a pulse trigger signal with more than 10uS through signal pin, the Grove_Ultrasonic_Ranger will issue 8 cycles of 40kHz cycle level and detect the echo.',
        port: 'One digital wire',
        library: 'Ultrasonic.h',
        wiki: WIKI + 'Grove-Ultrasonic_Ranger/',
        blocks: ['grove_wioterminal_seeed_ult']
    },
    {
        id: 'pir',
        name: 'PIR Motion Sensor',
        sentence: 'This sensor allows you to sense motion, usually human movement in its range. Simply connect it to Grove - Base shield and program it, when anyone moves in its detecting range, the sensor will output HIGH on its SIG pin.',
        port: 'Digital input, one wire',
        wiki: WIKI + 'Grove-PIR_Motion_Sensor/',
        blocks: ['grove_wioterminal_seeed_pir_motion']
    },
    {
        id: 'dht11',
        name: 'Temperature & Humidity DHT11',
        sentence: 'This Temperature&Humidity sensor provides a pre-calibrated digital output. A unique capacitive sensor element measures relative humidity and the temperature is measured by a negative temperature coefficient (NTC) thermistor.',
        port: 'One digital wire',
        library: 'DHT.h',
        wiki: WIKI + 'Grove-TemperatureAndHumidity_Sensor/',
        blocks: ['grove_wioterminal_seeed_temperature_humidity']
    },
    {
        id: 'water',
        name: 'Water Sensor',
        sentence: 'The Water Sensor module is part of the Grove system. It indicates whether the sensor is dry, damp or completely immersed in water by measuring conductivity.',
        port: 'Analog input',
        wiki: WIKI + 'Grove-Water_Sensor/',
        blocks: ['grove_wioterminal_seeed_water_analog']
    },
    {
        id: 'dht20',
        name: 'Temperature & Humidity DHT20',
        sentence: 'The new Grove - Temperature & Humidity Sensor is based on the DHT20 sensor. The DHT20 is an upgraded version of the DHT11, compared with the previous version, the temperature and humidity measurement accuracy are higher, and the measurement range is larger.',
        port: 'I2C, one socket',
        library: 'DHT.h',
        wiki: WIKI + 'Grove-Temperature-Humidity-Sensor-DH20/',
        blocks: ['grove_wioterminal_seeed_temperature_humidity_dht20']
    },
    {
        id: 'rtc',
        name: 'RTC',
        sentence: 'The RTC module is based on the clock chip DS1307, which supports the I2C protocol. It utilizes a Lithium cell battery (CR1225). The clock/calendar provides seconds, minutes, hours, day, date, month, and year.',
        port: 'I2C, one socket',
        library: 'DS1307.h',
        wiki: WIKI + 'Grove-RTC/',
        blocks: [
            'grove_wioterminal_rtc_setdatetime',
            'grove_wioterminal_rtc_getdate',
            'grove_wioterminal_rtc_gettime'
        ]
    }
];

// Sensore confermato: model è digital-in, digital-out o analog-in.
// need/wires sono quelli dell'assegnazione porte.
export const GENERATED_SENSORS = [
    {
        id: 'button',
        name: 'Button',
        sentence: 'Grove - Button is a momentary push button. It contains one independent momentary on/off button. The button outputs a HIGH signal when pressed, and LOW when released.',
        port: 'Digital input, one wire',
        wiki: WIKI + 'Grove-Button/',
        need: 'gpio',
        wires: 1,
        model: 'digital-in',
        blockType: 'grove_xiao_button',
        blockLabel: 'Button pressed'
    },
    {
        id: 'touch',
        name: 'Touch Sensor',
        sentence: 'Grove - Touch Sensor enables you to replace press with touch. It can detect the change in capacitance when a finger is near by. That means no matter your finger directly touches the pad or just stays close to the pad, Grove - Touch Sensor would outputs HIGH also.',
        port: 'Digital input, one wire',
        wiki: WIKI + 'Grove-Touch_Sensor/',
        need: 'gpio',
        wires: 1,
        model: 'digital-in',
        blockType: 'grove_xiao_touch',
        blockLabel: 'Touch detected'
    },
    {
        id: 'magnetic',
        name: 'Magnetic Switch',
        sentence: 'This is a Grove interface compatible Magnetic switch module. It is based on encapsulated dry reed switch CT10. CT10 is single-pole, single throw (SPST) type, having normally open ruthenium contacts.',
        port: 'Digital input, one wire',
        wiki: WIKI + 'Grove-Magnetic_Switch/',
        need: 'gpio',
        wires: 1,
        model: 'digital-in',
        blockType: 'grove_xiao_magnetic',
        blockLabel: 'Magnetic switch closed'
    },
    {
        id: 'tilt',
        name: 'Tilt Switch',
        sentence: 'The Grove-Tilt Switch is the equivalent of a button, and is used as a digital input. Inside the tilt switch is a pair of balls that make contact with the pins when the case is upright. Tilt the case over and the balls don\'t touch, thus not making a connection.',
        port: 'Digital input, one wire',
        wiki: WIKI + 'Grove-Tilt_Switch/',
        need: 'gpio',
        wires: 1,
        model: 'digital-in',
        blockType: 'grove_xiao_tilt',
        blockLabel: 'Tilt switch upright'
    },
    {
        id: 'relay',
        name: 'Relay',
        sentence: 'The Grove-Relay module is a digital normally-open switch. Through it, you can control circuit of high voltage with low voltage, say 5V on the controller. There is an indicator LED on the board, which will light up when the controlled terminals get closed.',
        port: 'Digital output, one wire',
        wiki: WIKI + 'Grove-Relay/',
        need: 'gpio',
        wires: 1,
        model: 'digital-out',
        blockType: 'grove_xiao_relay',
        blockLabel: 'Relay'
    },
    {
        id: 'buzzer',
        name: 'Buzzer',
        sentence: 'The Grove - Buzzer module has a piezo buzzer as the main component. The piezo can be connected to digital outputs, and will emit a tone when the output is HIGH. Alternatively, it can be connected to an analog pulse-width modulation output to generate various tones and effects.',
        port: 'Digital output, one wire',
        wiki: WIKI + 'Grove-Buzzer/',
        need: 'gpio',
        wires: 1,
        model: 'digital-out',
        blockType: 'grove_xiao_buzzer',
        blockLabel: 'Buzzer'
    },
    {
        id: 'vibration',
        name: 'Vibration Motor',
        sentence: 'This is a mini vibration motor suitable as a non-audible indicator. When the input is HIGH, the motor will vibrate just like your cell phone on silent mode.',
        port: 'Digital output, one wire',
        wiki: WIKI + 'Grove-Vibration_Motor/',
        need: 'gpio',
        wires: 1,
        model: 'digital-out',
        blockType: 'grove_xiao_vibration',
        blockLabel: 'Vibration motor'
    },
    {
        id: 'led',
        name: 'Red LED',
        sentence: 'Grove - Red LED is similar to the Grove - LED module which houses an LED light source. In addition, it also has a potentiometer on-board to manage the power requirements of the LED.',
        port: 'Digital output, one wire',
        wiki: WIKI + 'Grove-Red_LED/',
        need: 'gpio',
        wires: 1,
        model: 'digital-out',
        blockType: 'grove_xiao_led',
        blockLabel: 'Red LED'
    },
    {
        id: 'rotary',
        name: 'Rotary Angle Sensor',
        sentence: 'The rotary angle sensor produces analog output between 0 and Vcc (5V DC with Seeeduino) on its D1 connector. The D2 connector is not used. The angular range is 300 degrees with a linear change in value.',
        port: 'Analog input',
        wiki: WIKI + 'Grove-Rotary_Angle_Sensor/',
        need: 'analog',
        wires: 1,
        model: 'analog-in',
        blockType: 'grove_xiao_rotary',
        blockLabel: 'Rotary angle'
    },
    {
        id: 'light',
        name: 'Light Sensor',
        sentence: 'The Grove - Light sensor integrates a photo-resistor (light dependent resistor) to detect the intensity of light. The resistance of photo-resistor decreases when the intensity of light increases.',
        port: 'Analog input',
        wiki: WIKI + 'Grove-Light_Sensor/',
        need: 'analog',
        wires: 1,
        model: 'analog-in',
        blockType: 'grove_xiao_light',
        blockLabel: 'Light level'
    },
    {
        id: 'sound',
        name: 'Sound Sensor',
        sentence: 'Grove - Sound Sensor can detect the sound intensity of the environment. The main component of the module is a simple microphone, which is based on the L358 amplifier and an electret microphone. This module\'s output is analog and can be easily sampled and tested by a Seeeduino.',
        port: 'Analog input',
        wiki: WIKI + 'Grove-Sound_Sensor/',
        need: 'analog',
        wires: 1,
        model: 'analog-in',
        blockType: 'grove_xiao_sound',
        blockLabel: 'Sound level'
    },
    {
        id: 'temperature',
        name: 'Temperature Sensor',
        sentence: 'The Grove - Temperature Sensor uses a Thermistor to detect the ambient temperature. The resistance of a thermistor will increase when the ambient temperature decreases. It\'s this characteristic that we use to calculate the ambient temperature.',
        port: 'Analog input',
        wiki: WIKI + 'Grove-Temperature_Sensor/',
        need: 'analog',
        wires: 1,
        model: 'analog-in',
        blockType: 'grove_xiao_temperature',
        blockLabel: 'Temperature reading'
    }
];

const BY_TYPE = {};
GROVE_SENSORS.concat(GENERATED_SENSORS).forEach(sensor => {
    const types = sensor.blocks || [sensor.blockType];
    types.forEach(type => {
        BY_TYPE[type] = sensor;
    });
});

export function cardForType (type) {
    return BY_TYPE[type] || null;
}

let openCard = null;

export function setSensorCardOpener (fn) {
    openCard = fn;
}

export function openSensorCard (card) {
    if (card && openCard) openCard(card);
}

export function installGroveCardMenus (ScratchBlocks) {
    Object.keys(BY_TYPE).forEach(type => {
        const block = ScratchBlocks.Blocks[type];
        if (!block || block._groveCard) return;
        const orig = block.init;
        block.init = function () {
            orig.call(this);
            const card = BY_TYPE[this.type];
            if (!card) return;
            if (card.wiki) this.setHelpUrl(card.wiki);
            const previous = this.customContextMenu;
            this.customContextMenu = options => {
                if (previous) previous.call(this, options);
                options.push({
                    text: 'Sensor info',
                    enabled: true,
                    callback: () => openSensorCard(card)
                });
            };
        };
        block._groveCard = true;
    });
}
