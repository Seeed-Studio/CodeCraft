const UPDATE_TOOLBOX = 'scratch-gui/toolbox/UPDATE_TOOLBOX';
import makeDeviceToolboxXML from '../lib/toolboxs/toolbox-1010-xml';
import {getFamily} from '../lib/xiao-grove-ports';

const initialState = {
    toolboxXML: makeDeviceToolboxXML({
        key: 1010,
        family: getFamily(),
        xml: ''
    })
};

const reducer = function (state, action) {
    if (typeof state === 'undefined') state = initialState;
    switch (action.type) {
    case UPDATE_TOOLBOX:
        return Object.assign({}, state, {
            toolboxXML: action.toolboxXML
        });
    default:
        return state;
    }
};

const updateToolbox = function (toolboxXML) {
    return {
        type: UPDATE_TOOLBOX,
        toolboxXML: toolboxXML
    };
};

export {
    reducer as default,
    initialState as toolboxInitialState,
    updateToolbox
};
