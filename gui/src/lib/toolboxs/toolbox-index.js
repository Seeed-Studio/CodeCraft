import makeToolboxXMLForStage from './toolbox-stage-xml.js';
import makeToolboxXML1010 from './toolbox-1010-xml.js';

/**
 * @param {Object} toolbox 
 * 
 * {
 *     type,
 *     targetId,
 *     deviceId,
 *     isStage,
 *     extension,
 * } 
 * 
 * @returns {string} - a ScratchBlocks-style XML document for the contents of the toolbox.
 */
const makeToolboxXML = function (toolbox) {
    const {
        type,
        targetId,
        deviceId,
        isStage,
        extension,
    } = toolbox;
    // stage mode
    if ('sprite' === type) {
        return makeToolboxXMLForStage(isStage, targetId, extension.xml);
    }
    // La scheda usata da questa GUI è sempre la 1010: il require dinamico
    // delle altre toolbox non deve poter sostituire i blocchi della scheda.
    if (Number(deviceId) === 1010) {
        return makeToolboxXML1010(extension);
    }
    return require(`./toolbox-${deviceId}-xml.js`).default(extension);
};

export default makeToolboxXML;