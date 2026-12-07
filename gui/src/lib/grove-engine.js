import {registerDevice} from './xiao-grove-ports.js';
import {pinFor} from './xiao-grove-ports.js';
import {GENERATED_SENSORS} from './grove-catalog.js';

const SHAPE = {
    'digital-in': 'output_boolean',
    'digital-out': 'shape_statement',
    'analog-in': 'output_number'
};

function blockJson (sensor) {
    const json = {
        type: sensor.blockType,
        message0: sensor.blockLabel,
        inputsInline: true,
        extensions: ['colours_arduino_grove_igure', SHAPE[sensor.model]]
    };
    if (sensor.model === 'digital-out') {
        json.message0 = sensor.blockLabel + ' %1';
        json.args0 = [{
            type: 'field_dropdown',
            name: 'STAT',
            options: [['ON', 'HIGH'], ['OFF', 'LOW']]
        }];
    }
    return json;
}

function reporter (Blockly, pin, expression, setupKey, setupLine) {
    if (!pin) return ['0', Blockly.Arduino.ORDER_ATOMIC];
    Blockly.Arduino.setups_[setupKey] = setupLine;
    return [expression, Blockly.Arduino.ORDER_ATOMIC];
}

export function installGeneratedGrove (Blockly) {
    const fresh = GENERATED_SENSORS.filter(sensor =>
        sensor.blockType && !Blockly.Blocks[sensor.blockType]
    );
    fresh.forEach(sensor => {
        registerDevice({
            key: sensor.id,
            name: sensor.name,
            need: sensor.need,
            wires: sensor.wires
        }, [sensor.blockType]);
    });
    if (fresh.length) {
        Blockly.defineBlocksWithJsonArray(fresh.map(blockJson));
    }
    GENERATED_SENSORS.forEach(sensor => {
        Blockly.Arduino[sensor.blockType] = function (block) {
            if (sensor.model === 'digital-out') {
                const pin = pinFor(sensor.id, 'signal');
                if (!pin) return '';
                Blockly.Arduino.setups_['setup_output_' + sensor.id] =
                    '  pinMode(' + pin + ', OUTPUT);';
                return 'digitalWrite(' + pin + ',' + block.getFieldValue('STAT') + ');\n';
            }
            if (sensor.model === 'analog-in') {
                const pin = pinFor(sensor.id, 'analog');
                return reporter(
                    Blockly,
                    pin,
                    'analogRead(' + pin + ')',
                    'setup_analog_' + sensor.id,
                    '  pinMode(' + pin + ', INPUT);'
                );
            }
            const pin = pinFor(sensor.id, 'signal');
            return reporter(
                Blockly,
                pin,
                'digitalRead(' + pin + ')',
                'setup_input_' + sensor.id,
                '  pinMode(' + pin + ', INPUT);'
            );
        };
    });
}

export function groveToolboxXML () {
    if (!GENERATED_SENSORS.length) return '';
    return '<sep gap="36"/>\n' + GENERATED_SENSORS.map(sensor =>
        '<block type="' + sensor.blockType + '"></block>'
    ).join('\n');
}
