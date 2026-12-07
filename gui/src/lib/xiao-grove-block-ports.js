import {BLOCK_DEVICE, portOptions} from './xiao-grove-ports.js';

// Aggiunge il menu della porta sui blocchi Grove che hanno già l'icona.
// Auto lascia l'assegnazione automatica; una voce precisa occupa quella presa.
export default function installXiaoPortFields (ScratchBlocks) {
    Object.keys(BLOCK_DEVICE).forEach(type => {
        const block = ScratchBlocks.Blocks[type];
        if (!block || block._xiaoPort) return;
        const deviceKey = BLOCK_DEVICE[type];
        const orig = block.init;
        block.init = function () {
            orig.call(this);
            this.appendDummyInput('XIAO_PORT')
                .appendField('pin')
                .appendField(new ScratchBlocks.FieldDropdown(
                    () => portOptions(deviceKey)
                ), 'PORT');
        };
        block._xiaoPort = true;
    });
}
